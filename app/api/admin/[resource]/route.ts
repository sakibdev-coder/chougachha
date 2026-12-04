import { NextResponse } from 'next/server';
import { requireAdminApi } from '@/lib/admin-guard';
import { createResourceItem, isCmsResource, listResource } from '@/lib/repositories/cms';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ resource: string }> },
) {
  const guard = await requireAdminApi({ allowUnconfiguredRead: true });
  if (!guard.ok) return guard.response;

  const { resource } = await params;
  if (!isCmsResource(resource)) {
    return NextResponse.json({ error: 'Unknown resource type.' }, { status: 404 });
  }

  const data = await listResource(resource);
  return NextResponse.json(data);
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ resource: string }> },
) {
  const { resource } = await params;
  if (!isCmsResource(resource)) {
    return NextResponse.json({ error: 'Unknown resource type.' }, { status: 404 });
  }

  const allowedRoles =
    resource === 'seo'
      ? (['super_admin', 'admin'] as const)
      : (['super_admin', 'admin', 'editor'] as const);

  const guard = await requireAdminApi({ allowedRoles: [...allowedRoles] });
  if (!guard.ok) return guard.response;

  try {
    const payload = (await request.json()) as Record<string, unknown>;
    const created = await createResourceItem(resource, payload);
    return NextResponse.json({ item: created }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to create record';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
