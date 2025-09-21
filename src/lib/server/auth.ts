import PrismaPkg from '@prisma/client';
import bcrypt from 'bcryptjs';
import { createHash, randomBytes } from 'node:crypto';
import { dev } from '$app/environment';

import prisma from './prisma';

const Prisma = PrismaPkg.Prisma;

const SESSION_MAX_AGE = 60 * 60 * 24 * 14; // 14 days
export const SESSION_COOKIE_NAME = 'punchingcards_session';

const hashToken = (token: string) => createHash('sha256').update(token).digest('hex');

const normalizeEmail = (email: string) => email.trim().toLowerCase();

export async function createUser(email: string, password: string) {
  const passwordHash = await bcrypt.hash(password, 12);

  try {
    return await prisma.user.create({
      data: {
        email: normalizeEmail(email),
        passwordHash
      }
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
      throw new Error('An account already exists for that email.');
    }
    throw error;
  }
}

export async function authenticateUser(email: string, password: string) {
  const user = await prisma.user.findUnique({
    where: { email: normalizeEmail(email) }
  });

  if (!user) return null;

  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) return null;

  return user;
}

export async function createSession(userId: number) {
  const token = randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + SESSION_MAX_AGE * 1000);

  await prisma.session.create({
    data: {
      tokenHash: hashToken(token),
      userId,
      expiresAt
    }
  });

  return { token, expiresAt };
}

export async function validateSession(token: string) {
  const tokenHash = hashToken(token);
  const session = await prisma.session.findUnique({
    where: { tokenHash },
    include: { user: true }
  });

  if (!session) return null;

  if (session.expiresAt.getTime() < Date.now()) {
    await prisma.session.delete({ where: { tokenHash } }).catch(() => undefined);
    return null;
  }

  return { user: session.user, session };
}

export async function invalidateSession(token: string) {
  const tokenHash = hashToken(token);
  await prisma.session.delete({ where: { tokenHash } }).catch(() => undefined);
}

export async function resetPassword(email: string, password: string) {
  const normalizedEmail = normalizeEmail(email);
  const passwordHash = await bcrypt.hash(password, 12);

  try {
    const user = await prisma.user.update({
      where: { email: normalizedEmail },
      data: { passwordHash }
    });

    await invalidateUserSessions(user.id);
    return user;
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code == 'P2025') {
      return null;
    }

    throw error;
  }
}

export async function invalidateUserSessions(userId: number) {
  await prisma.session.deleteMany({ where: { userId } });
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: !dev,
  path: '/',
  maxAge: SESSION_MAX_AGE
};
