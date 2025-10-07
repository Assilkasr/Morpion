import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';

function checkWinner(board) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

export async function POST(request) {
  const { gameId, userId, position } = await request.json();

  if (!gameId || !userId || position === undefined) {
    return NextResponse.json({ error: 'Game ID, user ID, and position required' }, { status: 400 });
  }

  try {
    const game = await prisma.game.findUnique({ where: { id: gameId } });
    if (!game) {
      return NextResponse.json({ error: 'Game not found' }, { status: 404 });
    }
    if (game.winner) {
      return NextResponse.json({ error: 'Game already finished' }, { status: 400 });
    }
    if (game.turn !== userId) {
      return NextResponse.json({ error: 'Not your turn' }, { status: 400 });
    }
    if (!game.playerO) {
      return NextResponse.json({ error: 'Waiting for opponent' }, { status: 400 });
    }

    const boardArray = game.board.split('');
    if (boardArray[position] !== '-') {
      return NextResponse.json({ error: 'Position already taken' }, { status: 400 });
    }

    const symbol = game.playerX === userId ? 'X' : 'O';
    boardArray[position] = symbol;
    const newBoard = boardArray.join('');

    const winner = checkWinner(boardArray);
    let winnerId = null;
    if (winner) {
      winnerId = winner === 'X' ? game.playerX : game.playerO;
    } else if (!newBoard.includes('-')) {
      // draw
    }

    const nextTurn = game.turn === game.playerX ? game.playerO : game.playerX;

    const updatedGame = await prisma.game.update({
      where: { id: gameId },
      data: {
        board: newBoard,
        turn: winner ? null : nextTurn,
        winner: winnerId,
      },
    });

    return NextResponse.json({ game: updatedGame });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to make move' }, { status: 500 });
  }
}
