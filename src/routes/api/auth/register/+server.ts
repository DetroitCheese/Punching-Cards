import { json, type RequestHandler } from '@sveltejs/kit';
import { z } from 'zod';

import {
  SESSION_COOKIE_NAME,
  createSession,
  createUser,
  invalidateSession,
  sessionCookieOptions
} from '$lib/server/auth';

const registerSchema = z
  .object({
    email: z.string().email({ message: 'Enter a valid email.' }),
    password: z
      .string()
      .min(8, { message: 'Password must be at least 8 characters.' })
      .regex(/[A-Z]/, { message: 'Include at least one uppercase letter.' })
      .regex(/[a-z]/, { message: 'Include at least one lowercase letter.' })
      .regex(/[0-9]/, { message: 'Include at least one number.' })
  })
  .transform((value) => ({ ...value, email: value.email.trim() }));

export const POST: RequestHandler = async ({ request, cookies }) => {
  const body = await request.json().catch(() => null);

  if (!body) {
    return json({ message: 'Request body is required.' }, { status: 400 });
  }

  const parsed = registerSchema.safeParse(body);

  if (!parsed.success) {
    return json({ message: parsed.error.errors[0]?.message ?? 'Invalid details.' }, { status: 400 });
  }

  const { email, password } = parsed.data;

  try {
    const user = await createUser(email, password);

    const existingToken = cookies.get(SESSION_COOKIE_NAME);
    if (existingToken) {
      await invalidateSession(existingToken);
    }

    const { token } = await createSession(user.id);
    cookies.set(SESSION_COOKIE_NAME, token, sessionCookieOptions);

    return json({ message: 'Account created successfully. Welcome aboard!', redirectTo: '/admin' }, { status: 201 });
  } catch (error) {
    if (error instanceof Error) {
      return json({ message: error.message }, { status: 400 });
    }

    throw error;
  }
};
