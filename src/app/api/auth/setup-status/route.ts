import { NextResponse } from 'next/server';
import { ensureSchema, getSql } from '@/lib/db';

export const dynamic = 'force-dynamic';

/** Indique si aucun compte n’existe encore (le premier inscrit devient administrateur). */
export async function GET() {
  try {
    await ensureSchema();
    const sql = getSql();
    const rows = await sql`SELECT count(*)::int AS n FROM users`;
    return NextResponse.json({ needsSetup: Number(rows[0]?.n ?? 0) === 0 });
  } catch (err) {
    console.error('setup-status error', err);
    return NextResponse.json({ needsSetup: false, error: 'Base de données indisponible.' }, { status: 500 });
  }
}
