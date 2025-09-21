<script lang="ts">
  import { goto } from '$app/navigation';

  import { flash } from '$lib/stores/flash';

  let email = '';
  let password = '';
  let status: 'idle' | 'loading' | 'success' | 'error' = 'idle';
  let message = '';

  async function handleRegister(event: SubmitEvent) {
    event.preventDefault();
    status = 'loading';
    message = '';

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(data?.message ?? 'Unable to create your account.');
      }

      status = 'success';
      message = data?.message ?? 'Your account is ready.';
      flash.success(message);
      await goto(data?.redirectTo ?? '/admin');
    } catch (error) {
      status = 'error';
      message = error instanceof Error ? error.message : 'Unable to create your account.';
      flash.error(message);
    }
  }
</script>

<svelte:head>
  <title>Register — Join the Punching Cards admin workspace</title>
  <meta
    name="description"
    content="Create a Punching Cards admin account and access the protected workspace with newsletter and content controls."
  />
</svelte:head>

<section class="register-page">
  <header class="panel lifted register__intro" aria-labelledby="register-title">
    <p class="eyebrow">Create access</p>
    <h1 id="register-title">Open the doors to your tactile workspace</h1>
    <p>
      Craft an account to manage your Punching Cards site. We protect credentials with salted hashing and short-lived
      sessions, so you can focus on storytelling.
    </p>
  </header>

  <form class="panel lifted register__form" on:submit={handleRegister}>
    <label for="register-email">Email</label>
    <input
      id="register-email"
      class="input"
      type="email"
      name="email"
      bind:value={email}
      autocomplete="email"
      required
    />

    <label for="register-password">Password</label>
    <input
      id="register-password"
      class="input"
      type="password"
      name="password"
      bind:value={password}
      autocomplete="new-password"
      placeholder="At least 8 characters, mix upper/lowercase and a number"
      required
      minlength="8"
    />

    <button class="button primary" type="submit" disabled={status === 'loading'}>
      {status === 'loading' ? 'Creating account…' : 'Create account'}
    </button>

    <p class:register__status-success={status === 'success'} class:register__status-error={status === 'error'} aria-live="polite">
      {message}
    </p>
  </form>

  <section class="panel lifted register__reassurance" aria-label="Security notes">
    <h2>Security at a glance</h2>
    <ul>
      <li>Passwords are hashed with bcrypt before touching the database.</li>
      <li>Sessions store only hashed tokens—cookies never expose raw identifiers.</li>
      <li>Logouts invalidate sessions server-side and remove the secure cookie.</li>
    </ul>
  </section>
</section>

<style>
  .register-page {
    display: flex;
    flex-direction: column;
    gap: clamp(2rem, 5vw, 3.5rem);
  }

  .register__form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .register__reassurance ul {
    margin: 0;
    padding-left: 1.2rem;
  }

  .register__status-success {
    color: var(--accent-600);
    font-weight: 600;
  }

  .register__status-error {
    color: #8b2f23;
    font-weight: 600;
  }
</style>
