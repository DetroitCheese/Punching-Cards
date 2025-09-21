<script lang="ts">
  import { goto } from '$app/navigation';
  import { page } from '$app/stores';

  import FlashDeck from '$components/FlashDeck.svelte';
  import { navLinks } from '$lib/data/navigation';

  export let data;

  let user = data?.user ?? null;
  $: user = data?.user ?? null;

  $: currentPath = $page.url.pathname;
  $: filteredLinks = navLinks.filter((link) => {
    if (link.requiresAuth && !user) return false;
    if (link.hideWhenAuthenticated && user) return false;
    return true;
  });

  async function logout() {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch (error) {
      console.error('Failed to terminate session', error);
    } finally {
      goto('/');
    }
  }
</script>

<svelte:head>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
  <link
    href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600&family=Work+Sans:wght@400;500;600&display=swap"
    rel="stylesheet"
  />
  <meta name="theme-color" content="#f4eee4" />
</svelte:head>

<div class="page">
  <FlashDeck />
  <header class="site-header">
    <a class="brand" href="/">Punching Cards</a>
    <nav aria-label="Primary navigation" class="site-nav">
      {#each filteredLinks as link}
        {@const active = currentPath === link.href || (link.href !== '/' && currentPath.startsWith(link.href))}
        <a
          class="nav-link"
          href={link.href}
          rel="prefetch"
          aria-current={active ? 'page' : undefined}
          class:active={active}
        >
          {link.label}
        </a>
      {/each}
      {#if user}
        <button type="button" class="nav-link logout" on:click={logout}>Log out</button>
      {/if}
    </nav>
  </header>

  <main class="site-main">
    <slot />
  </main>

  <footer class="site-footer">
    <small>© {new Date().getFullYear()} Punching Cards. Crafted in Svelte.</small>
  </footer>
</div>

<style>
  :global(:root) {
    color-scheme: light;
    --cream-50: #faf5ed;
    --cream-100: #f2e8d9;
    --cream-200: #e7d9c2;
    --ink-900: #1f1a17;
    --accent-500: #b08a4f;
    --accent-600: #8d6c39;
    --shadow-soft: 28px 28px 56px rgba(31, 26, 23, 0.18);
    --shadow-soft-inset: inset 4px 4px 10px rgba(31, 26, 23, 0.22);
    --shadow-soft-highlight: inset -6px -6px 14px rgba(255, 255, 255, 0.9);
  }

  :global(*) {
    box-sizing: border-box;
  }

  :global(body) {
    margin: 0;
    font-family: 'Work Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    background-color: var(--cream-100);
    background-image: radial-gradient(circle at top left, rgba(255, 255, 255, 0.8), transparent 55%),
      linear-gradient(150deg, rgba(255, 255, 255, 0.65), rgba(0, 0, 0, 0.05)), url('/pattern.svg');
    background-repeat: no-repeat, no-repeat, repeat;
    background-size: cover, cover, 520px;
    color: var(--ink-900);
    min-height: 100dvh;
    line-height: 1.6;
  }

  :global(h1, h2, h3) {
    font-family: 'Playfair Display', Georgia, serif;
    font-weight: 600;
    color: var(--ink-900);
    margin: 0 0 0.5rem;
  }

  :global(p) {
    margin: 0 0 1rem;
  }

:global(.lifted) {
    border-radius: 32px;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.96), rgba(178, 139, 77, 0.14));
    border: 1px solid rgba(255, 255, 255, 0.7);
    box-shadow: var(--shadow-soft), -22px -22px 44px rgba(255, 255, 255, 0.78);
    backdrop-filter: blur(5px);
  }

  :global(.input) {
    width: 100%;
    font: inherit;
    padding: 0.9rem 1.1rem;
    border-radius: 18px;
    border: 1px solid rgba(31, 26, 23, 0.12);
    background: rgba(255, 255, 255, 0.9);
    box-shadow: var(--shadow-soft-inset), var(--shadow-soft-highlight);
    outline: none;
    transition: box-shadow 160ms ease, border-color 160ms ease;
  }

  :global(.input:focus-visible) {
    border-color: rgba(178, 139, 77, 0.6);
    box-shadow: 0 0 0 3px rgba(178, 139, 77, 0.25), var(--shadow-soft-inset), var(--shadow-soft-highlight);
  }

  .page {
    min-height: 100dvh;
    display: flex;
    flex-direction: column;
    backdrop-filter: blur(3px);
  }

  .site-header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    padding: 1.5rem clamp(1.5rem, 3vw, 3.5rem) 1rem;
    gap: 1rem;
  }

  .brand {
    font-family: 'Playfair Display', Georgia, serif;
    font-size: clamp(1.4rem, 3vw, 1.9rem);
    font-weight: 600;
    letter-spacing: 0.06em;
    color: var(--ink-900);
    text-decoration: none;
    text-transform: uppercase;
  }

  .site-nav {
    display: flex;
    flex-wrap: wrap;
    gap: 0.85rem;
    justify-content: flex-end;
    align-items: center;
  }

  .nav-link {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.6rem 1.2rem;
    border-radius: 999px;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(178, 139, 77, 0.22));
    border: 1px solid rgba(255, 255, 255, 0.6);
    color: inherit;
    text-decoration: none;
    font-weight: 600;
    letter-spacing: 0.01em;
    box-shadow: var(--shadow-soft-inset), var(--shadow-soft-highlight), var(--shadow-soft);
    transition: transform 160ms ease, box-shadow 160ms ease, background 160ms ease;
  }

  .nav-link:hover,
  .nav-link:focus-visible {
    transform: translateY(-3px);
    box-shadow: 0 22px 44px rgba(31, 26, 23, 0.22), var(--shadow-soft-inset), var(--shadow-soft-highlight);
  }

  .nav-link.active {
    background: linear-gradient(140deg, rgba(255, 255, 255, 0.98), rgba(176, 138, 79, 0.32));
    color: var(--accent-600);
  }

  .logout {
    cursor: pointer;
    border: none;
  }

  .site-main {
    flex: 1;
    padding: clamp(1.75rem, 4vw, 3.5rem) clamp(1.5rem, 4.5vw, 4rem) clamp(2.5rem, 6vw, 4.5rem);
    display: flex;
    flex-direction: column;
    gap: clamp(2rem, 6vw, 3.75rem);
  }

  .site-footer {
    text-align: center;
    padding: 2rem;
    color: rgba(31, 26, 23, 0.65);
    font-size: 0.9rem;
  }

  @media (max-width: 720px) {
    .site-header {
      justify-content: center;
      text-align: center;
    }

    .site-nav {
      justify-content: center;
    }
  }
</style>
