'use client';

import {
  ArrowRight,
  Building2,
  Camera,
  Compass,
  Flag,
  GraduationCap,
  HeartPulse,
  History,
  Hospital,
  MapPinned,
  Newspaper,
  PhoneCall,
  Trees,
} from 'lucide-react';
import Link from 'next/link';
import { educationItems } from '@/data/education';
import { emergencyItems } from '@/data/emergency';
import { hospitalItems } from '@/data/hospitals';
import { unionItems, verifiedVillages } from '@/data/unions';
import { useLocale } from './LocaleProvider';

export function HomePreviews() {
  const { locale } = useLocale();

  const citizenServices = [
    {
      href: '/unions',
      icon: Building2,
      titleBn: '১১টি ইউনিয়ন ডিরেক্টরি',
      titleEn: '11 Union Directory',
      descBn: 'প্রতিটি ইউনিয়নের পরিচিতি, গ্রাম তালিকা ও প্রশাসনিক তথ্য।',
      descEn: 'Union profiles, village lists and administrative details.',
      badge: `${unionItems.length}`,
    },
    {
      href: '/villages',
      icon: Trees,
      titleBn: '১৫৪টি গ্রাম ডিরেক্টরি',
      titleEn: '154 Village Directory',
      descBn: 'ইউনিয়ন অনুযায়ী চৌগাছার সকল গ্রাম খুঁজুন ও জানুন।',
      descEn: 'Search and browse all 154 villages across Chougachha.',
      badge: `${verifiedVillages.length}`,
    },
    {
      href: '/education',
      icon: GraduationCap,
      titleBn: 'শিক্ষা প্রতিষ্ঠান',
      titleEn: 'Education Directory',
      descBn: 'কলেজ, মাধ্যমিক বিদ্যালয় ও মাদ্রাসার EIIN ও ঠিকানা।',
      descEn: 'Schools, colleges, madrasas with EIIN and contacts.',
      badge: `${educationItems.length}`,
    },
    {
      href: '/health',
      icon: Hospital,
      titleBn: 'স্বাস্থ্যসেবা ও হাসপাতাল',
      titleEn: 'Healthcare & Hospitals',
      descBn: 'উপজেলা স্বাস্থ্য কমপ্লেক্স ও ইউনিয়ন স্বাস্থ্যকেন্দ্রের তালিকা।',
      descEn: 'Upazila health complex and union family welfare centers.',
      badge: `${hospitalItems.length}`,
    },
    {
      href: '/places',
      icon: Compass,
      titleBn: 'পর্যটন ও দর্শনীয় স্থান',
      titleEn: 'Tourism & Attractions',
      descBn: 'কপোতাক্ষ নদ, কাটগড়া বাওড় ও ঐতিহাসিক স্থানসমূহ।',
      descEn: 'Kapotakkho River, Katgara Baor and local landmarks.',
      badge: '4+',
    },
    {
      href: '/liberation-war',
      icon: Flag,
      titleBn: 'মুক্তিযুদ্ধ ও বিজয় দিবস',
      titleEn: 'Liberation War & 1971',
      descBn: '৬ ডিসেম্বর চৌগাছা মুক্ত দিবস ও গরীবপুর যুদ্ধের ইতিহাস।',
      descEn: '6 December Chougachha Liberation Day & 1971 heritage.',
      badge: '1971',
    },
    {
      href: '/gallery',
      icon: Camera,
      titleBn: 'ছবি ও ভিডিও গ্যালারি',
      titleEn: 'Photo & Video Gallery',
      descBn: 'চৌগাছার প্রকৃতি, জনপদ, শিক্ষা ও ঐতিহ্যের ভিজ্যুয়াল আর্কাইভ।',
      descEn: 'Visual archive of Chougachha nature, towns and heritage.',
      badge: 'Media',
    },
    {
      href: '/emergency',
      icon: PhoneCall,
      titleBn: 'জরুরি যোগাযোগ ও হেল্পলাইন',
      titleEn: 'Emergency Contacts',
      descBn: 'থানা, ফায়ার সার্ভিস, হাসপাতাল, ৯৯৯ ও উপজেলা প্রশাসন।',
      descEn: 'Police, fire service, ambulance, 999 and UNO office.',
      badge: `${emergencyItems.length}`,
    },
  ];

  return (
    <>
      <section className="civic-section civic-section-alt">
        <div className="civic-container">
          <div className="civic-section-head">
            <div>
              <span className="civic-kicker">
                <MapPinned size={12} />
                {locale === 'bn' ? 'নাগরিক তথ্যসেবা' : 'Citizen Services'}
              </span>
              <h2>
                {locale === 'bn' ? 'চৌগাছার সব প্রয়োজনীয় সেবা এক জায়গায়' : 'Essential Chougachha Directories'}
              </h2>
              <p>
                {locale === 'bn'
                  ? 'স্থানীয় নাগরিক, শিক্ষার্থী, গবেষক ও দর্শনার্থীদের জন্য যাচাইকৃত ও গোছানো তথ্য।'
                  : 'Clear, structured civic information curated for residents, students, visitors and researchers.'}
              </p>
            </div>
            <Link href="/about" className="civic-btn-secondary">
              {locale === 'bn' ? 'চৌগাছা সম্পর্কে জানুন' : 'About Chougachha'}
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="civic-quick-grid">
            {citizenServices.map((service) => {
              const Icon = service.icon;
              return (
                <Link href={service.href} key={service.href} className="civic-card flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="civic-service-icon">
                        <Icon size={21} />
                      </div>
                      <span className="civic-kicker">{service.badge}</span>
                    </div>
                    <h3>{locale === 'bn' ? service.titleBn : service.titleEn}</h3>
                    <p>{locale === 'bn' ? service.descBn : service.descEn}</p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--civic-green)]">
                    {locale === 'bn' ? 'বিস্তারিত দেখুন' : 'Open directory'}
                    <ArrowRight size={14} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="civic-section">
        <div className="civic-container">
          <div className="civic-liberation-banner">
            <div>
              <span className="civic-kicker civic-kicker-crimson">
                <Flag size={12} />
                {locale === 'bn' ? '৬ ডিসেম্বর ১৯৭১ · বিজয়ের স্মারক' : '6 December 1971 · Liberation Heritage'}
              </span>
              <h2>
                {locale === 'bn'
                  ? 'মহান মুক্তিযুদ্ধ ও চৌগাছা মুক্ত দিবস'
                  : '1971 Liberation War & Chougachha Victory Heritage'}
              </h2>
              <p>
                {locale === 'bn'
                  ? '১৯৭১ সালের ২০–২১ নভেম্বর গরীবপুরের ঐতিহাসিক যুদ্ধ এবং ৬ ডিসেম্বর চৌগাছার শত্রুমুক্ত হওয়ার গৌরবময় ইতিহাস ও স্মৃতিচারণ।'
                  : 'Explore the Battle of Garibpur (20–21 November 1971), the liberation of Chougachha on 6 December, and Victory Day commemorations.'}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/liberation-war" className="civic-btn-primary" style={{ background: '#c8102e', borderColor: '#c8102e' }}>
                  {locale === 'bn' ? 'মুক্তিযুদ্ধ আর্কাইভ দেখুন' : 'Explore 1971 Archive'}
                  <ArrowRight size={15} />
                </Link>
                <Link href="/history" className="civic-btn-secondary" style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', borderColor: 'rgba(255,255,255,0.25)' }}>
                  <History size={15} />
                  {locale === 'bn' ? 'উপজেলার ইতিহাস' : 'Upazila History'}
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                <strong className="block text-2xl font-extrabold text-white">৬ ডিসেম্বর</strong>
                <span className="mt-1 block text-xs text-emerald-100">
                  {locale === 'bn' ? 'চৌগাছা মুক্ত দিবস ১৯৭১' : 'Chougachha Liberation Day'}
                </span>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                <strong className="block text-2xl font-extrabold text-white">সেক্টর ৮</strong>
                <span className="mt-1 block text-xs text-emerald-100">
                  {locale === 'bn' ? 'যশোর মুক্তিযুদ্ধ অঞ্চল' : 'Jashore War Sector'}
                </span>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur col-span-2">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <strong className="block text-sm font-bold text-white">
                      {locale === 'bn' ? 'স্থানীয় সংবাদ ও ইভেন্ট' : 'Local News & Civic Updates'}
                    </strong>
                    <span className="text-xs text-emerald-100">
                      {locale === 'bn' ? 'পৌর বাজেট, স্বাস্থ্যসেবা, কৃষি ও শিক্ষা সংবাদ' : 'Municipal budget, health, agriculture & schools'}
                    </span>
                  </div>
                  <Link href="/news" className="rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-[#07291f]">
                    <Newspaper size={14} className="inline mr-1" />
                    {locale === 'bn' ? 'সংবাদ' : 'News'}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="civic-section civic-section-alt">
        <div className="civic-container">
          <div className="civic-section-head">
            <div>
              <span className="civic-kicker">
                <HeartPulse size={12} />
                {locale === 'bn' ? '১১টি ইউনিয়ন এক নজরে' : '11 Unions at a Glance'}
              </span>
              <h2>{locale === 'bn' ? 'চৌগাছা উপজেলার ইউনিয়নসমূহ' : 'Unions of Chougachha Upazila'}</h2>
            </div>
            <Link href="/unions" className="civic-btn-primary">
              {locale === 'bn' ? 'সব ইউনিয়ন দেখুন' : 'View All 11 Unions'}
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {unionItems.map((union) => (
              <Link href={`/unions/${union.id}`} key={union.id} className="civic-card flex items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-extrabold text-[var(--civic-green)]">
                    {locale === 'bn' ? `ইউনিয়ন ${union.unionNo}` : `Union ${union.unionNo}`}
                  </span>
                  <h3 className="mt-1 text-base font-bold">{locale === 'bn' ? union.name : union.nameEn}</h3>
                  <p className="text-xs">
                    {locale === 'bn' ? `${union.villages.length}টি গ্রাম` : `${union.villages.length} villages`}
                  </p>
                </div>
                <ArrowRight size={16} className="shrink-0 text-[var(--civic-green)]" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
