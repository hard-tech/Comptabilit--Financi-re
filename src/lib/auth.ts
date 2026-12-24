import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import { ensureSchema, getSql, type DbUser } from './db';
import { SESSION_COOKIE, SESSION_MAX_AGE, signSession, verifySession } from './session';

export type PublicUser = Pick<DbUser, 'id' | 'email' | 'name' | 'role' | 'is_active' | 'created_at' | 'last_login_at'>;

export function toPublicUser(u: DbUser): PublicUser {
  return {
    id: u.id,
    email: u.email,
    name: u.name,
    role: u.role,
    is_active: u.is_active,
    created_at: u.created_at,
    last_login_at: u.last_login_at,
  };
}

/** Utilisateur connecté (vérifie le JWT puis l’état réel en base : compte actif, rôle à jour). */
export async function getCurrentUser(): Promise<PublicUser | null> {
  const store = await cookies();
  const session = await verifySession(store.get(SESSION_COOKIE)?.value);
  if (!session) return null;
  await ensureSchema();
  const sql = getSql();
  const rows = (await sql`SELECT * FROM users WHERE id = ${session.sub} LIMIT 1`) as DbUser[];
  const user = rows[0];
  if (!user || !user.is_active) return null;
  return toPublicUser(user);
}

export async function requireUser(): Promise<{ user: PublicUser } | { error: NextResponse }> {
  const user = await getCurrentUser();
  if (!user) return { error: NextResponse.json({ error: 'Non authentifié.' }, { status: 401 }) };
  return { user };
}

export async function requireAdmin(): Promise<{ user: PublicUser } | { error: NextResponse }> {
  const user = await getCurrentUser();
  if (!user) return { error: NextResponse.json({ error: 'Non authentifié.' }, { status: 401 }) };
  if (user.role !== 'admin') return { error: NextResponse.json({ error: 'Accès réservé aux administrateurs.' }, { status: 403 }) };
  return { user };
}

function isHttps(req: NextRequest): boolean {
  return req.headers.get('x-forwarded-proto') === 'https' || req.nextUrl.protocol === 'https:';
}

export async function attachSession(res: NextResponse, req: NextRequest, user: PublicUser): Promise<NextResponse> {
  const token = await signSession({ sub: user.id, email: user.email, name: user.name, role: user.role });
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isHttps(req),
    path: '/',
    maxAge: SESSION_MAX_AGE,
  });
  return res;
}

export function clearSession(res: NextResponse): NextResponse {
  res.cookies.set(SESSION_COOKIE, '', { httpOnly: true, path: '/', maxAge: 0 });
  return res;
}
