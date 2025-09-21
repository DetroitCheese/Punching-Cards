import { json, type RequestHandler } from '@sveltejs/kit';

import { navLinks } from '$lib/data/navigation';

export const GET: RequestHandler = async () => {
  return json({
    sections: navLinks.map((link) => ({
      slug: link.slug,
      title: link.label,
      href: link.href,
      requiresAuth: Boolean(link.requiresAuth)
    }))
  });
};
