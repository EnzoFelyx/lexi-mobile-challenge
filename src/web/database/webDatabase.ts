import createWasmModule from 'lexi-wa-sqlite';
import wasmUrl from 'lexi-wa-sqlite.wasm';

import { logger } from '@/shared/utils/logger';

import { createWebDatabase, type WebDatabase, type WebStatement } from './createWebDatabase';
import { loadDatabaseFile, saveDatabaseFile } from './databaseStorage';

// O SQLite que já vem dentro do expo-sqlite, usado direto na página. A versão web do expo-sqlite
// roda num worker e, nas chamadas síncronas (as do Drizzle), depende de SharedArrayBuffer, que
// exigiria isolar o site inteiro (COOP/COEP). Aqui o banco fica na memória da página, com uma cópia
// no IndexedDB.

// Espera as mudanças pararem de chegar antes de gravar a cópia.
const SAVE_DELAY_MS = 400;

interface WebTransaction {
  runAsync(sql: string, params: readonly unknown[]): Promise<void>;
}

let opened: WebDatabase | null = null;
let opening: Promise<void> | null = null;
let saveTimer: ReturnType<typeof setTimeout> | undefined;

function requireDatabase(): WebDatabase {
  if (!opened) throw new Error('Database used before openWebDatabase().');
  return opened;
}

function save() {
  clearTimeout(saveTimer);
  saveTimer = undefined;
  // Sem o IndexedDB (ex.: navegação privada), o app continua, só não guarda para a próxima visita.
  saveDatabaseFile(requireDatabase().serialize()).catch((error: unknown) => {
    logger.warn('database', 'Could not save the data in this browser.', error);
  });
}

function scheduleSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(save, SAVE_DELAY_MS);
}

// Executa e, se alguma linha mudou, agenda a cópia.
function tracked<T>(action: (database: WebDatabase) => T): T {
  const database = requireDatabase();
  const before = database.totalChanges();
  const result = action(database);
  if (database.totalChanges() !== before) scheduleSave();
  return result;
}

async function open(): Promise<void> {
  const [module, saved] = await Promise.all([
    createWasmModule({ locateFile: () => wasmUrl }),
    loadDatabaseFile().catch((error: unknown) => {
      logger.warn('database', 'Could not read the data saved in this browser.', error);
      return null;
    }),
  ]);
  const database = createWebDatabase(module, saved);
  opened = database;
  // Fechou ou trocou de aba antes do tempo de espera: grava já.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && saveTimer !== undefined) save();
  });
}

export function openWebDatabase(): Promise<void> {
  opening ??= open();
  return opening;
}

// A conexão que o Drizzle recebe. Existe desde o import (o container a registra ali), mas só pode
// ser usada depois do openWebDatabase.
export const webDatabaseConnection = {
  execSync: (sql: string) => tracked((database) => database.execSync(sql)),
  prepareSync(sql: string): WebStatement {
    return {
      executeSync: (params) => tracked((database) => database.prepareSync(sql).executeSync(params)),
      executeForRawResultSync: (params) =>
        tracked((database) => database.prepareSync(sql).executeForRawResultSync(params)),
    };
  },
  /** O seed: uma transação na própria conexão, porque na memória da página só existe uma. */
  async withExclusiveTransactionAsync(
    task: (transaction: WebTransaction) => Promise<void>,
  ): Promise<void> {
    const database = requireDatabase();
    database.execSync('BEGIN');
    try {
      await task({
        runAsync: async (sql, params) => {
          tracked((current) => current.prepareSync(sql).executeSync(params));
        },
      });
      database.execSync('COMMIT');
    } catch (error) {
      database.execSync('ROLLBACK');
      throw error;
    }
  },
};
