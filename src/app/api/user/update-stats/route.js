import { NextResponse } from 'next/server';
import { PrismaClient } from '../../../../generated/prisma';

const prisma = new PrismaClient();

export async function POST(request) {
  const { userId, result } = await request.json(); // result: 'win', 'loss', 'draw'

  if (!userId || !result) {
    return NextResponse.json({ error: 'User ID and result required' }, { status: 400 });
  }

  const user = await prisma.user.findUnique({ where: { id: parseInt(userId) } });
  if (!user) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 });
  }

  const updateData = {
    gamesPlayed: { increment: 1 },
  };

  if (result === 'win') {
    updateData.wins = { increment: 1 };
  }

  const updatedUser = await prisma.user.update({
    where: { id: parseInt(userId) },
    data: updateData,
  });

  return NextResponse.json({ user: updatedUser });
}
