import { NextResponse } from 'next/server';
import { PrismaClient } from '../../../../generated/prisma';

const prisma = new PrismaClient();

export async function POST(request) {
  const { userId, result } = await request.json();

  if (!userId || !result) {
    return NextResponse.json({ error: 'il faut User ID et le resultat' }, { status: 400 });
  }

  const user = await prisma.user.findUnique({ where: { id: parseInt(userId) } });
  if (!user) {
    return NextResponse.json({ error: 'Utilisateur non existant' }, { status: 404 });
  }

  let updateData = { gamesPlayed: user.gamesPlayed + 1 };
  if (result === 'gain') {
    updateData.wins = user.wins + 1;
  }

  const updatedUser = await prisma.user.update({
    where: { id: parseInt(userId) },
    data: updateData,
  });

  return NextResponse.json({ user: updatedUser });
}
