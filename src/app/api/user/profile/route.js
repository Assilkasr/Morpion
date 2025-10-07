import { NextResponse } from 'next/server';
import { PrismaClient } from '../../../../generated/prisma';

const prisma = new PrismaClient();

export async function POST(request) {
  const { userId } = await request.json();

  if (!userId) {
    return NextResponse.json({ error: 'User ID required' }, { status: 400 });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id: parseInt(userId) },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const games = await prisma.game.findMany({
      where: {
        OR: [
          { playerX: parseInt(userId) },
          { playerO: parseInt(userId) },
        ],
      },
      include: {
        playerXUser: true,
        playerOUser: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    const history = games.map(game => {
      const isPlayerX = game.playerX === parseInt(userId);
      const opponent = game.playerO
        ? (isPlayerX ? game.playerOUser.name : game.playerXUser.name)
        : 'Bot';
      const symbol = isPlayerX ? 'X' : 'O';
      const level = game.playerO ? 'Versus' : game.difficulty;
      let result;
      if (game.winner === parseInt(userId)) {
        result = 'Victoire';
      } else if (game.winner === null) {
        result = 'Nul';
      } else {
        result = 'Défaite';
      }
      return {
        gameId: game.id,
        date: game.createdAt.toISOString().split('T')[0], // YYYY-MM-DD
        opponent,
        symbol,
        level,
        result,
      };
    });

    const { password, ...userWithoutPassword } = user;
    const winPercentage = user.gamesPlayed > 0 ? Math.round((user.wins / user.gamesPlayed) * 100) : 0;

    return NextResponse.json({
      user: userWithoutPassword,
      stats: {
        gamesPlayed: user.gamesPlayed,
        wins: user.wins,
        winPercentage,
        gameIds: games.map(g => g.id),
      },
      history,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
