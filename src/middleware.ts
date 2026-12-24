import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE, verifySession } from '@/lib/session';

const PUBLIC_PAGES = ['/login', '/register'];
const PUBLIC_API_PREFIXES = ['/api/auth/login', '/api/auth/register', '/api/auth/setup-status', '/api/invitations/'];

export async function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const isApi = pathname.startsWith('/api/');
  const isPublicPage = PUBLIC_PAGES.includes(pathname);
  const isPublicApi = PUBLIC_API_PREFIXES.some((p) => pathname.startsWith(p));

  const session = await verifySession(req.cookies.get(SESSION_COOKIE)?.value);

  if (isPublicPage) {
    if (session) return NextResponse.redirect(new URL('/', req.url));
    return NextResponse.next();
  }
  if (isPublicApi) return NextResponse.next();

  if (!session) {
    if (isApi) return NextResponse.json({ error: 'Non authentifié.' }, { status: 401 });
    const loginUrl = new URL('/login', req.url);
    if (pathname !== '/') loginUrl.searchParams.set('next', pathname + search);
    return NextResponse.redirect(loginUrl);
  }

  const isAdminArea = pathname.startsWith('/admin') || pathname.startsWith('/api/admin');
  if (isAdminArea && session.role !== 'admin') {
    if (isApi) return NextResponse.json({ error: 'Accès réservé aux administrateurs.' }, { status: 403 });
    return NextResponse.redirect(new URL('/', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|robots.txt).*)'],
};
