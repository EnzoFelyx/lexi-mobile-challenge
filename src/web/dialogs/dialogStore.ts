import type { AlertButton } from 'react-native';

// Alerta aberto no momento (na web, desenhado pelo DialogHost).
export interface DialogRequest {
  title: string;
  message?: string;
  buttons: readonly AlertButton[];
  onDismiss?: () => void;
}

let current: DialogRequest | null = null;
const listeners = new Set<() => void>();

function set(next: DialogRequest | null) {
  current = next;
  listeners.forEach((listener) => listener());
}

export const dialogStore = {
  get: () => current,
  open: (request: DialogRequest) => set(request),
  close: () => set(null),
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};
