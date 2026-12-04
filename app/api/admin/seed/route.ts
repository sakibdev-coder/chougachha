import { NextResponse } from 'next/server';
import { getAdminSession, getAuth } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { seedAllCollections } from '@/lib/repositories/cms';

export async function POST() {
  const db = await getDb();
  if (!db) {
    return NextResponse.json(
      { error: 'MongoDB is not configured. Add MONGODB_URI to .env.local first.' },
      { status: 503 },
    );
  }

  const usersCount = await db.collection('user').countDocuments().catch(() => 0);
  if (usersCount > 0) {
    const session = await getAdminSession();
    if (!session.authenticated || !['super_admin', 'admin'].includes(session.role ?? '')) {
      return NextResponse.json({ error: 'Forbidden: Super Admin required to re-seed.' }, { status: 403 });
    }
  }

  const { seeded } = await seedAllCollections();
  let adminCreated = false;

  const seedEmail = process.env.ADMIN_SEED_EMAIL?.trim();
  const seedPassword = process.env.ADMIN_SEED_PASSWORD?.trim();
  const seedName = process.env.ADMIN_SEED_NAME?.trim() || 'Super Admin';

  if (usersCount === 0 && seedEmail && seedPassword) {
    const auth = await getAuth();
    if (auth) {
      const created = await auth.api.signUpEmail({
        body: {
          email: seedEmail,
          password: seedPassword,
          name: seedName,
        },
      });
      if (created?.user?.id) {
        await db.collection('user').updateOne(
          { email: seedEmail },
          { $set: { role: 'super_admin' } },
        );
        adminCreated = true;
      }
    }
  }

  return NextResponse.json({ ok: true, seeded, adminCreated });
}
