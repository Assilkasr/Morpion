import { NextResponse } from 'next/server';
import { PrismaClient } from '../../../../generated/prisma';

const prisma = new PrismaClient();

export async function POST(request) {
  const { gameId, playerO } = await request.json();

  if (!gameId || !playerO) {
    return NextResponse.json({ error: 'Game ID and PlayerO user ID required' }, { status: 400 });
  }

  try {
    const game = await prisma.game.findUnique({ where: { id: gameId } });
    if (!game) {
      return NextResponse.json({ error: 'Game not found' }, { status: 404 });
    }
    if (game.playerO) {
      return NextResponse.json({ error: 'Game already full' }, { status: 400 });
    }
    if (game.playerX === playerO) {
      return NextResponse.json({ error: 'Cannot join your own game' }, { status: 400 });
    }

    const updatedGame = await prisma.game.update({
      where: { id: gameId },
      data: { playerO },
    });

    return NextResponse.json({ game: updatedGame });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to join game' }, { status: 500 });
  }
}
