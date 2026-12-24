import '@/web/setup';

import { migrate } from 'drizzle-orm/expo-sqlite/migrator';
import { useEffect, useState } from 'react';

import { container } from '@/core/di/container';
import { TOKENS } from '@/core/di/tokens';
import { logger } from '@/shared/utils/logger';
import { openWebDatabase } from '@/web/database/webDatabase';

import type { Database } from './client';
import migrations from './migrations/migrations';

interface DatabaseMigrationsState {
  ready: boolean;
  error: Error | undefined;
}

async function prepareDatabase(): Promise<void> {
  await openWebDatabase();
  await migrate(container.resolve<Database>(TOKENS.Database), migrations);
}

/** Na web, abrir o banco é assíncrono (baixa o SQLite em WebAssembly); depois, as migrations. */
export function useDatabaseMigrations(): DatabaseMigrationsState {
  const [state, setState] = useState<DatabaseMigrationsState>({ ready: false, error: undefined });

  useEffect(() => {
    let active = true;
    prepareDatabase()
      .then(() => {
        if (active) {
          setState({ ready: true, error: undefined });
        }
      })
      .catch((cause: unknown) => {
        logger.warn('database', 'Could not prepare the local database.', cause);
        if (active) {
          const error = cause instanceof Error ? cause : new Error(String(cause));
          setState({ ready: false, error });
        }
      });
    return () => {
      active = false;
    };
  }, []);

  return state;
}
