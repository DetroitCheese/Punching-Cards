<script lang="ts">
  import { flash } from '$lib/stores/flash';

  const remove = (id: number) => flash.remove(id);
</script>

{#if $flash.length}
  <ol class="flash-deck" aria-live="polite">
    {#each $flash as message (message.id)}
      <li class={`toast ${message.kind}`}>
        <span>{message.text}</span>
        <button type="button" class="close" on:click={() => remove(message.id)} aria-label="Dismiss message">
          &times;
        </button>
      </li>
    {/each}
  </ol>
{/if}

<style>
  .flash-deck {
    position: fixed;
    top: 1.5rem;
    right: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    list-style: none;
    margin: 0;
    padding: 0;
    z-index: 1000;
  }

  .toast {
    display: inline-flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem 1rem;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.9);
    box-shadow: 0 18px 38px rgba(31, 26, 23, 0.22);
    border: 1px solid rgba(255, 255, 255, 0.7);
    font-weight: 600;
  }

  .toast.success {
    color: var(--accent-600);
  }

  .toast.error {
    color: #8b2f23;
  }

  .toast.info {
    color: rgba(31, 26, 23, 0.75);
  }

  .close {
    border: none;
    background: transparent;
    color: inherit;
    font-size: 1.1rem;
    cursor: pointer;
    padding: 0 0.25rem;
    line-height: 1;
  }

  .close:hover,
  .close:focus-visible {
    opacity: 0.7;
  }

  @media (max-width: 640px) {
    .flash-deck {
      left: 50%;
      right: auto;
      transform: translateX(-50%);
      width: min(90vw, 480px);
      align-items: center;
    }

    .toast {
      width: 100%;
      justify-content: space-between;
    }
  }
</style>
