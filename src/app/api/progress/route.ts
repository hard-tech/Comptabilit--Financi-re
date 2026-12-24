import { NextRequest, NextResponse } from 'next/server';
import { ensureSchema, getSql } from '@/lib/db';
import { requireUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

const MAX_BYTES = 2_000_000;

export async function GET() {
  const auth = await requireUser();
  if ('error' in auth) return auth.error;
  await ensureSchema();
  const sql = getSql();
  const rows = await sql`SELECT data, updated_at FROM progress WHERE user_id = ${auth.user.id} LIMIT 1`;
  const row = rows[0];
  const data = (row?.data ?? {}) as Record<string, unknown>;
  return NextResponse.json(
    {
      user: auth.user,
      data,
      exists: Boolean(row) && Object.keys(data).length > 0,
      updatedAt: row?.updated_at ?? null,
    },
    {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate',
      },
    }
  );
}

async function save(req: NextRequest) {
  const auth = await requireUser();
  if ('error' in auth) return auth.error;
  const raw = await req.text();
  if (raw.length > MAX_BYTES) {
    return NextResponse.json({ error: 'Progression trop volumineuse.' }, { status: 413 });
  }
  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: 'JSON invalide.' }, { status: 400 });
  }
  const data = (payload as { data?: unknown })?.data;
  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    return NextResponse.json({ error: 'Format de progression invalide.' }, { status: 400 });
  }
  await ensureSchema();
  const sql = getSql();
  const json = JSON.stringify(data);
  await sql`
    INSERT INTO progress (user_id, data, updated_at)
    VALUES (${auth.user.id}, ${json}::jsonb, now())
    ON CONFLICT (user_id) DO UPDATE SET data = EXCLUDED.data, updated_at = now()`;
  return NextResponse.json({ ok: true });
}

export const PUT = save;
export const POST = save;
