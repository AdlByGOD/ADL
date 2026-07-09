import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = body.Body?.stkCallback;

    if (!data) {
      return NextResponse.json({ ResultCode: 1, ResultDesc: 'Invalid callback' });
    }

    const { CheckoutRequestID, ResultCode, ResultDesc, CallbackMetadata } = data;
    const bookingId = data.MerchantRequestID;

    // Find payment by booking ID
    const payment = await prisma.payment.findUnique({
      where: { bookingId },
      include: { booking: true },
    });

    if (!payment) {
      return NextResponse.json({ ResultCode: 1, ResultDesc: 'Payment not found' });
    }

    if (ResultCode === 0) {
      // Payment successful
      const mpesaReceiptNumber = CallbackMetadata?.Item?.find(
        (item: any) => item.Name === 'MpesaReceiptNumber'
      )?.Value;

      await prisma.payment.update({
        where: { id: payment.id },
        data: {
          transactionStatus: 'success',
          mpesaReceiptNumber,
        },
      });

      await prisma.booking.update({
        where: { id: bookingId },
        data: {
          paymentStatus: 'paid',
          status: 'confirmed',
          mpesaTransactionId: mpesaReceiptNumber,
        },
      });
    } else {
      // Payment failed
      await prisma.payment.update({
        where: { id: payment.id },
        data: { transactionStatus: 'failed' },
      });

      await prisma.booking.update({
        where: { id: bookingId },
        data: { paymentStatus: 'failed' },
      });
    }

    return NextResponse.json({ ResultCode: 0, ResultDesc: 'Processed' });
  } catch (error) {
    console.error('Callback error:', error);
    return NextResponse.json(
      { ResultCode: 1, ResultDesc: 'Error processing callback' },
      { status: 500 }
    );
  }
}
