import { json, type RequestHandler } from '@sveltejs/kit';
import { z } from 'zod';

import {
  authenticateUser,
  createSession,
  invalidateSession,
  SESSION_COOKIE_NAME,
  sessionCookieOptions
} from '$lib/server/auth';

const credentialsSchema = z.object({
  email: z.string().email({ message: 'Enter a valid email.' }),
  password: z.string().min(8, { message: 'Password must be at least 8 characters.' })
});

export const POST: RequestHandler = async ({ request, cookies }) => {
  const body = await request.json().catch(() => null);

  if (!body) {
    return json({ message: 'Request body is required.' }, { status: 400 });
  }

  const parsed = credentialsSchema.safeParse(body);

  if (!parsed.success) {
    return json({ message: parsed.error.errors[0]?.message ?? 'Invalid credentials.' }, { status: 400 });
  }

  const { email, password } = parsed.data;

  const user = await authenticateUser(email, password);

  if (!user) {
    return json({ message: 'That email or password did not match our records.' }, { status: 401 });
  }

  const existingToken = cookies.get(SESSION_COOKIE_NAME);
  if (existingToken) {
    await invalidateSession(existingToken);
  }

  const { token } = await createSession(user.id);
  cookies.set(SESSION_COOKIE_NAME, token, sessionCookieOptions);

  return json({ message: `Welcome back, ${user.email}!`, redirectTo: '/admin' }, { status: 200 });
};
