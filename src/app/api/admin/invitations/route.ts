import { randomBytes } from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { getSql } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  const auth = await requireAdmin();
  if ('error' in auth) return auth.error;
  const sql = getSql();
  const rows = await sql`
    SELECT i.id, i.code, i.label, i.role, i.max_uses, i.used_count, i.expires_at, i.revoked, i.created_at,
           u.name AS created_by_name,
           (SELECT count(*)::int FROM users x WHERE x.invitation_id = i.id) AS accounts_created
    FROM invitations i
    LEFT JOIN users u ON u.id = i.created_by
    ORDER BY i.created_at DESC`;
  return NextResponse.json({ invitations: rows });
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin();
  if ('error' in auth) return auth.error;
  const body = await req.json().catch(() => ({}));

  const maxUses = Math.floor(Number(body.maxUses));
  if (!Number.isFinite(maxUses) || maxUses < 1 || maxUses > 10000) {
    return NextResponse.json({ error: 'Nombre d’utilisations invalide (1 à 10 000).' }, { status: 400 });
  }
  const label = typeof body.label === 'string' ? body.label.trim().slice(0, 120) : '';
  const role = body.role === 'admin' ? 'admin' : 'user';
  const days = Number(body.expiresInDays);
  const expiresAt =
    Number.isFinite(days) && days > 0 ? new Date(Date.now() + days * 86_400_000).toISOString() : null;
  const code = randomBytes(12).toString('base64url');

  const sql = getSql();
  const rows = await sql`
    INSERT INTO invitations (code, label, role, max_uses, expires_at, created_by)
    VALUES (${code}, ${label || null}, ${role}, ${maxUses}, ${expiresAt}, ${auth.user.id})
    RETURNING *`;
  return NextResponse.json({ invitation: rows[0] });
}
