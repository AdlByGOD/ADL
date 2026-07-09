import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

function verifyToken(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET) as { userId: string; email: string };
  } catch {
    return null;
  }
}

const ADMIN_EMAILS = process.env.ADMIN_EMAILS?.split(',') || ['admin@adldetailing.co.ke'];

function isAdmin(email: string): boolean {
  return ADMIN_EMAILS.includes(email);
}

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const token = authHeader.substring(7);
    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
    });

    if (!user || !isAdmin(user.email)) {
      return NextResponse.json({ message: 'Access denied' }, { status: 403 });
    }

    // Get dashboard statistics
    const totalBookings = await prisma.booking.count();
    const totalRevenue = await prisma.booking.aggregate({
      where: { paymentStatus: 'paid' },
      _sum: { amount: true },
    });
    const totalUsers = await prisma.user.count();
    const pendingBookings = await prisma.booking.count({
      where: { status: 'pending' },
    });

    return NextResponse.json(
      {
        totalBookings,
        totalRevenue: totalRevenue._sum.amount || 0,
        totalUsers,
        pendingBookings,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: 'Failed to fetch dashboard stats' },
      { status: 500 }
    );
  }
}
