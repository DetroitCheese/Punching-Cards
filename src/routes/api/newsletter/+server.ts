import { json, type RequestHandler } from '@sveltejs/kit';
import { z } from 'zod';

const payloadSchema = z.object({
  email: z.string().email({ message: 'Enter a valid email address.' })
});

export const POST: RequestHandler = async ({ request }) => {
  const body = await request.json().catch(() => null);

  if (!body) {
    return json({ message: 'Request body is required.' }, { status: 400 });
  }

  const parsed = payloadSchema.safeParse(body);

  if (!parsed.success) {
    return json({ message: parsed.error.errors[0]?.message ?? 'Invalid payload.' }, { status: 400 });
  }

  const { email } = parsed.data;

  console.info('Newsletter signup (dev stub)', { email });

  return json({ message: 'Thanks! Your email is now on the list.' }, { status: 200 });
};
