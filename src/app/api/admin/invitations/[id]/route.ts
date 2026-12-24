import { NextRequest, NextResponse } from 'next/server';
import { getSql } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';

type Params = { params: Promise<{ id: string }> };

export async function PATCH(req: NextRequest, { params }: Params) {
  const auth = await requireAdmin();
  if ('error' in auth) return auth.error;
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const sql = getSql();

  if (body.revoked !== undefined) {
    await sql`UPDATE invitations SET revoked = ${Boolean(body.revoked)} WHERE id = ${id}`;
  }
  if (body.maxUses !== undefined) {
    const maxUses = Math.floor(Number(body.maxUses));
    if (!Number.isFinite(maxUses) || maxUses < 1 || maxUses > 10000) {
      return NextResponse.json({ error: 'Nombre d’utilisations invalide.' }, { status: 400 });
    }
    await sql`UPDATE invitations SET max_uses = ${maxUses} WHERE id = ${id}`;
  }
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  const auth = await requireAdmin();
  if ('error' in auth) return auth.error;
  const { id } = await params;
  const sql = getSql();
  await sql`UPDATE users SET invitation_id = NULL WHERE invitation_id = ${id}`;
  await sql`DELETE FROM invitations WHERE id = ${id}`;
  return NextResponse.json({ ok: true });
}
