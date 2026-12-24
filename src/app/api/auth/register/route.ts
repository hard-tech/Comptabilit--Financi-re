import { NextRequest, NextResponse } from 'next/server';
import { ensureSchema, getSql, type DbUser } from '@/lib/db';
import { hashPassword, normalizeEmail, validatePassword } from '@/lib/password';
import { attachSession, toPublicUser } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const name = typeof body.name === 'string' ? body.name.trim().slice(0, 80) : '';
    const email = normalizeEmail(body.email);
    const pwError = validatePassword(body.password);
    const inviteCode = typeof body.inviteCode === 'string' ? body.inviteCode.trim() : '';

    if (!name) return NextResponse.json({ error: 'Le nom est obligatoire.' }, { status: 400 });
    if (!email) return NextResponse.json({ error: 'Adresse e-mail invalide.' }, { status: 400 });
    if (pwError) return NextResponse.json({ error: pwError }, { status: 400 });

    await ensureSchema();
    const sql = getSql();

    const existing = await sql`SELECT id FROM users WHERE email = ${email} LIMIT 1`;
    if (existing.length > 0) {
      return NextResponse.json({ error: 'Un compte existe déjà avec cette adresse e-mail.' }, { status: 409 });
    }

    const countRows = await sql`SELECT count(*)::int AS n FROM users`;
    const isFirstUser = Number(countRows[0]?.n ?? 0) === 0;

    let role: 'admin' | 'user' = 'user';
    let invitationId: string | null = null;

    if (isFirstUser) {
      role = 'admin';
    } else {
      if (!inviteCode) {
        return NextResponse.json({ error: 'Inscription possible uniquement via un lien d’invitation.' }, { status: 403 });
      }
      // Consommation atomique d’une utilisation de l’invitation
      const consumed = await sql`
        UPDATE invitations
        SET used_count = used_count + 1
        WHERE code = ${inviteCode}
          AND revoked = false
          AND used_count < max_uses
          AND (expires_at IS NULL OR expires_at > now())
        RETURNING id, role`;
      if (consumed.length === 0) {
        return NextResponse.json({ error: 'Lien d’invitation invalide, expiré ou déjà entièrement utilisé.' }, { status: 403 });
      }
      invitationId = consumed[0].id as string;
      role = consumed[0].role === 'admin' ? 'admin' : 'user';
    }

    const passwordHash = await hashPassword(body.password as string);
    let created: DbUser[];
    try {
      created = (await sql`
        INSERT INTO users (email, name, password_hash, role, invitation_id, last_login_at)
        VALUES (${email}, ${name}, ${passwordHash}, ${role}, ${invitationId}, now())
        RETURNING *`) as DbUser[];
    } catch (err) {
      if (invitationId) {
        await sql`UPDATE invitations SET used_count = GREATEST(used_count - 1, 0) WHERE id = ${invitationId}`;
      }
      throw err;
    }

    const user = toPublicUser(created[0]);
    await sql`INSERT INTO progress (user_id, data) VALUES (${user.id}, '{}'::jsonb) ON CONFLICT (user_id) DO NOTHING`;

    const res = NextResponse.json({ user });
    return attachSession(res, req, user);
  } catch (err) {
    console.error('register error', err);
    return NextResponse.json({ error: 'Erreur serveur lors de l’inscription.' }, { status: 500 });
  }
}
