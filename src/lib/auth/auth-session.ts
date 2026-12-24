import 'server-only';

import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

export interface AuthenticatedUser {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'donor' | 'volunteer';
  status: 'active' | 'blocked';
}

interface AuthSessionResponse {
  user?: AuthenticatedUser;
  session?: {
    id: string;
  };
}

export async function getCurrentUser(): Promise<AuthenticatedUser | null> {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;

  if (!appUrl) {
    throw new Error('NEXT_PUBLIC_APP_URL is not configured.');
  }

  const requestHeaders = await headers();
  const cookie = requestHeaders.get('cookie');

  if (!cookie) return null;

  try {
    const response = await fetch(`${appUrl}/api/auth/get-session`, {
      method: 'GET',
      headers: {
        cookie,
      },
      cache: 'no-store',
    });

    if (!response.ok) return null;

    const data = (await response.json()) as AuthSessionResponse;

    if (!data.user || !data.session) return null;

    return data.user;
  } catch {
    return null;
  }
}

export async function requireDashboardUser() {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/login');
  }

  if (user.status !== 'active') {
    redirect('/login?error=account-blocked');
  }

  if (!['admin', 'donor', 'volunteer'].includes(user.role)) {
    redirect('/');
  }

  return user;
}
