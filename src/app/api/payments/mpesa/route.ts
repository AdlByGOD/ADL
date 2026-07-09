import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const DARAJA_CONSUMER_KEY = process.env.DARAJA_CONSUMER_KEY || '';
const DARAJA_CONSUMER_SECRET = process.env.DARAJA_CONSUMER_SECRET || '';
const DARAJA_ENVIRONMENT = process.env.DARAJA_ENVIRONMENT || 'sandbox';
const DARAJA_SHORTCODE = process.env.DARAJA_SHORTCODE || '';
const DARAJA_PASSKEY = process.env.DARAJA_PASSKEY || '';

const AUTH_URL =
  DARAJA_ENVIRONMENT === 'production'
    ? 'https://api.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials'
    : 'https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials';

const STK_PUSH_URL =
  DARAJA_ENVIRONMENT === 'production'
    ? 'https://api.safaricom.co.ke/mpesa/stkpush/v1/processrequest'
    : 'https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest';

async function getAccessToken() {
  try {
    const auth = Buffer.from(`${DARAJA_CONSUMER_KEY}:${DARAJA_CONSUMER_SECRET}`).toString('base64');
    const response = await axios.get(AUTH_URL, {
      headers: {
        Authorization: `Basic ${auth}`,
      },
    });
    return response.data.access_token;
  } catch (error) {
    console.error('Error getting access token:', error);
    throw new Error('Failed to get access token');
  }
}

function generatePassword(shortcode: string, passkey: string, timestamp: string) {
  return Buffer.from(`${shortcode}${passkey}${timestamp}`).toString('base64');
}

export async function POST(request: NextRequest) {
  try {
    const { bookingId, phoneNumber, amount } = await request.json();

    // Verify booking exists
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: { service: true },
    });

    if (!booking) {
      return NextResponse.json(
        { message: 'Booking not found' },
        { status: 404 }
      );
    }

    // Get access token
    const accessToken = await getAccessToken();

    // Generate timestamp and password
    const timestamp = new Date().toISOString().replace(/[^0-9]/g, '').slice(0, -3);
    const password = generatePassword(DARAJA_SHORTCODE, DARAJA_PASSKEY, timestamp);

    // Initiate STK Push
    const response = await axios.post(
      STK_PUSH_URL,
      {
        BusinessShortCode: DARAJA_SHORTCODE,
        Password: password,
        Timestamp: timestamp,
        TransactionType: 'CustomerPayBillOnline',
        Amount: Math.round(amount),
        PartyA: phoneNumber.replace(/^254/, '2547'), // Format phone number
        PartyB: DARAJA_SHORTCODE,
        PhoneNumber: phoneNumber.replace(/^254/, '2547'),
        CallBackURL: `${process.env.NEXT_PUBLIC_APP_URL}/api/payments/callback`,
        AccountReference: bookingId,
        TransactionDesc: `Service booking payment - ${booking.service.name}`,
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    // Create payment record
    const payment = await prisma.payment.create({
      data: {
        bookingId,
        amount,
        phoneNumber,
        transactionStatus: 'pending',
      },
    });

    return NextResponse.json(
      {
        message: 'STK Push sent successfully',
        checkoutRequestId: response.data.CheckoutRequestID,
        paymentId: payment.id,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('M-Pesa error:', error);
    return NextResponse.json(
      { message: 'Failed to initiate payment' },
      { status: 500 }
    );
  }
}
