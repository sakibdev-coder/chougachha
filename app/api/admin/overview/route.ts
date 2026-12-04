import { NextResponse } from 'next/server';
import { requireAdminApi } from '@/lib/admin-guard';
import { getDashboardOverview } from '@/lib/repositories/cms';

export async function GET() {
  const guard = await requireAdminApi({ allowUnconfiguredRead: true });
  if (!guard.ok) return guard.response;

  const overview = await getDashboardOverview();
  return NextResponse.json(overview);
}
