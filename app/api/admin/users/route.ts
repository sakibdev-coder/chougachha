import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireAdminApi } from '@/lib/admin-guard';
import { getDb } from '@/lib/db';

const updateRoleSchema = z.object({
  email: z.string().email(),
  role: z.enum(['super_admin', 'admin', 'editor', 'moderator']),
  banned: z.boolean().optional(),
});

export async function GET() {
  const guard = await requireAdminApi({
    allowUnconfiguredRead: true,
    allowedRoles: ['super_admin', 'admin'],
  });
  if (!guard.ok) return guard.response;

  const db = await getDb();
  if (!db) {
    return NextResponse.json({
      source: 'static-fallback',
      items: [
        {
          id: 'preview-super-admin',
          name: 'Super Admin (Preview)',
          email: 'admin@amarchougachha.local',
          role: 'super_admin',
          banned: false,
          createdAt: new Date().toISOString(),
        },
      ],
    });
  }

  const users = await db
    .collection('user')
    .find({}, { projection: { _id: 0, id: 1, name: 1, email: 1, role: 1, banned: 1, createdAt: 1 } })
    .toArray();

  return NextResponse.json({ source: 'mongodb', items: users });
}

export async function PATCH(request: Request) {
  const guard = await requireAdminApi({ allowedRoles: ['super_admin', 'admin'] });
  if (!guard.ok) return guard.response;

  const db = await getDb();
  if (!db) {
    return NextResponse.json({ error: 'MongoDB is not configured.' }, { status: 503 });
  }

  try {
    const body = await request.json();
    const parsed = updateRoleSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid user role payload.' }, { status: 400 });
    }

    const updateFields: Record<string, unknown> = { role: parsed.data.role };
    if (typeof parsed.data.banned === 'boolean') {
      updateFields.banned = parsed.data.banned;
    }

    const res = await db.collection('user').findOneAndUpdate(
      { email: parsed.data.email },
      { $set: updateFields },
      { returnDocument: 'after', projection: { _id: 0, id: 1, name: 1, email: 1, role: 1, banned: 1 } },
    );

    if (!res) {
      return NextResponse.json({ error: 'Admin user not found.' }, { status: 404 });
    }

    return NextResponse.json({ item: res });
  } catch {
    return NextResponse.json({ error: 'Failed to update admin user.' }, { status: 400 });
  }
}
