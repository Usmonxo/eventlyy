import { NextRequest, NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const sessionToken = req.cookies.get('sb-access-token')?.value;
  const userRole = req.cookies.get('evently-role')?.value;

  const protectedPrefixes = ['/dashboard', '/admin', '/events'];
  const isProtected = protectedPrefixes.some((prefix) => pathname.startsWith(prefix));

  if (isProtected && !sessionToken && process.env.NEXT_PUBLIC_ENFORCE_AUTH === 'true') {
    const loginUrl = new URL('/login', req.url);
    loginUrl.searchParams.set('next', pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (pathname.startsWith('/admin') && userRole && userRole !== 'platform_admin') {
    return NextResponse.redirect(new URL('/', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/admin/:path*', '/events/:path*']
};
