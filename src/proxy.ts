import { NextRequest, NextResponse } from 'next/server';

const BACKEND_API_URL = process.env.BACKEND_API_URL;

type UserRole = 'admin' | 'donor' | 'volunteer';

interface SessionResponse {
  user?: {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    status: 'active' | 'blocked';
  };
  session?: {
    id: string;
  };
}

const rolePermissions: Record<string, UserRole[]> = {
  '/dashboard': ['admin', 'donor', 'volunteer'],
  '/dashboard/profile': ['admin', 'donor', 'volunteer'],
  '/dashboard/my-donation-requests': ['donor'],
  '/dashboard/create-donation-request': ['donor'],
  '/dashboard/all-users': ['admin'],
  '/dashboard/all-blood-donation-request': ['admin', 'volunteer'],
  '/funding': ['admin', 'donor', 'volunteer'],
};

const authRoutes = ['/login', '/register'];

function getRequiredRoles(pathname: string): UserRole[] | null {
  if (pathname.startsWith('/dashboard/')) {
    const matchedRoute = Object.keys(rolePermissions)
      .filter(route => route !== '/dashboard')
      .sort((a, b) => b.length - a.length)
      .find(route => pathname === route || pathname.startsWith(`${route}/`));

    return matchedRoute
      ? rolePermissions[matchedRoute]
      : rolePermissions['/dashboard'];
  }

  if (pathname === '/dashboard') {
    return rolePermissions['/dashboard'];
  }

  if (pathname === '/funding' || pathname.startsWith('/funding/')) {
    return rolePermissions['/funding'];
  }

  // Donation request details are private.
  // The listing page remains public.
  if (
    pathname.startsWith('/donation-requests/') &&
    pathname !== '/donation-requests'
  ) {
    return ['admin', 'donor', 'volunteer'];
  }

  return null;
}

function getDashboardPath() {
  return '/dashboard';
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const requiredRoles = getRequiredRoles(pathname);
  const isAuthRoute = authRoutes.includes(pathname);

  // Public routes do not require authentication.
  if (!requiredRoles && !isAuthRoute) {
    return NextResponse.next();
  }

  const cookie = request.headers.get('cookie');

  // No session cookie.
  if (!cookie) {
    return requiredRoles
      ? NextResponse.redirect(new URL('/login', request.url))
      : NextResponse.next();
  }

  if (!BACKEND_API_URL) {
    console.error('BACKEND_API_URL is not configured.');

    return requiredRoles
      ? NextResponse.redirect(
          new URL('/login?error=auth-unavailable', request.url),
        )
      : NextResponse.next();
  }

  try {
    const response = await fetch(`${BACKEND_API_URL}/api/auth/get-session`, {
      method: 'GET',
      headers: {
        cookie,
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      return requiredRoles
        ? NextResponse.redirect(new URL('/login', request.url))
        : NextResponse.next();
    }

    const data = (await response.json()) as SessionResponse;
    const user = data.user;

    if (!user || !data.session) {
      return requiredRoles
        ? NextResponse.redirect(new URL('/login', request.url))
        : NextResponse.next();
    }

    // Blocked users cannot access protected or auth routes.
    if (user.status !== 'active') {
      return NextResponse.redirect(new URL('/account-blocked', request.url));
    }

    // Active authenticated users visiting login/register.
    if (isAuthRoute) {
      return NextResponse.redirect(new URL(getDashboardPath(), request.url));
    }

    // Role-based route protection.
    if (requiredRoles && !requiredRoles.includes(user.role)) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    return NextResponse.next();
  } catch (error) {
    console.error('Route protection error:', error);

    return requiredRoles
      ? NextResponse.redirect(
          new URL('/login?error=auth-unavailable', request.url),
        )
      : NextResponse.next();
  }
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/funding/:path*',
    '/donation-requests/:path*',
    '/login',
    '/register',
  ],
};
