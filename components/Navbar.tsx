'use client';

import { Menu, Moon, PhoneCall, ShieldCheck, Sun, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { GlobalSearch } from './GlobalSearch';
import { WeatherWidget } from './WeatherWidget';
import { useLocale } from './LocaleProvider';

const primaryLinks = [
  ['Home', 'হোম', '/'],
  ['Unions', 'ইউনিয়ন', '/unions'],
  ['Villages', 'গ্রাম', '/villages'],
  ['Education', 'শিক্ষা', '/education'],
  ['Healthcare', 'স্বাস্থ্য', '/health'],
  ['1971', 'মুক্তিযুদ্ধ', '/liberation-war'],
  ['Places', 'দর্শন', '/places'],
  ['News', 'সংবাদ', '/news'],
  ['Emergency', 'জরুরি', '/emergency'],
] as const;

const allLinks = [
  ['Home', 'হোম', '/'],
  ['About Chougachha', 'চৌগাছা পরিচিতি', '/about'],
  ['History & Heritage', 'ইতিহাস ও ঐতিহ্য', '/history'],
  ['11 Unions', '১১টি ইউনিয়ন', '/unions'],
  ['154 Villages', '১৫৪টি গ্রাম', '/villages'],
  ['Education', 'শিক্ষা প্রতিষ্ঠান', '/education'],
  ['Healthcare', 'স্বাস্থ্যসেবা ও হাসপাতাল', '/health'],
  ['Tourism & Places', 'পর্যটন ও দর্শনীয় স্থান', '/places'],
  ['Liberation War', 'মুক্তিযুদ্ধ ও বিজয় দিবস', '/liberation-war'],
  ['News & Events', 'সংবাদ ও অনুষ্ঠান', '/news'],
  ['Photo & Video Gallery', 'ছবি ও ভিডিও গ্যালারি', '/gallery'],
  ['Emergency Contacts', 'জরুরি যোগাযোগ', '/emergency'],
  ['Contact Us', 'যোগাযোগ', '/contact'],
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { locale, setLocale } = useLocale();

  useEffect(() => {
    const stored = window.localStorage.getItem('theme');
    const shouldUseDark = stored ? stored === 'dark' : false;
    document.documentElement.dataset.theme = shouldUseDark ? 'dark' : 'light';
  }, []);

  const toggleTheme = () => {
    const nextDark = document.documentElement.dataset.theme !== 'dark';
    document.documentElement.dataset.theme = nextDark ? 'dark' : 'light';
    window.localStorage.setItem('theme', nextDark ? 'dark' : 'light');
  };

  const tickerText = locale === 'bn'
    ? 'বিজয়ের মাস ডিসেম্বর ও ৬ ডিসেম্বর চৌগাছা মুক্ত দিবস — মাটি, মানুষ ও ঐতিহ্যের নাগরিক তথ্যভান্ডারে স্বাগতম।'
    : 'December Victory Month & 6 December Chougachha Liberation Day — Welcome to the civic portal of Chougachha, Jashore.';

  return (
    <>
      <div className="civic-topbar" role="region" aria-label="Civic utility bar">
        <div className="civic-topbar-inner">
          <div className="civic-topbar-badge">
            <span className="civic-topbar-dot" aria-hidden="true" />
            <span>{locale === 'bn' ? 'চৌগাছা উপজেলা · যশোর' : 'Chougachha Upazila · Jashore'}</span>
          </div>
          <div className="civic-topbar-ticker" title={tickerText}>{tickerText}</div>
          <div className="civic-topbar-meta">
            <Link href="/emergency" className="inline-flex items-center gap-1">
              <PhoneCall size={12} /> {locale === 'bn' ? 'জরুরি: ৯৯৯' : 'Emergency: 999'}
            </Link>
            <WeatherWidget />
          </div>
        </div>
      </div>

      <header className="civic-nav">
        <div className="civic-nav-inner">
          <Link className="civic-brand" href="/" onClick={() => setOpen(false)}>
            <span className="civic-brand-mark">
              <Image src="/images/logo/chougachha-logo.svg" alt="Amar Chougachha logo" width={42} height={42} />
            </span>
            <div className="civic-brand-text">
              <strong>{locale === 'bn' ? 'আমার চৌগাছা' : 'Amar Chougachha'}</strong>
              <small>{locale === 'bn' ? 'মাটি, মানুষ ও ঐতিহ্যের ভূমি' : 'Civic & Heritage Portal'}</small>
            </div>
          </Link>

          <nav className="civic-nav-links" aria-label="Primary navigation">
            {primaryLinks.map(([en, bn, href]) => {
              const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
              return (
                <Link key={href} href={href} className={`civic-nav-link ${active ? 'active' : ''}`}>
                  {locale === 'bn' ? bn : en}
                </Link>
              );
            })}
          </nav>

          <div className="civic-nav-actions">
            <GlobalSearch />
            <button
              type="button"
              className="civic-lang-pill"
              onClick={() => setLocale(locale === 'bn' ? 'en' : 'bn')}
              aria-label="Switch language"
            >
              {locale === 'bn' ? 'EN' : 'বাং'}
            </button>
            <button
              className="civic-icon-btn theme-toggle"
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
            >
              <Moon className="theme-moon" size={16} />
              <Sun className="theme-sun" size={16} />
            </button>
            <Link href="/admin" className="civic-admin-link">
              <ShieldCheck size={14} />
              <span>{locale === 'bn' ? 'অ্যাডমিন' : 'Admin'}</span>
            </Link>
            <button
              type="button"
              className="civic-icon-btn civic-mobile-toggle"
              aria-label="Open menu"
              onClick={() => setOpen((prev) => !prev)}
            >
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        <div className={`civic-mobile-drawer ${open ? 'open' : ''}`}>
          <div className="civic-mobile-grid">
            {allLinks.map(([en, bn, href]) => {
              const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={active ? 'active' : ''}
                  onClick={() => setOpen(false)}
                >
                  {locale === 'bn' ? bn : en}
                </Link>
              );
            })}
          </div>
        </div>
      </header>
    </>
  );
}
