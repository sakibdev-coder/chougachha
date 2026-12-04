'use client';

import { ArrowUpRight, Mail, MapPin, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useLocale } from './LocaleProvider';

export function Footer() {
  const { locale } = useLocale();
  return (
    <footer className="civic-footer">
      <div className="civic-container civic-footer-grid">
        <div>
          <Link className="civic-brand" href="/">
            <span className="civic-brand-mark">
              <Image src="/images/logo/chougachha-logo.svg" alt="Amar Chougachha logo" width={42} height={42} />
            </span>
            <div className="civic-brand-text">
              <strong style={{ color: '#ffffff' }}>{locale === 'bn' ? 'আমার চৌগাছা' : 'Amar Chougachha'}</strong>
              <small style={{ color: '#8ce4be' }}>{locale === 'bn' ? 'মাটি, মানুষ ও ঐতিহ্যের ভূমি' : 'Soil, People & Heritage'}</small>
            </div>
          </Link>
          <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#bdd8cb]">
            {locale === 'bn'
              ? 'চৌগাছা উপজেলা, যশোরের নাগরিক সেবা, ১১টি ইউনিয়ন, ১৫৪টি গ্রাম, শিক্ষা, স্বাস্থ্য, মুক্তিযুদ্ধ ও ঐতিহ্যের একটি সমন্বিত তথ্যভান্ডার।'
              : 'A comprehensive civic & heritage portal for Chougachha Upazila, Jashore: 11 unions, 154 villages, education, health, 1971 archive and emergency contacts.'}
          </p>
          <div className="mt-3 inline-flex items-center gap-2 text-xs text-[#9ed4ba]">
            <MapPin size={14} />
            <span>{locale === 'bn' ? 'চৌগাছা উপজেলা, যশোর-৭৪১০, বাংলাদেশ' : 'Chougachha Upazila, Jashore-7410, Bangladesh'}</span>
          </div>
        </div>

        <div>
          <h4>{locale === 'bn' ? 'পরিচিতি ও ইতিহাস' : 'Explore & Heritage'}</h4>
          <ul>
            <li><Link href="/about">{locale === 'bn' ? 'চৌগাছা পরিচিতি' : 'About Chougachha'}</Link></li>
            <li><Link href="/history">{locale === 'bn' ? 'ইতিহাস ও ঐতিহ্য' : 'History & Heritage'}</Link></li>
            <li><Link href="/liberation-war">{locale === 'bn' ? 'মুক্তিযুদ্ধ ও বিজয় দিবস' : 'Liberation War 1971'}</Link></li>
            <li><Link href="/places">{locale === 'bn' ? 'পর্যটন ও দর্শনীয় স্থান' : 'Tourism & Attractions'}</Link></li>
            <li><Link href="/gallery">{locale === 'bn' ? 'ছবি ও ভিডিও গ্যালারি' : 'Photo & Video Gallery'}</Link></li>
          </ul>
        </div>

        <div>
          <h4>{locale === 'bn' ? 'ডিরেক্টরি ও সেবা' : 'Directories & Services'}</h4>
          <ul>
            <li><Link href="/unions">{locale === 'bn' ? '১১টি ইউনিয়ন' : '11 Union Directory'}</Link></li>
            <li><Link href="/villages">{locale === 'bn' ? '১৫৪টি গ্রাম' : '154 Village Directory'}</Link></li>
            <li><Link href="/education">{locale === 'bn' ? 'শিক্ষা প্রতিষ্ঠান' : 'Education'}</Link></li>
            <li><Link href="/health">{locale === 'bn' ? 'স্বাস্থ্যসেবা ও হাসপাতাল' : 'Healthcare'}</Link></li>
            <li><Link href="/emergency">{locale === 'bn' ? 'জরুরি যোগাযোগ (৯৯৯)' : 'Emergency Contacts'}</Link></li>
          </ul>
        </div>

        <div>
          <h4>{locale === 'bn' ? 'যোগাযোগ ও পোর্টাল' : 'Portal & Contact'}</h4>
          <ul>
            <li><Link href="/news">{locale === 'bn' ? 'সংবাদ ও ইভেন্ট' : 'News & Events'}</Link></li>
            <li>
              <Link href="/contact" className="inline-flex items-center gap-1.5">
                <Mail size={13} />
                {locale === 'bn' ? 'যোগাযোগ করুন' : 'Contact Us'}
                <ArrowUpRight size={13} />
              </Link>
            </li>
            <li>
              <Link href="/admin" className="inline-flex items-center gap-1.5 font-bold text-[#8ce4be]">
                <ShieldCheck size={13} />
                {locale === 'bn' ? 'অ্যাডমিন ড্যাশবোর্ড' : 'Admin Dashboard'}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="civic-container civic-footer-bottom">
        <span>© ২০২৬ আমার চৌগাছা (Amar Chougachha) · চিরন্তন মাটি ও মানুষের পোর্টাল</span>
        <span>
          {locale === 'bn' ? 'নির্মাণে: ' : 'Developed by '}
          <a
            href="https://sakibdev-beta.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-bold text-[#8ce4be] underline-offset-2 hover:underline"
          >
            SakibDev <ArrowUpRight size={12} />
          </a>
        </span>
      </div>
    </footer>
  );
}
