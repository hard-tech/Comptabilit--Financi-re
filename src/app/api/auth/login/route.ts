import { NextRequest, NextResponse } from 'next/server';
import { ensureSchema, getSql, type DbUser } from '@/lib/db';
import { normalizeEmail, verifyPassword } from '@/lib/password';
import { attachSession, toPublicUser } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const email = normalizeEmail(body.email);
    const password = typeof body.password === 'string' ? body.password : '';
    if (!email || !password) {
      return NextResponse.json({ error: 'E-mail et mot de passe requis.' }, { status: 400 });
    }

    await ensureSchema();
    const sql = getSql();
    const rows = (await sql`SELECT * FROM users WHERE email = ${email} LIMIT 1`) as DbUser[];
    const user = rows[0];
    const ok = user ? await verifyPassword(password, user.password_hash) : false;
    if (!user || !ok) {
      return NextResponse.json({ error: 'Identifiants incorrects.' }, { status: 401 });
    }
    if (!user.is_active) {
      return NextResponse.json({ error: 'Ce compte a été désactivé par un administrateur.' }, { status: 403 });
    }

    await sql`UPDATE users SET last_login_at = now() WHERE id = ${user.id}`;
    const res = NextResponse.json({ user: toPublicUser(user) });
    return attachSession(res, req, toPublicUser(user));
  } catch (err) {
    console.error('login error', err);
    return NextResponse.json({ error: 'Erreur serveur lors de la connexion.' }, { status: 500 });
  }
}
