import { toNextJsHandler } from 'better-auth/next-js';
import { NextResponse } from 'next/server';
import { getAuth } from '@/lib/auth';

async function handle(request: Request, method: 'GET' | 'POST') {
  const auth = await getAuth();
  if (!auth) {
    return NextResponse.json(
      { error: 'Authentication backend is not configured. Set MONGODB_URI and BETTER_AUTH_SECRET.' },
      { status: 503 },
    );
  }
  const handler = toNextJsHandler(auth);
  return handler[method](request);
}

export async function GET(request: Request) {
  return handle(request, 'GET');
}

export async function POST(request: Request) {
  return handle(request, 'POST');
}
