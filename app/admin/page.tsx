import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { AdminOverviewClient } from '@/components/admin/AdminOverviewClient';
import { AdminShell } from '@/components/admin/AdminShell';
import { getAdminSession } from '@/lib/auth';
import { getDashboardOverview } from '@/lib/repositories/cms';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Dashboard | আমার চৌগাছা',
};

export default async function AdminOverviewPage() {
  const session = await getAdminSession();
  if (session.configured && !session.authenticated) {
    redirect('/admin/login');
  }

  const overview = await getDashboardOverview();

  return (
    <AdminShell
      authConfigured={session.configured}
      userEmail={session.user?.email}
      userRole={session.role}
    >
      <AdminOverviewClient data={overview} />
    </AdminShell>
  );
}
