import { NextRequest, NextResponse } from 'next/server';

const AUTH_URL = process.env.NEXT_PUBLIC_BETTER_AUTH_URL;

type UserRole = 'admin' | 'donor' | 'volunteer';

type SessionResponse = {
  user?: {
    id: string;
    role?: UserRole;
    status?: 'active' | 'blocked';
  };
  session?: {
    id: string;
  };
} | null;

const getSession = async (cookie: string): Promise<SessionResponse> => {
  if (!AUTH_URL) {
    throw new Error('Better Auth URL is not configured.');
  }

  const sessionUrl = new URL('/api/auth/get-session', AUTH_URL);

  const response = await fetch(sessionUrl, {
    method: 'GET',
    headers: {
      cookie,
    },
    cache: 'no-store',
  });

  if (!response.ok) return null;

  return (await response.json()) as SessionResponse;
};

const isRoleAllowed = (pathname: string, role: UserRole) => {
  // Admin only
  if (pathname.startsWith('/dashboard/all-users')) {
    return role === 'admin';
  }

  // Admin and Volunteer
  if (pathname.startsWith('/dashboard/all-blood-donation-request')) {
    return role === 'admin' || role === 'volunteer';
  }

  // Donor only
  if (
    pathname.startsWith('/dashboard/create-donation-request') ||
    pathname.startsWith('/dashboard/my-donation-requests')
  ) {
    return role === 'donor';
  }

  // Donor and Admin
  if (pathname.startsWith('/dashboard/edit-donation-request')) {
    return role === 'donor' || role === 'admin';
  }

  // Shared dashboard and profile
  return true;
};

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isAuthPage = pathname === '/login' || pathname === '/register';

  const isPrivateRoute =
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/funding') ||
    pathname.startsWith('/donation-requests/');

  if (!isAuthPage && !isPrivateRoute) {
    return NextResponse.next();
  }

  const cookie = request.headers.get('cookie');

  // Separate Vercel domains may prevent the backend
  // session cookie from reaching the frontend proxy.
  // Let DashboardShell and protected APIs verify access.
  if (!cookie) {
    return NextResponse.next();
  }

  let session: SessionResponse;

  try {
    session = await getSession(cookie);
  } catch (error) {
    console.error('Session verification failed:', error);

    // Do not block a valid login because of a proxy
    // session verification/network failure.
    return NextResponse.next();
  }

  const user = session?.user;

  // Only redirect when a supplied cookie was checked
  // and no valid session was returned.
  if (!user) {
    if (isPrivateRoute) {
      return NextResponse.redirect(new URL('/login', request.url));
    }

    return NextResponse.next();
  }

  // Redirect authenticated users away from auth pages.
  if (isAuthPage) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Role-based dashboard access.
  if (pathname.startsWith('/dashboard')) {
    const role = user.role;

    if (!role || !isRoleAllowed(pathname, role)) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  return NextResponse.next();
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
