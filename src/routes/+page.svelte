<script lang="ts">
  const features = [
    {
      title: 'Elegant by default',
      description: 'Embossed panels, a Kashmiri paper texture, and responsive type scale that feels editorial without effort.',
      icon: '⟡'
    },
    {
      title: 'Content-ready sections',
      description: 'Hero, highlights, newsletter capture, and login stub are all scaffolded so you swap copy instead of wiring markup.',
      icon: '✶'
    },
    {
      title: 'Ship in minutes',
      description: 'Vercel adapter, SEO tags, OpenAPI outline, and Prisma seed scripts ship with the project for a zero-handoff deploy.',
      icon: '☄'
    }
  ];

  const highlights = [
    'WCAG-friendly color contrast and focus states out of the box',
    'Server endpoints ready to connect to your email provider and auth stack',
    'Typescript everywhere so you keep confidence while editing copy and data'
  ];
</script>

<svelte:head>
  <title>Punching Cards — Embossed SvelteKit starter</title>
  <meta
    name="description"
    content="A retro punch-card inspired SvelteKit starter with blog-ready content, auth scaffolding, and physics-driven flourishes."
  />
</svelte:head>

<section class="panel lifted hero" aria-labelledby="hero-title">
  <div class="hero__copy">
    <p class="eyebrow">SvelteKit • Embossed aesthetic</p>
    <h1 id="hero-title">Retro punch-card marketing pages without the boilerplate</h1>
    <p class="lede">
      Punching Cards is a focused starter for storytellers who love tactile UIs and retro flair. Swap in your brand voice, tune the motion, and deploy.
    </p>
    <div class="hero__actions">
      <a class="button primary" href="/blog">Explore the blog</a>
      <a class="button ghost" href="/about">Discover the ethos</a>
    </div>
  </div>
  <aside class="hero__card" aria-label="What is inside">
    <h2>What’s inside</h2>
    <ul>
      <li>Six polished surfaces ready for production</li>
      <li>Blog landing primed for publishing</li>
      <li>Auth scaffolding with Prisma seeds</li>
    </ul>
  </aside>
</section>

