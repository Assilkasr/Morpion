import { NextResponse } from 'next/server';
import { PrismaClient } from '../../../../generated/prisma';

const prisma = new PrismaClient();

export async function POST(request) {
  const { playerX } = await request.json();

  if (!playerX) {
    return NextResponse.json({ error: 'PlayerX user ID required' }, { status: 400 });
  }

  try {
    const game = await prisma.game.create({
      data: {
        playerX,
        turn: playerX,
        board: '---------',
      },
    });

    return NextResponse.json({ game });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create game' }, { status: 500 });
  }
}
