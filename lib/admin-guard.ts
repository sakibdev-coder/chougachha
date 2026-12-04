import { NextResponse } from 'next/server';
import { getAdminSession, type AdminRole } from './auth';

export async function requireAdminApi(
  options: { allowUnconfiguredRead?: boolean; allowedRoles?: AdminRole[] } = {},
) {
  const session = await getAdminSession();

  if (!session.configured) {
    if (options.allowUnconfiguredRead) {
      return { ok: true as const, session, previewMode: true };
    }
    return {
      ok: false as const,
      response: NextResponse.json(
        {
          error: 'MongoDB & Better Auth are not configured yet. Copy .env.example to .env.local and set MONGODB_URI & BETTER_AUTH_SECRET.',
        },
        { status: 503 },
      ),
    };
  }

  if (!session.authenticated || !session.user || !session.role) {
    return {
      ok: false as const,
      response: NextResponse.json({ error: 'Unauthorized: Admin login required.' }, { status: 401 }),
    };
  }

  if (options.allowedRoles && !options.allowedRoles.includes(session.role)) {
    return {
      ok: false as const,
      response: NextResponse.json({ error: 'Forbidden: Insufficient RBAC permissions.' }, { status: 403 }),
    };
  }

  return { ok: true as const, session, previewMode: false };
}
