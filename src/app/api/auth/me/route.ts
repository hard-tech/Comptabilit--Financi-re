import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';

export async function GET() {
  const auth = await requireUser();
  if ('error' in auth) return auth.error;
  return NextResponse.json({ user: auth.user });
}
