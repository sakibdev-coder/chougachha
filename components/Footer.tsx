'use client';

import { ArrowUpRight, Mail, MapPin, Users } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useLocale } from './LocaleProvider';

export function Footer() {
  const { locale } = useLocale();
  return (
    <footer className="footer-modern">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link className="logo" href="/"><span><Image src="/images/logo/chougachha-logo.svg" alt="" width={37} height={37} /></span><b>My<br /><i>Chougachha</i></b></Link>
          <p>{locale === 'bn' ? 'চৌগাছা, যশোরের একটি সম্প্রসারণশীল স্থানীয় তথ্যভান্ডার।' : 'A growing local information guide for Chougachha, Jashore.'}</p>
          <div className="footer-location"><MapPin size={15} /> Chougachha, Jashore, Bangladesh</div>
        </div>
        <div className="footer-links">
          <strong>{locale === 'bn' ? 'ঘুরে দেখুন' : 'Explore'}</strong>
          <Link href="/about">{locale === 'bn' ? 'পরিচিতি' : 'About'}</Link>
          <Link href="/unions">{locale === 'bn' ? 'ইউনিয়ন' : 'Unions'}</Link>
          <Link href="/villages">{locale === 'bn' ? 'গ্রামসমূহ' : 'Villages'}</Link>
          <Link href="/places">{locale === 'bn' ? 'দর্শনীয় স্থান' : 'Places'}</Link>
          <Link href="/news">{locale === 'bn' ? 'সংবাদ' : 'News'}</Link>
        </div>
        <div className="footer-links">
          <strong>{locale === 'bn' ? 'সেবা' : 'Services'}</strong>
          <Link href="/education">{locale === 'bn' ? 'শিক্ষা' : 'Education'}</Link>
          <Link href="/health">{locale === 'bn' ? 'স্বাস্থ্যসেবা' : 'Healthcare'}</Link>
          <Link href="/emergency">{locale === 'bn' ? 'জরুরি সেবা' : 'Emergency'}</Link>
          <Link href="/gallery">{locale === 'bn' ? 'গ্যালারি' : 'Gallery'}</Link>
        </div>
        <div className="footer-social">
          <strong>{locale === 'bn' ? 'সঙ্গেও থাকুন' : 'Stay connected'}</strong>
          <div>
            <Link href="/contact" aria-label="Contact by email"><Mail size={18} /></Link>
            <Link href="/contact" aria-label="Community page"><Users size={18} /></Link>
          </div>
          <Link className="footer-contact" href="/contact">{locale === 'bn' ? 'যোগাযোগ করুন' : 'Contact us'} <ArrowUpRight size={14} /></Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <small>© ২০২৬ আমার চৌগাছা</small>
        <small>{locale === 'bn' ? 'আমাদের এলাকার জন্য নির্মিত' : 'Built for our community'}</small>
      </div>
    </footer>
  );
}

