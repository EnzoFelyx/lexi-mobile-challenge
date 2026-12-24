import { drizzle } from 'drizzle-orm/expo-sqlite/driver';
import type { SQLiteDatabase } from 'expo-sqlite';

import { webDatabaseConnection } from '@/web/database/webDatabase';

import * as schema from './schema';

// Na web, o mesmo Drizzle fala com o SQLite em WebAssembly. A conexão tem só as chamadas do
// expo-sqlite que o Drizzle e o seed usam, por isso a conversão de tipo.
export const sqliteConnection = webDatabaseConnection as unknown as SQLiteDatabase;

export const database = drizzle(sqliteConnection, { schema });

export type Database = typeof database;
