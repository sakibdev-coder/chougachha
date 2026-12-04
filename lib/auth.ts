import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { nextCookies } from 'better-auth/next-js';
import { admin } from 'better-auth/plugins';
import { headers } from 'next/headers';
import { getMongoBundle } from './db';
import { getBackendConfigStatus } from './env';

export type AdminRole = 'super_admin' | 'admin' | 'editor' | 'moderator';

const ADMIN_ROLES = new Set<string>(['super_admin', 'admin', 'editor', 'moderator']);

type BetterAuthInstance = ReturnType<typeof createBetterAuth>;

function createBetterAuth(bundle: NonNullable<Awaited<ReturnType<typeof getMongoBundle>>>) {
  return betterAuth({
    database: mongodbAdapter(bundle.db, {
      client: bundle.client,
      transaction: false,
    }),
    secret: process.env.BETTER_AUTH_SECRET,
    baseURL: process.env.BETTER_AUTH_URL || process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    emailAndPassword: {
      enabled: true,
    },
    plugins: [
      admin({
        defaultRole: 'editor',
        adminRoles: ['super_admin', 'admin'],
      }),
      nextCookies(),
    ],
  });
}

let cachedAuth: BetterAuthInstance | null = null;

export async function getAuth(): Promise<BetterAuthInstance | null> {
  const status = getBackendConfigStatus();
  if (!status.authConfigured) return null;

  if (!cachedAuth) {
    const bundle = await getMongoBundle();
    if (!bundle) return null;
    cachedAuth = createBetterAuth(bundle);
  }
  return cachedAuth;
}

export async function getAdminSession() {
  const status = getBackendConfigStatus();
  if (!status.authConfigured) {
    return {
      configured: false,
      authenticated: false,
      user: null,
      role: null as AdminRole | null,
    };
  }

  const auth = await getAuth();
  if (!auth) {
    return {
      configured: false,
      authenticated: false,
      user: null,
      role: null as AdminRole | null,
    };
  }

  const reqHeaders = await headers();
  const session = await auth.api.getSession({ headers: reqHeaders });
  const role = (session?.user as { role?: string } | undefined)?.role ?? null;
  const isAdminRole = Boolean(role && ADMIN_ROLES.has(role));

  return {
    configured: true,
    authenticated: Boolean(session?.user && isAdminRole),
    user: session?.user ?? null,
    role: (isAdminRole ? role : null) as AdminRole | null,
  };
}
