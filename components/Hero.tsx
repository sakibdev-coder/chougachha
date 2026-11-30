'use client';

import Image from 'next/image';
import { ArrowRight, MapPin, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { educationItems } from '@/data/education';
import { hospitalItems } from '@/data/hospitals';
import { placeItems } from '@/data/places';
import { unionItems } from '@/data/unions';
import { ThreeDBackground } from './3DBackground';
import { useLocale } from './LocaleProvider';

const heroLabel = (locale: 'bn' | 'en') => locale === 'bn'
  ? 'জেলা গাইড · যশোর'
  : 'District Guide · Jashore';

export function Hero() {
  const { locale } = useLocale();
  const stats = [
    { value: unionItems.length, label: locale === 'bn' ? 'ইউনিয়ন' : 'Unions' },
    { value: educationItems.length, label: locale === 'bn' ? 'শিক্ষা entry' : 'Education' },
    { value: hospitalItems.length, label: locale === 'bn' ? 'স্বাস্থ্য entry' : 'Healthcare' },
    { value: placeItems.length, label: locale === 'bn' ? 'ঐতিহ্য / স্থান' : 'Places' },
  ];
  return (
    <section className="hero-modern immersion-hero" id="top">
      <ThreeDBackground />
      <div className="hero-cinematic-backdrop" aria-hidden="true">
        <Image className="hero-cinematic-slide hero-cinematic-slide-a" src="/images/home/chougachha-evening-v2.jpeg" alt="" fill priority sizes="100vw" />
        <Image className="hero-cinematic-slide hero-cinematic-slide-b" src="/images/home/chougachha-rainy-field-v2.jpeg" alt="" fill priority sizes="100vw" />
      </div>
      <div className="container hero-modern-grid">
        <motion.div className="hero-modern-copy" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
          <div className="location-pill"><MapPin size={13} /> {heroLabel(locale)}<span>চৌগাছা</span></div>
          <h1>{locale === 'bn' ? <>চৌগাছাকে<br /><em>আরও কাছ থেকে।</em></> : <>Discover<br /><em>Chougachha.</em></>}</h1>
          <p className="hero-tagline">{locale === 'bn' ? 'মাটি, মানুষ ও ইতিহাসের এক জীবনময় ঠিকানা' : 'A living place shaped by soil, people and history'}</p>
          <p className="hero-description">{locale === 'bn' ? 'যশোরের দক্ষিণাঞ্চলের এই জনপদটি ঘুরে দেখুন ইউনিয়ন, গ্রাম, শিক্ষা, স্বাস্থ্যসেবা, ঐতিহ্য ও স্থানীয় খবরের মাধ্যমে।' : 'Explore the unions, villages, education, healthcare, heritage and local stories of this place in southwestern Jashore.'}</p>
          <div className="hero-buttons">
            <a className="button cyan-button" href="/places">{locale === 'bn' ? 'চৌগাছা ঘুরে দেখুন' : 'Explore Chougachha'} <ArrowRight size={17} /></a>
            <a className="button hero-play-button" href="/gallery"><Play size={16} fill="currentColor" /> {locale === 'bn' ? 'ভিজ্যুয়াল গল্প' : 'Visual stories'}</a>
          </div>
          <div className="hero-status"><span /> {locale === 'bn' ? 'যাচাইযোগ্য স্থানীয় তথ্যধারে আপনাকে স্বাগতম' : 'A trusted guide to local information'}</div>
          <div className="hero-stats">{stats.map((stat) => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span><small>{stat.label === 'ইউনিয়ন' || stat.label === 'Unions' ? (locale === 'bn' ? 'প্রশাসনিক এলাকা' : 'Administrative area') : (locale === 'bn' ? 'তথ্যভান্ডার' : 'Directory')}</small></div>)}</div>
        </motion.div>
        <motion.div className="hero-modern-visual" initial={{ opacity: 0, scale: .9, rotate: 3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .9, delay: .15 }}>
          <div className="hero-image-frame hero-image-carousel">
            <Image className="hero-card-slide hero-card-slide-a" src="/images/home/chougachha-evening-v2.jpeg" alt={locale === 'bn' ? 'চৌগাছার সন্ধ্যা ও গ্রামীণ পরিবেশ' : 'Evening in rural Chougachha'} fill priority sizes="(max-width: 800px) 92vw, 55vw" />
            <Image className="hero-card-slide hero-card-slide-b" src="/images/home/chougachha-rainy-field-v2.jpeg" alt={locale === 'bn' ? 'চৌগাছার মাঠ ও বৃষ্টির আকাশ' : 'Rain clouds over Chougachha fields'} fill priority sizes="(max-width: 800px) 92vw, 55vw" />
          </div>
          <div className="hero-image-caption"><span>০১</span><span>চৌগাছা · যশোর</span></div>
          <div className="hero-orb-label"><strong>১১</strong><span>ইউনিয়ন<br />এক পরিচয়ে</span></div>
        </motion.div>
      </div>
    </section>
  );
}
