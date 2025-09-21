<script lang="ts">
  import { goto } from '$app/navigation';

  import { flash } from '$lib/stores/flash';

  let email = '';
  let password = '';
  let status: 'idle' | 'loading' | 'success' | 'error' = 'idle';
  let message = '';

  async function handleLogin(event: SubmitEvent) {
    event.preventDefault();
    status = 'loading';
    message = '';

    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(data?.message ?? 'Unable to sign in. Please try again.');
      }

      status = 'success';
      message = data?.message ?? 'Welcome back!';

      flash.success(data?.message ?? 'Welcome back!');

      if (data?.redirectTo) {
        await goto(data.redirectTo);
      } else {
        await goto('/admin');
      }
    } catch (error) {
      status = 'error';
      message = error instanceof Error ? error.message : 'Unable to sign in. Please try again.';
      flash.error(message);
    }
  }
</script>

<svelte:head>
  <title>Login — Punching Cards admin preview</title>
  <meta
    name="description"
    content="Use your Punching Cards credentials to access the admin workspace and manage protected content."
  />
</svelte:head>

<section class="login-page">
  <header class="panel lifted login__intro" aria-labelledby="login-title">
    <p class="eyebrow">Admin access</p>
    <h1 id="login-title">Log in to your private workspace</h1>
    <p>
      Sign in with your credentials to access the admin area. New to the project? Create an account on the
      <a class="inline-link" href="/register">registration page</a> and you’ll be whisked straight into the dashboard.
    </p>
  </header>

  <form class="panel lifted login__form" on:submit={handleLogin}>
    <fieldset>
      <legend>Demo credentials</legend>
      <p>Email: <code>demo@example.com</code></p>
      <p>Password: <code>PunchingCardsDemo1</code></p>
    </fieldset>

    <label for="login-email">Email</label>
    <input
      id="login-email"
      class="input"
      type="email"
      name="email"
      bind:value={email}
      autocomplete="email"
      required
    />

    <label for="login-password">Password</label>
    <input
      id="login-password"
      class="input"
      type="password"
      name="password"
      bind:value={password}
      autocomplete="current-password"
      required
      minlength="8"
    />

    <button class="button primary" type="submit" disabled={status === 'loading'}>
      {status === 'loading' ? 'Signing in…' : 'Sign in'}
    </button>
    <p class="login__hint">Forgot password? <a class="inline-link" href="/reset">Reset it</a>.</p>
    <p class:login__status-success={status === 'success'} class:login__status-error={status === 'error'} aria-live="polite">
      {message}
    </p>
  </form>

  <section class="panel lifted login__next" aria-labelledby="next-title">
    <h2 id="next-title">Admin highlights</h2>
    <ul>
      <li>Review and manage newsletter subscribers.</li>
      <li>Gatekeep upcoming sections with server load guards.</li>
      <li>Extend the Prisma models with roles and content collections.</li>
    </ul>
  </section>
</section>

<style>
    :global(.inline-link) {
    color: var(--accent-600);
    font-weight: 600;
  }

  .login-page {
    display: flex;
    flex-direction: column;
    gap: clamp(2rem, 5vw, 3.5rem);
  }

  .login__form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .login__form fieldset {
    border: 1px dashed rgba(31, 26, 23, 0.25);
    border-radius: 20px;
    padding: 1.1rem 1.4rem;
    background: rgba(255, 255, 255, 0.72);
  }

  .login__form code {
    font-size: 0.9rem;
  }

  .login__status-success {
    color: var(--accent-600);
    font-weight: 600;
  }

  .login__status-error {
    color: #8b2f23;
    font-weight: 600;
  }

  .login__next ul {
    margin: 0;
    padding-left: 1.2rem;
  }
</style>
