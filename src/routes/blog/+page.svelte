<script lang="ts">
  import { onDestroy, onMount } from 'svelte';
  import { spring } from 'svelte/motion';

  import { flash } from '$lib/stores/flash';

  type Post = {
    title: string;
    summary: string;
    date: string;
    category: string;
    readingTime: string;
  };

  const posts: Post[] = [
    {
      title: 'Layering tactile UI with CSS variables',
      summary: 'A closer look at how Punching Cards composes embossed depth using shared tokens, gradients, and box shadows.',
      date: 'Jan 11, 2025',
      category: 'Design systems',
      readingTime: '6 min read'
    },
    {
      title: 'Securing sessions with hashed cookies',
      summary: 'Walk through the auth scaffolding: bcrypt hashing, session tokens, and how to adapt the flow to Lucia or Supabase.',
      date: 'Dec 20, 2024',
      category: 'Engineering',
      readingTime: '8 min read'
    },
    {
      title: 'From punch cards to launch pads',
      summary: 'Framing the brand story—why retro computing and tactile design mesh, and how to scale the motif across pages.',
      date: 'Nov 28, 2024',
      category: 'Narrative',
      readingTime: '5 min read'
    }
  ];

  const pointer = spring({ x: 0, y: 0 }, { stiffness: 0.18, damping: 0.28 });

  let playground: HTMLElement | null = null;
  let bounds = { left: 0, top: 0, width: 0, height: 0 };
  let pointerSnapshot = { x: 0, y: 0 };
  let stiffness = 0.18;
  let damping = 0.28;
  let motionReduced = false;
  let showPointer = true;

  const unsubscribe = pointer.subscribe((value) => (pointerSnapshot = value));

  let email = '';
  let status: 'idle' | 'loading' | 'success' | 'error' = 'idle';
  let message = '';

  function updateBounds() {
    if (!playground) return;
    const rect = playground.getBoundingClientRect();
    bounds = {
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height
    };
  }

  function clampToBounds(x: number, y: number) {
    const clampedX = Math.min(Math.max(x, 0), bounds.width);
    const clampedY = Math.min(Math.max(y, 0), bounds.height);
    return { x: clampedX, y: clampedY };
  }

  function applySpringConfig() {
    (pointer as typeof pointer & { stiffness: number; damping: number }).stiffness = stiffness;
    (pointer as typeof pointer & { stiffness: number; damping: number }).damping = damping;
  }

  function syncSpring() {
    applySpringConfig();
    pointer.set(pointerSnapshot);
  }

  function handleMousemove(event: MouseEvent) {
    if (motionReduced || !showPointer) return;
    const relativeX = event.clientX - bounds.left;
    const relativeY = event.clientY - bounds.top;
    const point = clampToBounds(relativeX, relativeY);
    applySpringConfig();
    pointer.set(point);
  }

  function handleLeave() {
    if (motionReduced || !showPointer) return;
    applySpringConfig();
    pointer.set({ x: bounds.width / 2, y: bounds.height / 2 });
  }

  onMount(() => {
    updateBounds();
    applySpringConfig();
    pointer.set({ x: bounds.width / 2, y: bounds.height / 2 });

    const handleResize = () => {
      updateBounds();
      applySpringConfig();
      pointer.set({ x: bounds.width / 2, y: bounds.height / 2 });
    };

    window.addEventListener('resize', handleResize);

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const setMotionPreference = () => {
      motionReduced = media.matches;
    };
    setMotionPreference();
    media.addEventListener('change', setMotionPreference);

    return () => {
      window.removeEventListener('resize', handleResize);
      media.removeEventListener('change', setMotionPreference);
    };
  });

  onDestroy(() => {
    unsubscribe();
  });

  async function subscribe(event: SubmitEvent) {
    event.preventDefault();
    if (!email) return;
    status = 'loading';
    message = '';

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email })
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(data?.message ?? 'Unable to subscribe right now.');
      }

      status = 'success';
      message = data?.message ?? 'Thanks! We just queued the next changelog for you.';
      flash.success(message);
      email = '';
    } catch (error) {
      status = 'error';
      message = error instanceof Error ? error.message : 'Something went wrong. Please try again.';
      flash.error(message);
    }
  }

  function togglePointer() {
    showPointer = !showPointer;
    if (showPointer && !motionReduced) {
      applySpringConfig();
      pointer.set({ x: bounds.width / 2, y: bounds.height / 2 });
    }
  }
</script>

<svelte:head>
  <title>Punching Cards Blog — Release notes & experiments</title>
  <meta
    name="description"
    content="Stay in the loop with Punching Cards: embossed UI techniques, auth walkthroughs, and release notes for the tactile SvelteKit starter."
  />
</svelte:head>

