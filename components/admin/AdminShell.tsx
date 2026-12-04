'use client';

import {
  BarChart3,
  Building2,
  Camera,
  Compass,
  ExternalLink,
  Flag,
  GraduationCap,
  Hospital,
  ImagePlus,
  LayoutDashboard,
  LogOut,
  Mail,
  Newspaper,
  PhoneCall,
  Search,
  Settings,
  ShieldCheck,
  Trees,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { authClient } from '@/lib/auth-client';

const navGroups = [
  {
    heading: 'ওভারভিউ',
    items: [{ href: '/admin', label: 'Dashboard Analytics', icon: BarChart3 }],
  },
  {
    heading: 'কনটেন্ট ও ডিরেক্টরি',
    items: [
      { href: '/admin/unions', label: 'Manage Unions', icon: Building2 },
      { href: '/admin/villages', label: 'Manage Villages', icon: Trees },
      { href: '/admin/education', label: 'Schools & Colleges', icon: GraduationCap },
      { href: '/admin/hospitals', label: 'Manage Hospitals', icon: Hospital },
      { href: '/admin/places', label: 'Manage Attractions', icon: Compass },
      { href: '/admin/liberation', label: '1971 Liberation War', icon: Flag },
      { href: '/admin/news', label: 'News & Events', icon: Newspaper },
      { href: '/admin/gallery', label: 'Photo & Video Gallery', icon: Camera },
      { href: '/admin/emergency', label: 'Emergency Contacts', icon: PhoneCall },
      { href: '/admin/banners', label: 'Homepage Banners', icon: ImagePlus },
      { href: '/admin/contacts', label: 'Citizen Messages', icon: Mail },
    ],
  },
  {
    heading: 'সিস্টেম ও RBAC',
    items: [
      { href: '/admin/users', label: 'Manage Admin Users', icon: Users },
      { href: '/admin/seo', label: 'SEO Settings', icon: Settings },
    ],
  },
];

export function AdminShell({
  children,
  userEmail,
  userRole,
  authConfigured,
}: {
  children: ReactNode;
  userEmail?: string | null;
  userRole?: string | null;
  authConfigured: boolean;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      await authClient.signOut();
    } finally {
      router.push('/admin/login');
      router.refresh();
    }
  };

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="flex items-center justify-between gap-2 px-2 pb-3 border-b border-white/10">
          <Link href="/admin" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#006a4e] text-white">
              <LayoutDashboard size={18} />
            </span>
            <div>
              <strong className="block text-sm font-extrabold text-white">Amar Chougachha</strong>
              <small className="block text-[11px] text-emerald-300">Admin CMS Panel</small>
            </div>
          </Link>
        </div>

        <nav className="flex-1 space-y-5 overflow-y-auto pr-1" aria-label="Admin navigation">
          {navGroups.map((group) => (
            <div key={group.heading}>
              <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-emerald-300/75">
                {group.heading}
              </p>
              <div className="admin-nav-list">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`admin-nav-item ${active ? 'active' : ''}`}
                    >
                      <Icon size={16} />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="pt-3 border-t border-white/10 space-y-2">
          <Link
            href="/"
            className="admin-nav-item text-xs bg-white/5 hover:bg-white/10"
          >
            <ExternalLink size={15} />
            <span>পাবলিক ওয়েবসাইট দেখুন</span>
          </Link>
          {authConfigured && userEmail && (
            <button
              type="button"
              onClick={handleSignOut}
              className="admin-nav-item w-full text-left text-xs text-rose-200 hover:bg-rose-500/20"
            >
              <LogOut size={15} />
              <span>লগআউট ({userEmail})</span>
            </button>
          )}
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div className="flex items-center gap-3 text-sm font-bold">
            <Search size={16} className="text-[var(--civic-green)]" />
            <span>চৌগাছা অ্যাডমিন ড্যাশবোর্ড</span>
          </div>

          <div className="flex items-center gap-3">
            {authConfigured ? (
              <span className="civic-kicker">
                <ShieldCheck size={13} />
                {userRole ?? 'admin'} · {userEmail ?? 'Authenticated'}
              </span>
            ) : (
              <span className="civic-kicker civic-kicker-crimson">
                <ShieldCheck size={13} />
                Preview Mode (.env.local সেট করলে Live DB চালু হবে)
              </span>
            )}
          </div>
        </header>

        <main className="admin-content">{children}</main>
      </div>
    </div>
  );
}
