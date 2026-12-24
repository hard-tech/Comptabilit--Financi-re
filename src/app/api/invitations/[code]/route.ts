import { NextResponse } from 'next/server';
import { ensureSchema, getSql } from '@/lib/db';

export async function GET(_req: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  try {
    await ensureSchema();
    const sql = getSql();
    const rows = await sql`
      SELECT label, role, max_uses, used_count, expires_at, revoked
      FROM invitations WHERE code = ${code} LIMIT 1`;
    const inv = rows[0];
    if (!inv) return NextResponse.json({ valid: false, reason: 'Lien d’invitation introuvable.' }, { status: 404 });
    if (inv.revoked) return NextResponse.json({ valid: false, reason: 'Ce lien d’invitation a été révoqué.' });
    if (inv.expires_at && new Date(inv.expires_at as string) <= new Date()) {
      return NextResponse.json({ valid: false, reason: 'Ce lien d’invitation a expiré.' });
    }
    const remaining = Number(inv.max_uses) - Number(inv.used_count);
    if (remaining <= 0) return NextResponse.json({ valid: false, reason: 'Ce lien a atteint son nombre maximal d’utilisations.' });
    return NextResponse.json({
      valid: true,
      label: inv.label,
      role: inv.role,
      remaining,
      expiresAt: inv.expires_at,
    });
  } catch (err) {
    console.error('invitation check error', err);
    return NextResponse.json({ valid: false, reason: 'Erreur serveur.' }, { status: 500 });
  }
}
