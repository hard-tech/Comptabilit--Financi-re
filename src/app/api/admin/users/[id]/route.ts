import { NextRequest, NextResponse } from 'next/server';
import { getSql } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { hashPassword, validatePassword } from '@/lib/password';

type Params = { params: Promise<{ id: string }> };

async function countOtherActiveAdmins(excludeId: string): Promise<number> {
  const sql = getSql();
  const rows = await sql`
    SELECT count(*)::int AS n FROM users
    WHERE role = 'admin' AND is_active = true AND id <> ${excludeId}`;
  return Number(rows[0]?.n ?? 0);
}

export async function PATCH(req: NextRequest, { params }: Params) {
  const auth = await requireAdmin();
  if ('error' in auth) return auth.error;
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const sql = getSql();

  const target = await sql`SELECT id, role FROM users WHERE id = ${id} LIMIT 1`;
  if (target.length === 0) return NextResponse.json({ error: 'Utilisateur introuvable.' }, { status: 404 });

  const isSelf = id === auth.user.id;

  if (body.role !== undefined) {
    const role = body.role === 'admin' ? 'admin' : 'user';
    if (role === 'user' && target[0].role === 'admin' && (await countOtherActiveAdmins(id)) === 0) {
      return NextResponse.json({ error: 'Impossible : il doit rester au moins un administrateur actif.' }, { status: 400 });
    }
    await sql`UPDATE users SET role = ${role} WHERE id = ${id}`;
  }

  if (body.isActive !== undefined) {
    const active = Boolean(body.isActive);
    if (!active && isSelf) {
      return NextResponse.json({ error: 'Vous ne pouvez pas désactiver votre propre compte.' }, { status: 400 });
    }
    if (!active && target[0].role === 'admin' && (await countOtherActiveAdmins(id)) === 0) {
      return NextResponse.json({ error: 'Impossible : il doit rester au moins un administrateur actif.' }, { status: 400 });
    }
    await sql`UPDATE users SET is_active = ${active} WHERE id = ${id}`;
  }

  if (typeof body.name === 'string' && body.name.trim()) {
    await sql`UPDATE users SET name = ${body.name.trim().slice(0, 80)} WHERE id = ${id}`;
  }

  if (body.password !== undefined) {
    const err = validatePassword(body.password);
    if (err) return NextResponse.json({ error: err }, { status: 400 });
    const hash = await hashPassword(body.password);
    await sql`UPDATE users SET password_hash = ${hash} WHERE id = ${id}`;
  }

  if (body.resetProgress === true) {
    await sql`
      INSERT INTO progress (user_id, data, updated_at) VALUES (${id}, '{}'::jsonb, now())
      ON CONFLICT (user_id) DO UPDATE SET data = '{}'::jsonb, updated_at = now()`;
  }

  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  const auth = await requireAdmin();
  if ('error' in auth) return auth.error;
  const { id } = await params;
  if (id === auth.user.id) {
    return NextResponse.json({ error: 'Vous ne pouvez pas supprimer votre propre compte.' }, { status: 400 });
  }
  const sql = getSql();
  const target = await sql`SELECT role FROM users WHERE id = ${id} LIMIT 1`;
  if (target.length === 0) return NextResponse.json({ error: 'Utilisateur introuvable.' }, { status: 404 });
  if (target[0].role === 'admin' && (await countOtherActiveAdmins(id)) === 0) {
    return NextResponse.json({ error: 'Impossible : il doit rester au moins un administrateur actif.' }, { status: 400 });
  }
  await sql`DELETE FROM users WHERE id = ${id}`;
  return NextResponse.json({ ok: true });
}
