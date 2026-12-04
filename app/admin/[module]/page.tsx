import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { AdminShell } from '@/components/admin/AdminShell';
import { ResourceManager } from '@/components/admin/ResourceManager';
import { SeoSettingsForm } from '@/components/admin/SeoSettingsForm';
import { UsersManager } from '@/components/admin/UsersManager';
import { ADMIN_MODULES } from '@/lib/admin-modules';
import { getAdminSession } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'CMS Management | আমার চৌগাছা Admin',
};

export default async function AdminModulePage({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  const session = await getAdminSession();
  if (session.configured && !session.authenticated) {
    redirect('/admin/login');
  }

  const { module } = await params;

  if (module === 'users') {
    return (
      <AdminShell
        authConfigured={session.configured}
        userEmail={session.user?.email}
        userRole={session.role}
      >
        <UsersManager />
      </AdminShell>
    );
  }

  if (module === 'seo') {
    return (
      <AdminShell
        authConfigured={session.configured}
        userEmail={session.user?.email}
        userRole={session.role}
      >
        <SeoSettingsForm />
      </AdminShell>
    );
  }

  const moduleConfig = ADMIN_MODULES[module];
  if (!moduleConfig) {
    notFound();
  }

  return (
    <AdminShell
      authConfigured={session.configured}
      userEmail={session.user?.email}
      userRole={session.role}
    >
      <ResourceManager moduleConfig={moduleConfig} />
    </AdminShell>
  );
}
