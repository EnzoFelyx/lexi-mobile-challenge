import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

import { createWebDatabase, type WebDatabase } from '../createWebDatabase';
import type { SqliteWasmModule } from '../sqliteWasm.types';

// O SQLite de verdade, o mesmo que vai para o navegador.
const folder = join(dirname(require.resolve('expo-sqlite/package.json')), 'web/wa-sqlite');

type InstantiateWasm = (
  imports: WebAssembly.Imports,
  onReady: (instance: WebAssembly.Instance) => void,
) => WebAssembly.Exports;

type CreateModule = (options: { instantiateWasm: InstantiateWasm }) => Promise<SqliteWasmModule>;

async function openDatabase(saved: Uint8Array | null = null): Promise<WebDatabase> {
  const createModule = jest.requireActual<CreateModule>(join(folder, 'wa-sqlite.js'));
  const module = await createModule({
    instantiateWasm: (imports, onReady) => {
      const wasm = new WebAssembly.Module(readFileSync(join(folder, 'wa-sqlite.wasm')));
      const instance = new WebAssembly.Instance(wasm, imports);
      onReady(instance);
      return instance.exports;
    },
  });
  return createWebDatabase(module, saved);
}

const insertFavorite = (database: WebDatabase, word: string) =>
  database.prepareSync('INSERT INTO favorites (word) VALUES (?)').executeSync([word]);

const savedWords = (database: WebDatabase) =>
  database
    .prepareSync('SELECT word FROM favorites ORDER BY id')
    .executeForRawResultSync([])
    .getAllSync()
    .flat();

async function openWithFavorites(): Promise<WebDatabase> {
  const database = await openDatabase();
  database.execSync('CREATE TABLE favorites (id INTEGER PRIMARY KEY, word TEXT, created_at REAL);');
  return database;
}

describe('createWebDatabase', () => {
  it('writes and reads accented text, numbers and nulls', async () => {
    const database = await openWithFavorites();
    const result = database
      .prepareSync('INSERT INTO favorites (word, created_at) VALUES (?, ?)')
      .executeSync(['café ✨', 1_790_000_000_000]);

    expect(result.changes).toBe(1);
    insertFavorite(database, 'plain');
    expect(
      database
        .prepareSync('SELECT word, created_at FROM favorites ORDER BY id')
        .executeSync([])
        .getAllSync(),
    ).toEqual([
      { word: 'café ✨', created_at: 1_790_000_000_000 },
      { word: 'plain', created_at: null },
    ]);
  });

  it('counts changed rows, so the copy is saved only when something changes', async () => {
    const database = await openWithFavorites();
    insertFavorite(database, 'Um');
    const before = database.totalChanges();
    savedWords(database);
    expect(database.totalChanges()).toBe(before);
    insertFavorite(database, 'Dois');
    expect(database.totalChanges()).toBe(before + 1);
  });

  it('throws on invalid SQL', async () => {
    const database = await openDatabase();
    expect(() => database.execSync('SELECT * FROM missing;')).toThrow(/no such table/);
  });

  // O banco reaberto precisa poder crescer: já falhou com o tamanho passado do jeito errado.
  it('reopens the saved copy and keeps writing to it', async () => {
    const database = await openWithFavorites();
    insertFavorite(database, 'Guardado');

    const reopened = await openDatabase(database.serialize());
    expect(savedWords(reopened)).toEqual(['Guardado']);

    const longWord = 'x'.repeat(20_000);
    for (let index = 0; index < 100; index += 1) insertFavorite(reopened, longWord);
    const again = await openDatabase(reopened.serialize());
    expect(savedWords(again)).toHaveLength(101);
  });
});
