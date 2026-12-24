import { useSyncExternalStore } from 'react';

type ColorScheme = 'light' | 'dark';

const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
const listeners = new Set<() => void>();
let chosen: ColorScheme | null = null;

const currentScheme = (): ColorScheme => chosen ?? (systemDark.matches ? 'dark' : 'light');

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  systemDark.addEventListener('change', listener);
  return () => {
    listeners.delete(listener);
    systemDark.removeEventListener('change', listener);
  };
}

// O react-native-web só lê o tema do navegador: aqui o app também pode fixar claro ou escuro, com a
// mesma chamada do React Native.
export const Appearance = {
  getColorScheme: currentScheme,
  setColorScheme(scheme: ColorScheme | 'auto') {
    chosen = scheme === 'auto' ? null : scheme;
    listeners.forEach((listener) => listener());
  },
};

export function useColorScheme(): ColorScheme {
  return useSyncExternalStore(subscribe, currentScheme);
}
