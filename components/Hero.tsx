'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, PhoneCall } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { educationItems } from '@/data/education';
import { hospitalItems } from '@/data/hospitals';
import { unionItems, verifiedVillages } from '@/data/unions';
import { defaultBanners, type BannerItem } from '@/data/site';
import { useLocale } from './LocaleProvider';

export function Hero({ initialBanners }: { initialBanners?: BannerItem[] }) {
  const { locale } = useLocale();
  const banners = (initialBanners?.length ? initialBanners : defaultBanners).filter((b) => b.active);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    if (banners.length <= 1) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % banners.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [banners.length]);

  const activeBanner = banners[slideIndex % banners.length] ?? defaultBanners[0];

  const stats = [
    { value: unionItems.length, labelBn: 'ইউনিয়ন', labelEn: 'Unions' },
    { value: verifiedVillages.length, labelBn: 'গ্রাম', labelEn: 'Villages' },
    { value: educationItems.length, labelBn: 'শিক্ষা প্রতিষ্ঠান', labelEn: 'Schools & Colleges' },
    { value: hospitalItems.length, labelBn: 'স্বাস্থ্যকেন্দ্র', labelEn: 'Health Centers' },
  ];

  return (
    <section className="civic-hero" id="top">
      <div className="civic-container civic-hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <span className="civic-kicker">
            <MapPin size={13} />
            {locale === 'bn' ? 'যশোর জেলা · চৌগাছা উপজেলা নাগরিক পোর্টাল' : 'Jashore District · Chougachha Civic Portal'}
          </span>

          <h1>
            {locale === 'bn' ? (
              <>আমার <em>চৌগাছা</em><br />মাটি, মানুষ ও ঐতিহ্যের ভূমি</>
            ) : (
              <>Amar <em>Chougachha</em><br />Soil, People &amp; Heritage</>
            )}
          </h1>

          <p className="civic-hero-lead">
            {locale === 'bn'
              ? 'চৌগাছার ১১টি ইউনিয়ন, ১৫৪টি গ্রাম, শিক্ষা প্রতিষ্ঠান, হাসপাতাল, মুক্তিযুদ্ধের গৌরব, দর্শনীয় স্থান, সংবাদ এবং জরুরি যোগাযোগ—সব নাগরিক তথ্য এক প্ল্যাটফর্মে।'
              : 'Explore all 11 unions, 154 villages, educational institutions, healthcare centers, 1971 liberation history, attractions, local news and emergency contacts in one trusted portal.'}
          </p>

          <div className="civic-cta-row">
            <Link href="/unions" className="civic-btn-primary">
              {locale === 'bn' ? 'ইউনিয়ন ও গ্রাম ডিরেক্টরি' : 'Union & Village Directory'}
              <ArrowRight size={16} />
            </Link>
            <Link href="/emergency" className="civic-btn-secondary">
              <PhoneCall size={16} />
              {locale === 'bn' ? 'জরুরি সেবা (৯৯৯)' : 'Emergency Contacts (999)'}
            </Link>
          </div>

          <div className="civic-stat-strip">
            {stats.map((stat) => (
              <div className="civic-stat-box" key={stat.labelEn}>
                <strong>{stat.value}</strong>
                <span>{locale === 'bn' ? stat.labelBn : stat.labelEn}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="civic-hero-banner-card"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="civic-hero-banner-media">
            <Image
              src={activeBanner.image}
              alt={locale === 'bn' ? activeBanner.titleBn : activeBanner.titleEn}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 45vw"
            />
            <div className="civic-hero-banner-overlay">
              <span className="civic-kicker civic-kicker-crimson">
                {locale === 'bn' ? activeBanner.badgeBn : activeBanner.badgeEn}
              </span>
              <h3>{locale === 'bn' ? activeBanner.titleBn : activeBanner.titleEn}</h3>
              <p>{locale === 'bn' ? activeBanner.subtitleBn : activeBanner.subtitleEn}</p>
            </div>
          </div>

          <div className="civic-banner-dots">
            <Link href={activeBanner.ctaHref} className="inline-flex items-center gap-1 font-bold text-[var(--civic-green)]">
              {locale === 'bn' ? activeBanner.ctaLabelBn : activeBanner.ctaLabelEn}
              <ArrowRight size={14} />
            </Link>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="civic-icon-btn"
                style={{ width: 30, height: 30 }}
                onClick={() => setSlideIndex((prev) => (prev - 1 + banners.length) % banners.length)}
                aria-label="Previous banner"
              >
                <ChevronLeft size={15} />
              </button>
              <span className="text-xs font-semibold">
                {slideIndex + 1} / {banners.length}
              </span>
              <button
                type="button"
                className="civic-icon-btn"
                style={{ width: 30, height: 30 }}
                onClick={() => setSlideIndex((prev) => (prev + 1) % banners.length)}
                aria-label="Next banner"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
