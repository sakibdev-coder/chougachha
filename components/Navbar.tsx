'use client';

import { Menu, Moon, Sun, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { GlobalSearch } from './GlobalSearch';
import { WeatherWidget } from './WeatherWidget';
import { useLocale } from './LocaleProvider';

const links = [
  ['Home', 'হোম', '/'],
  ['Explore', 'ঘুরে দেখুন', '/places'],
  ['Unions', 'ইউনিয়ন', '/unions'],
  ['Services', 'সেবা', '/education'],
  ['Emergency', 'জরুরি সেবা', '/emergency'],
  ['News', 'সংবাদ', '/news'],
  ['Directory', 'ডিরেক্টরি', '/villages'],
  ['About', 'পরিচিতি', '/about'],
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { locale, setLocale } = useLocale();

  const decemberGreeting = (() => {
    const today = new Date();
    if (today.getMonth() !== 11) return null;

    const greetings: Record<number, { bnLabel: string; bnText: string; enLabel: string; enText: string }> = {
      1: {
        bnLabel: '১ ডিসেম্বর — বিজয়ের মাস',
        bnText: 'বিজয়ের মাস ডিসেম্বরের শুভেচ্ছা। গৌরব, আত্মত্যাগ ও স্বাধীনতার চেতনায় উদ্ভাসিত হোক প্রতিটি হৃদয়।',
        enLabel: 'December 1 — Victory Month',
        enText: 'Greetings for Victory Month. May every heart shine with pride, sacrifice and the spirit of independence.',
      },
      14: {
        bnLabel: '১৪ ডিসেম্বর — শহীদ বুদ্ধিজীবী দিবস',
        bnText: 'শ্রদ্ধায় স্মরণ করি জাতির শ্রেষ্ঠ সন্তানদের। যাঁদের আত্মত্যাগে সমৃদ্ধ হয়েছে আমাদের স্বাধীনতার ইতিহাস।',
        enLabel: 'December 14 — Martyred Intellectuals Day',
        enText: 'We remember the finest sons and daughters of the nation with respect. Their sacrifice enriches our history of independence.',
      },
      16: {
        bnLabel: '১৬ ডিসেম্বর — মহান বিজয় দিবস',
        bnText: 'মহান বিজয় দিবসের শুভেচ্ছা। 🇧🇩 বিজয়ের গৌরবে উজ্জ্বল হোক বাংলাদেশ, চিরজাগরুক থাকুক স্বাধীনতার চেতনা।',
        enLabel: 'December 16 — Victory Day',
        enText: 'Greetings on Victory Day. 🇧🇩 May Bangladesh shine with the glory of victory and the spirit of independence remain ever awake.',
      },
      25: {
        bnLabel: '২৫ ডিসেম্বর — বড়দিন',
        bnText: 'শুভ বড়দিন। 🎄 সবার জীবনে ছড়িয়ে পড়ুক শান্তি, ভালোবাসা, আনন্দ ও সম্প্রীতি।',
        enLabel: 'December 25 — Christmas',
        enText: 'Merry Christmas. 🎄 May peace, love, joy and harmony spread throughout every life.',
      },
      31: {
        bnLabel: '৩১ ডিসেম্বর — ইংরেজি নববর্ষ',
        bnText: 'নতুন বছরের আগাম শুভেচ্ছা। বিদায়ের স্মৃতি পেরিয়ে নতুন স্বপ্ন, সম্ভাবনা ও সাফল্যে ভরে উঠুক আগামী দিন।',
        enLabel: 'December 31 — New Year',
        enText: 'Advance wishes for the New Year. May future days be filled with new dreams, possibilities and success beyond farewell.',
      },
    };

    const greeting = greetings[today.getDate()];
    if (!greeting) return null;
    return locale === 'bn'
      ? { label: greeting.bnLabel, text: greeting.bnText }
      : { label: greeting.enLabel, text: greeting.enText };
  })();

  useEffect(() => {
    const stored = window.localStorage.getItem('theme');
    const shouldUseDark = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.dataset.theme = shouldUseDark ? 'dark' : 'light';
  }, []);

  const toggleTheme = () => {
    const nextDark = document.documentElement.dataset.theme !== 'dark';
    document.documentElement.dataset.theme = nextDark ? 'dark' : 'light';
    window.localStorage.setItem('theme', nextDark ? 'dark' : 'light');
  };

  return (
    <>
      <div className="victory-ticker" role="marquee" aria-label={locale === 'bn' ? 'বিজয় মাসের শুভেচ্ছা' : 'Victory month greetings'}>
        <strong>{decemberGreeting?.label ?? (locale === 'bn' ? 'বিজয়ের মাসে শুভেচ্ছা' : 'Victory Month Greetings')}</strong>
        <div className="victory-ticker-window">
          <div className="victory-ticker-track">
            <span>{decemberGreeting?.text ?? (locale === 'bn' ? 'গৌরব, আত্মত্যাগ ও স্বাধীনতার চেতনায় উদ্ভাসিত হোক প্রতিটি হৃদয়।' : 'May every heart shine with pride, sacrifice and the spirit of independence.')}</span>
            <span aria-hidden="true">{decemberGreeting?.text ?? (locale === 'bn' ? 'গৌরব, আত্মত্যাগ ও স্বাধীনতার চেতনায় উদ্ভাসিত হোক প্রতিটি হৃদয়।' : 'May every heart shine with pride, sacrifice and the spirit of independence.')}</span>
          </div>
        </div>
      </div>
      <header className="site-nav">
        <div className="nav-inner">
        <Link className="logo" href="/"><span><Image src="/images/logo/chougachha-logo.svg" alt="" width={37} height={37} /></span><b>{locale === 'bn' ? 'আমার' : 'My'}<br /><i>Chougachha</i></b></Link>
        <nav className={open ? 'nav-links open' : 'nav-links'}>
          {links.map(([label, banglaLabel, href]) => {
            const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
            return <Link className={active ? 'active' : ''} key={href} href={href} onClick={() => setOpen(false)}>{locale === 'bn' ? banglaLabel : label}</Link>;
          })}
        </nav>
        <WeatherWidget />
        <GlobalSearch />
        <div className="locale-toggle" aria-label="Language">
          <button type="button" className={locale === 'bn' ? 'active' : ''} onClick={() => setLocale('bn')}>বাং</button>
          <button type="button" className={locale === 'en' ? 'active' : ''} onClick={() => setLocale('en')}>EN</button>
        </div>
        <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label="Toggle color theme">
          <Moon className="theme-moon" size={16} />
          <Sun className="theme-sun" size={16} />
        </button>
        <button className="menu-button" aria-label="Open menu" onClick={() => setOpen(!open)}>{open ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
      </header>
    </>
  );
}
