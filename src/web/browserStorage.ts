// O portfólio e as outras demonstrações dividem o mesmo endereço, e portanto o mesmo localStorage.
const PREFIX = 'lexi.';

/** Armazenamento chave-valor do navegador, no lugar do `expo-sqlite/kv-store`. */
export const browserStorage = {
  getItem: (key: string): string | null => window.localStorage.getItem(PREFIX + key),
  setItem: (key: string, value: string): void => window.localStorage.setItem(PREFIX + key, value),
};
