import { authClient } from '@/lib/auth/auth-client';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

type ApiOptions = RequestInit & {
  authenticated?: boolean;
};

export const apiRequest = async <T>(
  endpoint: string,
  options: ApiOptions = {},
): Promise<T> => {
  if (!API_URL) {
    throw new Error('NEXT_PUBLIC_API_URL is not configured.');
  }

  const { authenticated = true, ...fetchOptions } = options;

  const headers = new Headers(fetchOptions.headers);

  if (authenticated) {
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
      throw new Error('Authentication required. Please login.');
    }

    headers.set('Authorization', `Bearer ${data.token}`);
  }

  if (
    fetchOptions.body &&
    !(fetchOptions.body instanceof FormData) &&
    !headers.has('Content-Type')
  ) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...fetchOptions,
    headers,
    credentials: 'include',
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Something went wrong.');
  }

  return result as T;
};
