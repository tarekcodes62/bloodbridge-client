import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const AUTH_URL = process.env.NEXT_PUBLIC_BETTER_AUTH_URL;

export async function proxy(request: NextRequest) {
  const sessionResponse = await fetch(`${AUTH_URL}/api/auth/get-session`, {
    headers: {
      cookie: request.headers.get('cookie') ?? '',
    },
    cache: 'no-store',
  });

  const session = sessionResponse.ok ? await sessionResponse.json() : null;

  const { pathname } = request.nextUrl;

  if (!session?.user) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/funding/:path*'],
};
