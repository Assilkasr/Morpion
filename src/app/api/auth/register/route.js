import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '../../../../generated/prisma';

const prisma = new PrismaClient();

export async function POST(request) {
  const { email, password, name, gender } = await request.json();

  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password required' }, { status: 400 });
  }

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    return NextResponse.json({ error: 'User already exists' }, { status: 400 });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  // Set avatar based on gender
  let avatar = null;
  if (gender === 'male') {
    avatar = '/boy.svg';
  } else if (gender === 'female') {
    avatar = '/girl.svg';
  }

  const user = await prisma.user.create({
    data: { email, password: hashedPassword, name, gender, avatar },
  });

  return NextResponse.json({ user: { id: user.id, email: user.email, name: user.name, avatar: user.avatar } });
}
