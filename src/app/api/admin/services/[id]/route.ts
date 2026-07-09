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

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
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

    const { name, description, price, duration, image, beforeImage, afterImage } = await request.json();

    const updatedService = await prisma.service.update({
      where: { id: params.id },
      data: {
        name,
        description,
        price,
        duration,
        image,
        beforeImage,
        afterImage,
      },
    });

    return NextResponse.json(updatedService, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: 'Failed to update service' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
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

    await prisma.service.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ message: 'Service deleted' }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: 'Failed to delete service' },
      { status: 500 }
    );
  }
}
