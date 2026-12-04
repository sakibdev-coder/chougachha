'use client';

import { ArrowLeft, Calendar, ExternalLink, Flag, MapPin, Shield } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { liberationWarItems } from '@/data/site';
import { useLocale } from './LocaleProvider';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export function LiberationWarPage() {
  const { locale } = useLocale();
  const [selectedId, setSelectedId] = useState(liberationWarItems[0]?.id ?? '');
  const active = liberationWarItems.find((item) => item.id === selectedId) ?? liberationWarItems[0];

  return (
    <div className="civic-shell">
      <Navbar />
      <main>
        <section
          className="civic-section"
          style={{
            background: 'linear-gradient(135deg, #07291f 0%, #0e4a38 58%, #641422 100%)',
            color: '#ffffff',
          }}
        >
          <div className="civic-container grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <Link href="/" className="inline-flex items-center gap-2 text-xs font-bold text-emerald-200 hover:text-white mb-5">
                <ArrowLeft size={14} />
                {locale === 'bn' ? 'হোমে ফিরে যান' : 'Back to Home'}
              </Link>
              <div>
                <span className="civic-kicker civic-kicker-crimson">
                  <Flag size={12} />
                  {locale === 'bn' ? 'মুক্তিযুদ্ধ ও বিজয় দিবস · ১৯৭১' : 'Liberation War & Victory Day · 1971'}
                </span>
              </div>
              <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold leading-tight text-white">
                {locale === 'bn'
                  ? '৬ ডিসেম্বর চৌগাছা মুক্ত দিবস ও মহান মুক্তিযুদ্ধ'
                  : '6 December Chougachha Liberation Day & 1971 Archive'}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-emerald-100 max-w-2xl">
                {locale === 'bn'
                  ? 'সীমান্তবর্তী চৌগাছা ছিল ১৯৭১ সালের মহান মুক্তিযুদ্ধের ৮ নম্বর সেক্টরের অন্যতম গুরুত্বপূর্ণ রণাঙ্গন। গরীবপুরের সম্মুখযুদ্ধ থেকে শুরু করে ৬ ডিসেম্বর চৌগাছার শত্রুমুক্ত হওয়ার গৌরবগাথা।'
                  : 'Bordering Chougachha stood at the frontlines of Sector 8 in 1971—from the historic Battle of Garibpur to the liberation of the upazila on 6 December 1971.'}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold">
                  {locale === 'bn' ? 'মুক্ত দিবস: ৬ ডিসেম্বর ১৯৭১' : 'Liberated: 6 December 1971'}
                </span>
                <span className="rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold">
                  {locale === 'bn' ? 'গরীবপুর যুদ্ধ: ২০–২১ নভেম্বর ১৯৭১' : 'Battle of Garibpur: 20–21 Nov 1971'}
                </span>
                <span className="rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold">
                  {locale === 'bn' ? 'বিজয় দিবস: ১৬ ডিসেম্বর' : 'Victory Day: 16 December'}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-72 sm:h-80 overflow-hidden rounded-2xl border border-white/20 shadow-2xl">
                <Image
                  src="/images/education/chougachha-shahadat-war.jpg"
                  alt={locale === 'bn' ? 'চৌগাছা মুক্তিযুদ্ধ স্মৃতি' : 'Chougachha Liberation War Memorial'}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="civic-section">
          <div className="civic-container">
            <div className="civic-section-head">
              <div>
                <span className="civic-kicker civic-kicker-crimson">
                  <Calendar size={12} />
                  {locale === 'bn' ? 'ঐতিহাসিক ঘটনাক্রম' : 'Historical Timeline'}
                </span>
                <h2>{locale === 'bn' ? '১৯৭১-এ চৌগাছার গুরুত্বপূর্ণ অধ্যায়' : 'Key Chapters of 1971 in Chougachha'}</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5 flex flex-col gap-3">
                {liberationWarItems.map((item, idx) => {
                  const isActive = item.id === active?.id;
                  return (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => setSelectedId(item.id)}
                      className={`text-left rounded-xl border p-4 transition ${
                        isActive
                          ? 'border-[var(--civic-crimson)] bg-[var(--civic-surface)] shadow-md'
                          : 'border-[var(--civic-border)] bg-[var(--civic-surface)] opacity-85 hover:opacity-100'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-[var(--civic-crimson)]">
                          0{idx + 1} · {locale === 'bn' ? item.dateBn : item.dateEn}
                        </span>
                        <span className="text-[11px] font-semibold text-[var(--civic-muted)]">{item.sector}</span>
                      </div>
                      <h3 className="mt-1.5 text-base font-extrabold text-[var(--civic-text)]">
                        {locale === 'bn' ? item.titleBn : item.titleEn}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--civic-muted)]">
                        {locale === 'bn' ? item.summaryBn : item.summaryEn}
                      </p>
                    </button>
                  );
                })}
              </div>

              {active && (
                <div className="lg:col-span-7 civic-card p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="civic-kicker civic-kicker-crimson">
                        <Calendar size={12} />
                        {locale === 'bn' ? active.dateBn : active.dateEn}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--civic-green)]">
                        <Shield size={14} />
                        {active.sector}
                      </span>
                    </div>

                    <h3 className="mt-5 text-2xl sm:text-3xl font-extrabold text-[var(--civic-text)]">
                      {locale === 'bn' ? active.titleBn : active.titleEn}
                    </h3>

                    <p className="mt-4 text-base font-medium leading-relaxed text-[var(--civic-text)]">
                      {locale === 'bn' ? active.summaryBn : active.summaryEn}
                    </p>

                    <div className="my-5 h-px bg-[var(--civic-border)]" />

                    <p className="text-sm leading-loose text-[var(--civic-muted)]">
                      {locale === 'bn' ? active.detailBn : active.detailEn}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-4 text-xs text-[var(--civic-muted)]">
                      <span className="inline-flex items-center gap-1.5 font-semibold">
                        <MapPin size={14} className="text-[var(--civic-green)]" />
                        {locale === 'bn' ? active.locationBn : active.locationEn}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[var(--civic-border)] flex flex-wrap items-center justify-between gap-3 text-xs">
                    <span className="text-[var(--civic-muted)]">
                      {locale === 'bn' ? 'তথ্যসূত্র:' : 'Source:'} <strong>{active.source}</strong>
                    </span>
                    <Link href="/history" className="inline-flex items-center gap-1 font-bold text-[var(--civic-green)]">
                      {locale === 'bn' ? 'পূর্ণাঙ্গ ইতিহাস দেখুন' : 'Full Upazila History'}
                      <ExternalLink size={13} />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
