import type { SupabaseClient } from '@supabase/supabase-js';

import type { Database } from './database.types';

export type LexiSupabaseClient = SupabaseClient<Database>;

/** A demonstração na web não tem conta: ninguém cria cadastro nem envia dados por ela. */
export const supabase: LexiSupabaseClient | null = null;
