import { NextResponse } from 'next/server';
import { PrismaClient } from '../../../../generated/prisma';

const prisma = new PrismaClient();

export async function POST(request) {
  const { name } = await request.json();

  if (!name) {
    return NextResponse.json({ error: 'Name required' }, { status: 400 });
  }

  const user = await prisma.user.findFirst({ where: { name } });

  if (user) {
    return NextResponse.json({ exists: true, user: { id: user.id, name: user.name } });
  } else {
    return NextResponse.json({ exists: false });
  }
}
