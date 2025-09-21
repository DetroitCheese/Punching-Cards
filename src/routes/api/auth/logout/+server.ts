import { json, type RequestHandler } from '@sveltejs/kit';

import { SESSION_COOKIE_NAME, invalidateSession, sessionCookieOptions } from '$lib/server/auth';

export const POST: RequestHandler = async ({ cookies }) => {
  const token = cookies.get(SESSION_COOKIE_NAME);

  if (token) {
    await invalidateSession(token);
  }

  cookies.delete(SESSION_COOKIE_NAME, sessionCookieOptions);

  return json({ message: 'Signed out successfully.' }, { status: 200 });
};