<section class="panel lifted" id="features" aria-labelledby="features-title">
  <header class="panel__header">
    <h2 id="features-title">Refined defaults for fast launches</h2>
    <p>Every section is designed to feel like embossed stationery—soft shadows, measured contrast, and thoughtful typography.</p>
  </header>
  <div class="feature-grid">
    {#each features as feature}
      <article class="feature-card">
        <span class="feature-icon" aria-hidden="true">{feature.icon}</span>
        <h3>{feature.title}</h3>
        <p>{feature.description}</p>
      </article>
    {/each}
  </div>
</section>

<section class="panel lifted duo" aria-labelledby="outline-title">
  <div class="duo__content">
    <h2 id="outline-title">Everything mapped for you</h2>
    <p>
      Need a sitemap or API contract for automation? Hit the `/outline` endpoint to pull the navigation structure programmatically—perfect for syncing docs.
    </p>
    <a class="button inline" href="/outline" rel="nofollow">View outline JSON</a>
  </div>
  <div class="duo__card" aria-label="Launch checklist">
    <h3>Launch checklist</h3>
    <ul>
      {#each highlights as item}
        <li>{item}</li>
      {/each}
    </ul>
  </div>
</section>

<section class="panel lifted testimonial" aria-labelledby="testimonial-title">
  <div>
    <h2 id="testimonial-title">Designed for modern craft</h2>
    <figure>
      <blockquote>
        “The starter feels like handcrafted stationery but runs like a high-performance app. Copy swaps took an hour; deployment took ten minutes.”
      </blockquote>
      <figcaption>— Future You, happy about shipping</figcaption>
    </figure>
  </div>
</section>

<style>
  :global(.panel) {
    border-radius: 32px;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.96), rgba(178, 139, 77, 0.14));
    padding: clamp(1.9rem, 4.2vw, 3rem);
    border: 1px solid rgba(255, 255, 255, 0.7);
    box-shadow: var(--shadow-soft), -20px -20px 42px rgba(255, 255, 255, 0.75);
    backdrop-filter: blur(5px);
  }

  :global(.eyebrow) {
    font-size: 0.85rem;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    font-weight: 600;
    color: rgba(31, 26, 23, 0.7);
    margin: 0;
  }

  :global(.button) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.75rem 1.35rem;
    border-radius: 999px;
    font-weight: 600;
    text-decoration: none;
    letter-spacing: 0.01em;
    transition: transform 160ms ease, box-shadow 160ms ease, background 200ms ease;
    cursor: pointer;
  }

  :global(.button.primary) {
    background: linear-gradient(135deg, var(--accent-500), var(--accent-600));
    color: white;
    box-shadow: 0 18px 28px rgba(178, 139, 77, 0.24);
  }

  :global(.button.primary:hover),
  :global(.button.primary:focus-visible) {
    transform: translateY(-2px);
    box-shadow: 0 24px 34px rgba(178, 139, 77, 0.32);
  }

  :global(.button.ghost) {
    background: rgba(255, 255, 255, 0.85);
    color: var(--accent-600);
    box-shadow: var(--shadow-soft-inset), var(--shadow-soft-highlight);
  }

  :global(.button.ghost:hover),
  :global(.button.ghost:focus-visible),
  :global(.button.inline:hover),
  :global(.button.inline:focus-visible) {
    transform: translateY(-2px);
  }

  :global(.button.inline) {
    padding-inline: 1rem;
    padding-block: 0.6rem;
    background: rgba(255, 255, 255, 0.85);
    color: inherit;
    border-radius: 14px;
  }

  .hero {
    display: grid;
    gap: clamp(1.5rem, 4vw, 2.5rem);
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    align-items: start;
  }

  .hero__copy {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .lede {
    font-size: clamp(1rem, 2.1vw, 1.25rem);
    max-width: 64ch;
  }

  .hero__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
  }

  .hero__card {
    border-radius: 22px;
    padding: 1.5rem;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(178, 139, 77, 0.15));
    box-shadow: var(--shadow-soft-inset), var(--shadow-soft-highlight), var(--shadow-soft);
  }

  .hero__card h2 {
    margin-bottom: 0.75rem;
    font-size: 1.1rem;
  }

  .hero__card ul {
    margin: 0;
    padding-left: 1.2rem;
  }

  .panel__header {
    max-width: 70ch;
  }

  .feature-grid {
    margin-top: clamp(1.5rem, 4vw, 2.5rem);
    display: grid;
    gap: clamp(1rem, 3vw, 1.75rem);
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  }

  .feature-card {
    padding: 1.6rem;
    border-radius: 20px;
    background: linear-gradient(145deg, rgba(255, 255, 255, 0.95), rgba(178, 139, 77, 0.18));
    box-shadow: var(--shadow-soft-inset), var(--shadow-soft-highlight), var(--shadow-soft);
  }

  .feature-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2.2rem;
    height: 2.2rem;
    border-radius: 999px;
    background: rgba(178, 139, 77, 0.15);
    font-size: 1.2rem;
    margin-bottom: 0.8rem;
  }

  .duo {
    display: grid;
    gap: clamp(1.5rem, 4vw, 2.5rem);
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    align-items: start;
  }

  .duo__card {
    border-radius: 20px;
    padding: 1.6rem;
    background: linear-gradient(145deg, rgba(255, 255, 255, 0.95), rgba(178, 139, 77, 0.18));
    box-shadow: var(--shadow-soft-inset), var(--shadow-soft-highlight), var(--shadow-soft);
  }

  .duo__card ul {
    margin: 0;
    padding-left: 1.15rem;
  }

  .testimonial {
    text-align: center;
    background: linear-gradient(140deg, rgba(255, 255, 255, 0.88), rgba(178, 139, 77, 0.2));
  }

  .testimonial blockquote {
    font-family: 'Playfair Display', Georgia, serif;
    font-size: clamp(1.1rem, 2.4vw, 1.45rem);
    margin: 0 0 1rem;
  }

  .testimonial figcaption {
    font-style: italic;
    color: rgba(31, 26, 23, 0.7);
  }

  @media (prefers-reduced-motion: reduce) {
    * {
      transition-duration: 0.01ms !important;
      animation-duration: 0.01ms !important;
    }
  }
</style>
