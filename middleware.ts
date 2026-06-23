import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const ADMIN_ROUTES = ['/admin'];
const USER_FACING_ROUTES = ['/', '/products', '/product', '/ai-assistant', '/cart'];
const PROTECTED_ROUTES = ['/admin', '/ai-assistant', '/cart', '/profile'];
const AUTH_ROUTES = ['/login', '/signup'];

function matches(pathname: string, routes: string[]) {
  return routes.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isSignedIn = request.cookies.get('auth-session')?.value === '1';
  const role = request.cookies.get('user-role')?.value;
  const isAdmin = role === 'admin';

  if (isSignedIn && matches(pathname, AUTH_ROUTES)) {
    return NextResponse.redirect(new URL(isAdmin ? '/admin' : '/', request.url));
  }

  if (!isSignedIn && matches(pathname, PROTECTED_ROUTES)) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (isSignedIn) {
    if (isAdmin && matches(pathname, USER_FACING_ROUTES)) {
      return NextResponse.redirect(new URL('/admin', request.url));
    }
    if (!isAdmin && matches(pathname, ADMIN_ROUTES)) {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/',
    '/products/:path*',
    '/product/:path*',
    '/admin/:path*',
    '/ai-assistant/:path*',
    '/cart/:path*',
    '/profile/:path*',
    '/login',
    '/signup',
  ],
};
