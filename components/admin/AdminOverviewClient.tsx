'use client';

import {
  ArrowRight,
  Building2,
  Camera,
  CheckCircle2,
  Compass,
  Database,
  Flag,
  GraduationCap,
  Hospital,
  ImagePlus,
  Newspaper,
  PhoneCall,
  RefreshCw,
  Settings,
  Trees,
  Users,
  XCircle,
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

type OverviewProps = {
  data: {
    config: {
      mongoConfigured: boolean;
      authConfigured: boolean;
      cloudinaryConfigured: boolean;
      databaseName: string;
    };
    dataSource: 'mongodb' | 'static-fallback';
    counts: Record<string, number>;
    adminUsersCount: number;
  };
};

export function AdminOverviewClient({ data }: OverviewProps) {
  const [seeding, setSeeding] = useState(false);
  const [seedMessage, setSeedMessage] = useState<string | null>(null);

  const handleSeed = async () => {
    setSeeding(true);
    setSeedMessage(null);
    try {
      const res = await fetch('/api/admin/seed', { method: 'POST' });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Seed failed');
      setSeedMessage('MongoDB কালেকশনগুলো সফলভাবে Seed হয়েছে!');
    } catch (err) {
      setSeedMessage(err instanceof Error ? err.message : 'Seed ব্যর্থ হয়েছে');
    } finally {
      setSeeding(false);
    }
  };

  const modules = [
    { href: '/admin/unions', label: 'Unions', labelBn: 'ইউনিয়ন', count: data.counts.unions ?? 11, icon: Building2 },
    { href: '/admin/villages', label: 'Villages', labelBn: 'গ্রাম', count: data.counts.villages ?? 154, icon: Trees },
    { href: '/admin/education', label: 'Schools & Colleges', labelBn: 'শিক্ষা প্রতিষ্ঠান', count: data.counts.education ?? 14, icon: GraduationCap },
    { href: '/admin/hospitals', label: 'Hospitals', labelBn: 'স্বাস্থ্যকেন্দ্র', count: data.counts.hospitals ?? 13, icon: Hospital },
    { href: '/admin/places', label: 'Attractions', labelBn: 'দর্শনীয় স্থান', count: data.counts.places ?? 4, icon: Compass },
    { href: '/admin/news', label: 'News & Events', labelBn: 'সংবাদ ও ইভেন্ট', count: data.counts.news ?? 4, icon: Newspaper },
    { href: '/admin/gallery', label: 'Gallery', labelBn: 'ছবি ও ভিডিও', count: data.counts.gallery ?? 6, icon: Camera },
    { href: '/admin/emergency', label: 'Emergency', labelBn: 'জরুরি নম্বর', count: data.counts.emergency ?? 13, icon: PhoneCall },
    { href: '/admin/banners', label: 'Banners', labelBn: 'হোমপেজ ব্যানার', count: data.counts.banners ?? 3, icon: ImagePlus },
    { href: '/admin/liberation', label: 'Liberation 1971', labelBn: 'মুক্তিযুদ্ধ', count: data.counts.liberation ?? 3, icon: Flag },
    { href: '/admin/users', label: 'Admin Users', labelBn: 'অ্যাডমিন RBAC', count: data.adminUsersCount || 1, icon: Users },
    { href: '/admin/seo', label: 'SEO Settings', labelBn: 'SEO সেটিংস', count: data.counts.seo ?? 1, icon: Settings },
  ];

  const maxCount = Math.max(...modules.map((m) => m.count), 1);

  return (
    <div className="space-y-6">
      <div className="civic-card flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="civic-kicker">Dashboard Analytics</span>
          <h1 className="mt-2 text-2xl font-extrabold text-[var(--civic-text)]">
            আমার চৌগাছা — অ্যাডমিন ওভারভিউ
          </h1>
          <p className="mt-1 text-sm text-[var(--civic-muted)]">
            ওয়েবসাইটের সকল পেজ, ইউনিয়ন, গ্রাম, শিক্ষা, স্বাস্থ্য, মিডিয়া ও SEO এক জায়গা থেকে নিয়ন্ত্রণ করুন।
          </p>
        </div>

        <button
          type="button"
          onClick={handleSeed}
          disabled={seeding || !data.config.mongoConfigured}
          className="civic-btn-primary disabled:opacity-50"
        >
          <RefreshCw size={15} className={seeding ? 'animate-spin' : ''} />
          {seeding ? 'Seeding...' : 'Seed MongoDB Data'}
        </button>
      </div>

      {seedMessage && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-900">
          {seedMessage}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="civic-card flex items-start gap-3">
          <Database size={20} className="text-[var(--civic-green)] shrink-0 mt-1" />
          <div>
            <strong className="block text-sm font-extrabold">MongoDB Database</strong>
            <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold">
              {data.config.mongoConfigured ? (
                <>
                  <CheckCircle2 size={14} className="text-emerald-600" />
                  Connected ({data.config.databaseName})
                </>
              ) : (
                <>
                  <XCircle size={14} className="text-amber-600" />
                  Static Fallback (.env.local-এ MONGODB_URI দিন)
                </>
              )}
            </span>
          </div>
        </div>

        <div className="civic-card flex items-start gap-3">
          <Users size={20} className="text-[var(--civic-green)] shrink-0 mt-1" />
          <div>
            <strong className="block text-sm font-extrabold">Better Auth RBAC</strong>
            <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold">
              {data.config.authConfigured ? (
                <>
                  <CheckCircle2 size={14} className="text-emerald-600" />
                  Active (Role-based Access)
                </>
              ) : (
                <>
                  <XCircle size={14} className="text-amber-600" />
                  Pending BETTER_AUTH_SECRET
                </>
              )}
            </span>
          </div>
        </div>

        <div className="civic-card flex items-start gap-3">
          <Camera size={20} className="text-[var(--civic-green)] shrink-0 mt-1" />
          <div>
            <strong className="block text-sm font-extrabold">Cloudinary Media</strong>
            <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold">
              {data.config.cloudinaryConfigured ? (
                <>
                  <CheckCircle2 size={14} className="text-emerald-600" />
                  Ready for Image &amp; Video Uploads
                </>
              ) : (
                <>
                  <XCircle size={14} className="text-amber-600" />
                  Pending CLOUDINARY_* keys
                </>
              )}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {modules.map((mod) => {
          const Icon = mod.icon;
          const percent = Math.max(12, Math.round((mod.count / maxCount) * 100));
          return (
            <Link key={mod.href} href={mod.href} className="civic-card flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <div className="civic-service-icon" style={{ marginBottom: 0 }}>
                    <Icon size={19} />
                  </div>
                  <strong className="text-2xl font-extrabold text-[var(--civic-green)]">
                    {mod.count}
                  </strong>
                </div>
                <h3 className="mt-3 text-base font-extrabold">{mod.label}</h3>
                <p className="text-xs">{mod.labelBn}</p>
                <div className="mt-3 h-1.5 w-full rounded-full bg-[var(--civic-bg)] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[var(--civic-green)]"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
              <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[var(--civic-green)]">
                পরিচালনা করুন <ArrowRight size={13} />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
