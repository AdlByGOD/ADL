import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: NextRequest) {
  try {
    const services = await prisma.service.findMany();
    return NextResponse.json(services, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: 'Failed to fetch services' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, description, price, duration, image, beforeImage, afterImage } = await request.json();

    const service = await prisma.service.create({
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

    return NextResponse.json(service, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: 'Failed to create service' },
      { status: 500 }
    );
  }
}
