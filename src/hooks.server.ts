import type { Handle } from '@sveltejs/kit';

import { SESSION_COOKIE_NAME, sessionCookieOptions, validateSession } from '$lib/server/auth';

export const handle: Handle = async ({ event, resolve }) => {
  const token = event.cookies.get(SESSION_COOKIE_NAME);

  if (token) {
    const session = await validateSession(token);

    if (session) {
      event.locals.user = { id: session.user.id, email: session.user.email };
      event.locals.sessionToken = token;
    } else {
      event.locals.user = null;
      event.locals.sessionToken = null;
      event.cookies.delete(SESSION_COOKIE_NAME, sessionCookieOptions);
    }
  } else {
    event.locals.user = null;
    event.locals.sessionToken = null;
  }

  return resolve(event);
};
