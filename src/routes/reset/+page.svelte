<script lang="ts">
  import { goto } from '$app/navigation';

  import { flash } from '$lib/stores/flash';

  let email = '';
  let password = '';
  let confirmPassword = '';
  let status: 'idle' | 'loading' | 'success' | 'error' = 'idle';
  let message = '';

  async function handleReset(event: SubmitEvent) {
    event.preventDefault();
    status = 'loading';
    message = '';

    try {
      const res = await fetch('/api/auth/reset', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, password, confirmPassword })
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(data?.message ?? 'Unable to update your password.');
      }

      status = 'success';
      message = data?.message ?? 'Password updated. You can now sign in.';
      flash.success(message);
      email = '';
      password = '';
      confirmPassword = '';
      await goto('/login');
    } catch (error) {
      status = 'error';
      message = error instanceof Error ? error.message : 'Unable to update your password. Please try again.';
      flash.error(message);
    }
  }
</script>

<svelte:head>
  <title>Reset password — Punching Cards</title>
  <meta
    name="description"
    content="Reset your Punching Cards account password and jump back into the admin workspace."
  />
</svelte:head>

<section class="reset">
  <header class="panel lifted reset__intro" aria-labelledby="reset-title">
    <p class="eyebrow">Lost access</p>
    <h1 id="reset-title">Reset your Punching Cards password</h1>
    <p>
      Enter the email tied to your account and set a fresh password. We’ll invalidate prior sessions so only you can sign in
      with the new credentials.
    </p>
  </header>

  <form class="panel lifted reset__form" on:submit={handleReset}>
    <label for="reset-email">Email</label>
    <input
      id="reset-email"
      class="input"
      type="email"
      name="email"
      bind:value={email}
      autocomplete="email"
      required
    />

    <label for="reset-password">New password</label>
    <input
      id="reset-password"
      class="input"
      type="password"
      name="password"
      bind:value={password}
      autocomplete="new-password"
      placeholder="At least 8 characters, mix upper/lowercase and a number"
      required
      minlength="8"
    />

    <label for="reset-confirm">Confirm password</label>
    <input
      id="reset-confirm"
      class="input"
      type="password"
      name="confirmPassword"
      bind:value={confirmPassword}
      autocomplete="new-password"
      required
      minlength="8"
    />

    <button class="button primary" type="submit" disabled={status === 'loading'}>
      {status === 'loading' ? 'Updating…' : 'Update password'}
    </button>

    <p class:status-success={status === 'success'} class:status-error={status === 'error'} aria-live="polite">
      {message}
    </p>
  </form>
</section>

<style>
  .reset {
    display: flex;
    flex-direction: column;
    gap: clamp(2rem, 5vw, 3.5rem);
  }

  .reset__form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .status-success {
    color: var(--accent-600);
    font-weight: 600;
  }

  .status-error {
    color: #8b2f23;
    font-weight: 600;
  }
</style>