<section class="blog">
  <header class="panel lifted blog__intro" aria-labelledby="blog-title">
    <p class="eyebrow">Punching Cards journal</p>
    <h1 id="blog-title">Changelog entries that still smell like ink</h1>
    <p>
      Follow along as we iterate on tactile UI, robust auth, and story-driven launches. Adjust the physics playground to feel
      how the brand responds to motion, then dig into the latest essays and release notes.
    </p>
  </header>

  <section class="panel lifted blog__playground" bind:this={playground} on:mousemove={handleMousemove} on:mouseleave={handleLeave} aria-label="Physics playground">
    <div class="playground__copy">
      <h2>Pointer inertia playground</h2>
      <p>
        Tune how the pointer orb trails your cursor. We use Svelte springs for the follow effect—perfect for showing off subtle
        motion without overwhelming the brand.
      </p>
      <div class="controls">
        <label for="stiffness">Stiffness <span>{stiffness.toFixed(2)}</span></label>
        <input
          id="stiffness"
          type="range"
          min="0.05"
          max="0.5"
          step="0.01"
          bind:value={stiffness}
          on:input={syncSpring}
        />

        <label for="damping">Damping <span>{damping.toFixed(2)}</span></label>
        <input
          id="damping"
          type="range"
          min="0.15"
          max="0.85"
          step="0.01"
          bind:value={damping}
          on:input={syncSpring}
        />

        <label class="toggle">
          <input type="checkbox" checked={showPointer} on:change={togglePointer} />
          <span>Show follower orb</span>
        </label>
      </div>
    </div>

    {#if showPointer && !motionReduced}
      <div
        class="pointer-orb"
        style={`transform: translate3d(${pointerSnapshot.x}px, ${pointerSnapshot.y}px, 0);`}
        aria-hidden="true"
      ></div>
    {/if}

    {#if motionReduced}
      <p class="motion-note">Motion is paused because your system prefers reduced movement.</p>
    {/if}
  </section>

  <section class="blog__posts" aria-label="Recent posts">
    {#each posts as post}
      <article class="panel lifted post">
        <p class="post__meta">{post.category} • {post.date} • {post.readingTime}</p>
        <h2>{post.title}</h2>
        <p>{post.summary}</p>
        <span class="button inline disabled" role="status">Full article coming soon</span>
      </article>
    {/each}
  </section>

  <section class="panel lifted blog__subscribe" aria-labelledby="subscribe-title">
    <div>
      <h2 id="subscribe-title">Get fresh build notes in your inbox</h2>
      <p>
        We send a single punchy email whenever a new tutorial or release rolls out. No spam, no tracking pixels—just tactile
        craft.
      </p>
    </div>

    <form class="subscribe" on:submit={subscribe}>
      <label class="sr-only" for="blog-email">Email address</label>
      <input
        id="blog-email"
        class="input"
        type="email"
        name="email"
        placeholder="you@example.com"
        bind:value={email}
        required
      />
      <button class="button primary" type="submit" disabled={status === 'loading'}>
        {status === 'loading' ? 'Subscribing…' : 'Subscribe'}
      </button>
    </form>
    <p
      class:status-success={status === 'success'}
      class:status-error={status === 'error'}
      aria-live="polite"
    >
      {message}
    </p>
  </section>
</section>

<style>
  .blog {
    display: flex;
    flex-direction: column;
    gap: clamp(2rem, 5vw, 3.5rem);
  }

  .blog__playground {
    position: relative;
    overflow: hidden;
    min-height: clamp(260px, 40vh, 420px);
    display: grid;
    gap: clamp(1.2rem, 3vw, 2rem);
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    align-items: center;
  }

  .playground__copy {
    max-width: 36ch;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .controls {
    display: grid;
    gap: 0.75rem;
  }

  .controls label {
    font-weight: 600;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .controls input[type='range'] {
    accent-color: var(--accent-600);
  }

  .toggle {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: 600;
  }

  .pointer-orb {
    position: absolute;
    width: 72px;
    height: 72px;
    border-radius: 50%;
    background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.9), rgba(178, 139, 77, 0.4));
    box-shadow: 0 18px 38px rgba(31, 26, 23, 0.22);
    pointer-events: none;
    transform: translate3d(-50%, -50%, 0);
    transition: opacity 160ms ease;
  }

  .motion-note {
    font-size: 0.9rem;
    opacity: 0.7;
  }

  .blog__posts {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: clamp(1.5rem, 4vw, 2.5rem);
  }

  .post {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .post__meta {
    font-size: 0.9rem;
    color: rgba(31, 26, 23, 0.65);
  }

  .blog__subscribe {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    align-items: end;
  }

  .subscribe {
    display: grid;
    gap: 0.75rem;
    grid-template-columns: 1fr auto;
    align-items: center;
  }

  .subscribe .button {
    white-space: nowrap;
  }

  .disabled {
    pointer-events: none;
    opacity: 0.6;
  }

  .status-success {
    color: var(--accent-600);
    font-weight: 600;
  }

  .status-error {
    color: #8b2f23;
    font-weight: 600;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @media (max-width: 640px) {
    .subscribe {
      grid-template-columns: 1fr;
    }

    .subscribe .button {
      width: 100%;
    }
  }
</style>
