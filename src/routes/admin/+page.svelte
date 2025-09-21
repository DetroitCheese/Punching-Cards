<script lang="ts">
  export let data;

  const { user } = data;

  const cards = [
    {
      title: 'Publish punchy devlogs',
      description: 'Draft and schedule new blog entries or wire the CMS of your choice to feed `/blog`.'
    },
    {
      title: 'Curate gated content',
      description: 'Protect routes with server load functions and expand the Prisma schema with collections, roles, or editorial drafts.'
    },
    {
      title: 'Audit sessions',
      description: 'Sessions are stored with hashed tokens—add expirations or revoke flows to align with your security posture.'
    }
  ];
</script>

<svelte:head>
  <title>Admin — Punching Cards workspace</title>
  <meta name="robots" content="noindex, nofollow" />
</svelte:head>

<section class="admin">
  <header class="panel lifted admin__intro" aria-labelledby="admin-title">
    <p class="eyebrow">Welcome back</p>
    <h1 id="admin-title">Hi {user?.email ?? 'admin'}, your workspace awaits</h1>
    <p>
      Use this space as the launchpad for protected content. Start wiring data sources, add dashboards, or blend in content
      tools—the auth scaffolding is already handled.
    </p>
  </header>

  <section class="admin__grid" aria-label="Admin quick actions">
    {#each cards as card}
      <article class="panel lifted admin__card">
        <h2>{card.title}</h2>
        <p>{card.description}</p>
      </article>
    {/each}
  </section>
</section>

<style>
  .admin {
    display: flex;
    flex-direction: column;
    gap: clamp(2rem, 5vw, 3.5rem);
  }

  .admin__grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: clamp(1.5rem, 4vw, 2.5rem);
  }

  .admin__card {
    min-height: 100%;
  }
</style>
