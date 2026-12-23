import { NextRequest, NextResponse } from 'next/server';

const BACKEND_API_URL = process.env.BACKEND_API_URL;

async function handler(request: NextRequest) {
  if (!BACKEND_API_URL) {
    return NextResponse.json(
      { message: 'Backend API URL is not configured' },
      { status: 500 },
    );
  }

  const pathname = request.nextUrl.pathname.replace(/^\/api\/auth/, '');
  const search = request.nextUrl.search;

  const backendUrl = `${BACKEND_API_URL}/api/auth${pathname}${search}`;

  const headers = new Headers(request.headers);

  headers.delete('host');
  headers.delete('connection');

  const response = await fetch(backendUrl, {
    method: request.method,
    headers,
    body:
      request.method === 'GET' || request.method === 'HEAD'
        ? undefined
        : await request.arrayBuffer(),
    redirect: 'manual',
  });

  return new NextResponse(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
}

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
