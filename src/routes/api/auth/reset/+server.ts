import { json, type RequestHandler } from '@sveltejs/kit';
import { z } from 'zod';

import { SESSION_COOKIE_NAME, resetPassword, sessionCookieOptions } from '$lib/server/auth';

const resetSchema = z
  .object({
    email: z.string().email({ message: 'Enter the email tied to your account.' }),
    password: z
      .string()
      .min(8, { message: 'Password must be at least 8 characters.' })
      .regex(/[A-Z]/, { message: 'Include at least one uppercase letter.' })
      .regex(/[a-z]/, { message: 'Include at least one lowercase letter.' })
      .regex(/[0-9]/, { message: 'Include at least one number.' }),
    confirmPassword: z.string()
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords must match.',
    path: ['confirmPassword']
  })
  .transform((value) => ({ ...value, email: value.email.trim() }));

export const POST: RequestHandler = async ({ request, cookies }) => {
  const body = await request.json().catch(() => null);

  if (!body) {
    return json({ message: 'Request body is required.' }, { status: 400 });
  }

  const parsed = resetSchema.safeParse(body);

  if (!parsed.success) {
    return json({ message: parsed.error.errors[0]?.message ?? 'Invalid details.' }, { status: 400 });
  }

  const { email, password } = parsed.data;

  const user = await resetPassword(email, password);

  if (!user) {
    return json({ message: 'No account exists for that email address.' }, { status: 404 });
  }

  cookies.delete(SESSION_COOKIE_NAME, sessionCookieOptions);

  return json({ message: 'Password updated. You can now sign in with your new credentials.' }, { status: 200 });
};
