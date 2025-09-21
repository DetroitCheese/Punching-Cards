import { writable } from 'svelte/store';

type FlashKind = 'success' | 'error' | 'info';

export type FlashMessage = {
  id: number;
  kind: FlashKind;
  text: string;
};

const createFlashStore = () => {
  const { subscribe, update } = writable<FlashMessage[]>([]);
  let counter = 0;

  const remove = (id: number) => {
    update((messages) => messages.filter((msg) => msg.id !== id));
  };

  const push = (kind: FlashKind, text: string, duration = 4000) => {
    const id = ++counter;
    update((messages) => [...messages, { id, kind, text }]);

    if (duration > 0) {
      setTimeout(() => remove(id), duration);
    }

    return id;
  };

  return {
    subscribe,
    push,
    remove,
    success: (text: string, duration?: number) => push('success', text, duration),
    error: (text: string, duration?: number) => push('error', text, duration),
    info: (text: string, duration?: number) => push('info', text, duration)
  };
};

export const flash = createFlashStore();
