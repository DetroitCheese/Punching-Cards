# Punching Cards — Embossed SvelteKit Starter

A four-page marketing starter that leans into retro punch-card nostalgia with modern SvelteKit ergonomics. Ideal for shipping tactile landing experiences while keeping auth, blog-ready content, and API contracts production-ready.

## Quick start

```bash
pnpm install
pnpm exec tsx prisma/seed.ts   # optional: seed the demo admin user
pnpm dev
```

The app runs against a local SQLite database found at `prisma/dev.db` (ignored from git). Deploy straight to Vercel using the supplied `@sveltejs/adapter-vercel` configuration.

## What’s included

- **Polished pages** – Home, About, Blog, Login, Register, and Admin dashboard with meaningful copy, accessible layouts, and SEO metadata.
- **Reusable styling primitives** – Embossed panels, typography, and form controls powered by CSS variables with boosted 3D lift.
- **Authentication flow** – Bcrypt-hashed passwords, session cookies with hashed tokens, register/login/logout endpoints, and guarded admin routes.
- **Interactive blog playground** – Physics-tuned pointer orb with adjustable stiffness and damping for showcasing motion design.
- **Forms backed by validation** – Newsletter and auth handlers use zod to enforce payloads and return friendly JSON responses.
- **API outline** – Hit `/outline` to pull a machine-readable sitemap (with visibility hints for protected routes).
- **Database scaffold** – Prisma schema, migrations, and seeds for a demo admin user (`demo@example.com` / `PunchingCardsDemo1`) plus a preview subscriber.

## Useful commands

- `pnpm dev` – Run the site locally.
- `pnpm build` – Production build.
- `pnpm preview` – Preview the production build.
- `pnpm check` – Run `svelte-check` for type and accessibility hints.
- `pnpm exec tsx prisma/seed.ts` – Seed demo data.

## Authentication notes

- Credentials are hashed with bcrypt before touching the database; sessions store hashed tokens and are issued with secure, HTTP-only cookies.
- Register new accounts via `/register`; successful submissions immediately issue a session and forward to `/admin`.
- Logout invalidates the persisted session token server-side and clears the cookie.

## Next steps

- Wire the `/api/newsletter` handler to your ESP of choice (Mailchimp, Resend, Brevo, etc.) or replace it with your publishing pipeline.
- Integrate a production auth provider (Lucia, Supabase, Clerk) or extend the Prisma schema with roles and content models.
- Extend the design tokens or add CMS-driven pages to turn the starter into a full brand experience.
