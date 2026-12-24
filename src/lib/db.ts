import { neon, type NeonQueryFunction } from '@neondatabase/serverless';

let _sql: NeonQueryFunction<false, false> | null = null;

/**
 * Client SQL Neon (Postgres serverless, connexion HTTP).
 * Variable attendue : DATABASE_URL (injectée automatiquement par l’intégration Neon de Vercel).
 */
export function getSql(): NeonQueryFunction<false, false> {
  if (_sql) return _sql;
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) {
    throw new Error(
      'DATABASE_URL manquante : connectez une base Neon Postgres (Vercel → Storage → Neon) et ajoutez DATABASE_URL aux variables d’environnement.'
    );
  }
  _sql = neon(url);
  return _sql;
}

let schemaPromise: Promise<void> | null = null;

/** Crée les tables si elles n’existent pas encore (idempotent, exécuté une fois par instance). */
export function ensureSchema(): Promise<void> {
  if (!schemaPromise) {
    schemaPromise = (async () => {
      const sql = getSql();
      await sql`
        CREATE TABLE IF NOT EXISTS users (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          email text UNIQUE NOT NULL,
          name text NOT NULL,
          password_hash text NOT NULL,
          role text NOT NULL DEFAULT 'user',
          is_active boolean NOT NULL DEFAULT true,
          invitation_id uuid,
          created_at timestamptz NOT NULL DEFAULT now(),
          last_login_at timestamptz
        )`;
      await sql`
        CREATE TABLE IF NOT EXISTS invitations (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          code text UNIQUE NOT NULL,
          label text,
          role text NOT NULL DEFAULT 'user',
          max_uses integer NOT NULL DEFAULT 1,
          used_count integer NOT NULL DEFAULT 0,
          expires_at timestamptz,
          revoked boolean NOT NULL DEFAULT false,
          created_by uuid REFERENCES users(id) ON DELETE SET NULL,
          created_at timestamptz NOT NULL DEFAULT now()
        )`;
      await sql`
        CREATE TABLE IF NOT EXISTS progress (
          user_id uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
          data jsonb NOT NULL DEFAULT '{}'::jsonb,
          updated_at timestamptz NOT NULL DEFAULT now()
        )`;
    })().catch((err) => {
      schemaPromise = null;
      throw err;
    });
  }
  return schemaPromise;
}

export interface DbUser {
  id: string;
  email: string;
  name: string;
  password_hash: string;
  role: 'admin' | 'user';
  is_active: boolean;
  created_at: string;
  last_login_at: string | null;
}
