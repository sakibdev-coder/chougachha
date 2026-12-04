import { NextResponse } from 'next/server';
import { requireAdminApi } from '@/lib/admin-guard';
import { deleteResourceItem, isCmsResource, updateResourceItem } from '@/lib/repositories/cms';

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ resource: string; id: string }> },
) {
  const { resource, id } = await params;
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
    const updated = await updateResourceItem(resource, id, payload);
    if (!updated) {
      return NextResponse.json({ error: 'Record not found.' }, { status: 404 });
    }
    return NextResponse.json({ item: updated });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to update record';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ resource: string; id: string }> },
) {
  const { resource, id } = await params;
  if (!isCmsResource(resource)) {
    return NextResponse.json({ error: 'Unknown resource type.' }, { status: 404 });
  }

  const guard = await requireAdminApi({ allowedRoles: ['super_admin', 'admin', 'editor'] });
  if (!guard.ok) return guard.response;

  try {
    const deleted = await deleteResourceItem(resource, id);
    if (!deleted) {
      return NextResponse.json({ error: 'Record not found.' }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to delete record';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
