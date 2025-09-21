<script lang="ts">
  const pillars = [
    {
      title: 'Craft over clutter',
      body: 'Layouts stay sparse so your story leads. We build for generous whitespace, calm color, and purposeful accent moments.'
    },
    {
      title: 'Modern foundations',
      body: 'TypeScript, Vite, and Prisma keep velocity high. The stack is production-grade without feeling enterprise heavy.'
    },
    {
      title: 'Sustainable scales',
      body: 'Design tokens and utility helpers make it easy to extend the motif. Add sections, swap palettes, or plug in a CMS without starting over.'
    }
  ];
</script>

<svelte:head>
  <title>About Punching Cards — The embossed design ethos</title>
  <meta
    name="description"
    content="Learn the story behind Punching Cards’s embossed SvelteKit starter—why it exists and how the craft-driven aesthetic comes together."
  />
</svelte:head>

<article class="about">
  <header class="panel lifted about__intro" aria-labelledby="about-title">
    <p class="eyebrow">The story</p>
    <h1 id="about-title">Where the embossed idea comes from</h1>
    <p>
      Growing up around Kashmiri crafts—the carved walnut wood, the embroidered pashmina, the deckled paper—there was always a sense of tactility missing on the web. Punching Cards is a small rebellion: a digital home that keeps the warmth of craft while embracing modern performance.
    </p>
  </header>

  <section class="panel lifted about__section" aria-labelledby="process-title">
    <div>
      <h2 id="process-title">How this starter is built</h2>
      <p>
        The site leans on SvelteKit’s file-based routing, progressive enhancement, and server endpoints. Every page is a gentle gradient of light and shadow, giving you a base that feels designed even before you tweak the copy.
      </p>
    </div>
    <aside class="about__aside" aria-label="Build checklist">
      <h3>Inside the project</h3>
      <ul>
        <li>Type-safe forms and API handlers</li>
        <li>SEO-friendly page metadata</li>
        <li>Blog feed with physics playground and optional ESP hook</li>
        <li>Stubbed login backed by Prisma seed data</li>
      </ul>
    </aside>
  </section>

  <section class="about__pillars" aria-label="Guiding pillars">
    {#each pillars as pillar}
      <article class="panel lifted about__card">
        <h3>{pillar.title}</h3>
        <p>{pillar.body}</p>
      </article>
    {/each}
  </section>

  <section class="panel lifted about__cta" aria-labelledby="cta-title">
    <div>
      <h2 id="cta-title">Bring the aesthetic to your next launch</h2>
      <p>
        Use the starter as-is, or fork it into a custom marketing system. The layout is intentionally light on framework opinions so your brand can shine.
      </p>
    </div>
    <a class="button primary" href="/blog">See the build notes</a>
  </section>
</article>

<style>
  .about {
    display: flex;
    flex-direction: column;
    gap: clamp(2rem, 5vw, 3rem);
  }

  .about__section {
    display: grid;
    gap: clamp(1.5rem, 4vw, 2.5rem);
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    align-items: start;
  }

  .about__aside {
    border-radius: 20px;
    padding: 1.5rem;
    background: linear-gradient(145deg, rgba(255, 255, 255, 0.95), rgba(178, 139, 77, 0.18));
    box-shadow: var(--shadow-soft-inset), var(--shadow-soft-highlight), var(--shadow-soft);
  }

  .about__aside ul {
    margin: 0;
    padding-left: 1.1rem;
  }

  .about__pillars {
    display: grid;
    gap: clamp(1.25rem, 3vw, 1.75rem);
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  }

  .about__card {
    padding: 1.6rem;
    min-height: 100%;
  }

  .about__cta {
    display: flex;
    flex-wrap: wrap;
    gap: 1.5rem;
    align-items: center;
    justify-content: space-between;
  }

  .about__cta p {
    max-width: 60ch;
  }

  @media (max-width: 680px) {
    .about__cta {
      flex-direction: column;
      align-items: flex-start;
    }
  }
</style>
