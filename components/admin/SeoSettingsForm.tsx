'use client';

import { Save, Settings } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { defaultSeoSettings, type SeoSettings } from '@/data/site';

export function SeoSettingsForm() {
  const [seo, setSeo] = useState<SeoSettings>(defaultSeoSettings);
  const [message, setMessage] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch('/api/admin/seo')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.items) && data.items[0]) {
          setSeo({ ...defaultSeoSettings, ...data.items[0] });
        }
      })
      .catch(() => undefined);
  }, []);

  const handleSave = async (event: FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch(`/api/admin/seo/${encodeURIComponent(seo.id || 'default-seo')}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(seo),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not save SEO settings');
      setMessage('SEO সেটিংস সংরক্ষণ করা হয়েছে।');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'সংরক্ষণ ব্যর্থ হয়েছে।');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="civic-card">
        <span className="civic-kicker">
          <Settings size={12} />
          SEO &amp; Metadata
        </span>
        <h1 className="mt-2 text-2xl font-extrabold">ওয়েবসাইট SEO এবং যোগাযোগ সেটিংস</h1>
        <p className="mt-1 text-sm text-[var(--civic-muted)]">
          সাইটের শিরোনাম, মেটা বিবরণ, কীওয়ার্ড, OG ছবি এবং অফিসিয়াল ঠিকানা নিয়ন্ত্রণ করুন।
        </p>
      </div>

      {message && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-900">
          {message}
        </div>
      )}

      <form onSubmit={handleSave} className="civic-card grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-xs font-bold">
          <span>সাইট শিরোনাম (বাংলা)</span>
          <input
            value={seo.siteTitleBn}
            onChange={(e) => setSeo({ ...seo, siteTitleBn: e.target.value })}
            className="rounded-lg border border-[var(--civic-border)] bg-[var(--civic-bg)] px-3 py-2 text-sm font-normal"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs font-bold">
          <span>Site Title (English)</span>
          <input
            value={seo.siteTitleEn}
            onChange={(e) => setSeo({ ...seo, siteTitleEn: e.target.value })}
            className="rounded-lg border border-[var(--civic-border)] bg-[var(--civic-bg)] px-3 py-2 text-sm font-normal"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs font-bold">
          <span>ট্যাগলাইন (বাংলা)</span>
          <input
            value={seo.taglineBn}
            onChange={(e) => setSeo({ ...seo, taglineBn: e.target.value })}
            className="rounded-lg border border-[var(--civic-border)] bg-[var(--civic-bg)] px-3 py-2 text-sm font-normal"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs font-bold">
          <span>Tagline (English)</span>
          <input
            value={seo.taglineEn}
            onChange={(e) => setSeo({ ...seo, taglineEn: e.target.value })}
            className="rounded-lg border border-[var(--civic-border)] bg-[var(--civic-bg)] px-3 py-2 text-sm font-normal"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs font-bold sm:col-span-2">
          <span>মেটা বিবরণ (বাংলা)</span>
          <textarea
            rows={2}
            value={seo.metaDescriptionBn}
            onChange={(e) => setSeo({ ...seo, metaDescriptionBn: e.target.value })}
            className="rounded-lg border border-[var(--civic-border)] bg-[var(--civic-bg)] px-3 py-2 text-sm font-normal"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs font-bold sm:col-span-2">
          <span>Meta Description (English)</span>
          <textarea
            rows={2}
            value={seo.metaDescriptionEn}
            onChange={(e) => setSeo({ ...seo, metaDescriptionEn: e.target.value })}
            className="rounded-lg border border-[var(--civic-border)] bg-[var(--civic-bg)] px-3 py-2 text-sm font-normal"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs font-bold sm:col-span-2">
          <span>SEO Keywords</span>
          <input
            value={seo.keywords}
            onChange={(e) => setSeo({ ...seo, keywords: e.target.value })}
            className="rounded-lg border border-[var(--civic-border)] bg-[var(--civic-bg)] px-3 py-2 text-sm font-normal"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs font-bold">
          <span>Contact Email</span>
          <input
            value={seo.contactEmail}
            onChange={(e) => setSeo({ ...seo, contactEmail: e.target.value })}
            className="rounded-lg border border-[var(--civic-border)] bg-[var(--civic-bg)] px-3 py-2 text-sm font-normal"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs font-bold">
          <span>Contact Phone</span>
          <input
            value={seo.contactPhone}
            onChange={(e) => setSeo({ ...seo, contactPhone: e.target.value })}
            className="rounded-lg border border-[var(--civic-border)] bg-[var(--civic-bg)] px-3 py-2 text-sm font-normal"
          />
        </label>
        <div className="sm:col-span-2 pt-2">
          <button type="submit" disabled={saving} className="civic-btn-primary">
            <Save size={15} />
            {saving ? 'সংরক্ষণ হচ্ছে...' : 'SEO সেটিংস সংরক্ষণ করুন'}
          </button>
        </div>
      </form>
    </div>
  );
}
