'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, ArrowLeft, ArrowUpRight, Clock3, ExternalLink, HeartPulse, MapPin, Phone, Search, ShieldAlert } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { hospitalItems } from '@/data/hospitals';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { ImageWithFallback } from './ImageWithFallback';
import { useLocale } from './LocaleProvider';

export function HospitalPage() {
  const { locale } = useLocale();
  const [query, setQuery] = useState('');
  const filteredItems = useMemo(() => hospitalItems.filter((item) => {
    const searchable = `${item.banglaName} ${item.nameEn} ${item.type} ${item.typeEn} ${item.union ?? ''} ${item.unionEn ?? ''}`.toLocaleLowerCase();
    return searchable.includes(query.toLocaleLowerCase());
  }), [query]);

  return (
    <div className="site-shell hospital-page">
      <Navbar />
      <main>
        <section className="hospital-hero">
          <div className="container hospital-hero-grid">
            <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
              <Link className="back-link" href="/"><ArrowLeft size={15} /> {locale === 'bn' ? 'হোমে ফিরে যান' : 'Back to home'}</Link>
              <span className="eyebrow">{locale === 'bn' ? 'হাসপাতাল ও চিকিৎসা / ডিরেক্টরি ০১' : 'Healthcare / Directory 01'}</span>
              <h1>{locale === 'bn' ? <>সেবার তথ্য,<br /><em>বিশ্বাসের সঙ্গে।</em></> : <>Trusted healthcare,<br /><em>one guide.</em></>}</h1>
              <p>{locale === 'bn' ? 'চৌগাছার হাসপাতাল, স্বাস্থ্যকেন্দ্র ও চিকিৎসা সেবার তথ্যকে একটি পরিষ্কার directory-তে দেখুন।' : 'A clear guide to hospitals, health centers and medical services across Chougachha.'}</p>
              <div className="hospital-hero-badges"><span><HeartPulse size={16} /> {locale === 'bn' ? 'স্বাস্থ্যসেবা' : 'Healthcare'}</span><span><ShieldAlert size={16} /> {locale === 'bn' ? 'যাচাই-প্রথম' : 'Verified first'}</span></div>
            </motion.div>
            <motion.div className="hospital-hero-art" initial={{ opacity: 0, scale: .85, rotate: 5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .85, delay: .15 }}>
              <div className="hospital-pulse pulse-a" /><div className="hospital-pulse pulse-b" /><div className="hospital-cross"><HeartPulse size={72} strokeWidth={1.2} /></div>
              <div className="hospital-float">{locale === 'bn' ? <>সঠিক তথ্য<br /><strong>জরুরি</strong></> : <>Verified<br /><strong>care</strong></>}</div>
            </motion.div>
          </div>
        </section>

        <section className="hospital-directory section-wrap">
          <div className="container">
            <div className="hospital-heading">
              <div><span className="eyebrow">{locale === 'bn' ? 'সেবা খুঁজুন / ০২' : 'Find Care / 02'}</span><h2>{locale === 'bn' ? <>প্রয়োজনের সময়ে<br /><em>প্রয়োজনের তথ্য।</em></> : <>The right care,<br /><em>when needed.</em></>}</h2></div>
              <p>{locale === 'bn' ? 'হাসপাতাল বা ইউনিয়ন দিয়ে search করুন।' : 'Search by facility name or union.'}</p>
            </div>
            <label className="hospital-search"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={locale === 'bn' ? 'হাসপাতাল বা ইউনিয়ন খুঁজুন' : 'Search hospital or union'} /></label>
            <div className="hospital-result"><span><strong>{filteredItems.length}</strong> {locale === 'bn' ? 'টি সেবা' : 'services'}</span>{query && <button onClick={() => setQuery('')}>{locale === 'bn' ? 'সার্চ মুছুন' : 'Clear search'}</button>}</div>
            <div className="hospital-grid">
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item, index) => (
                  <motion.article className="hospital-card" key={item.id} layout initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: .97 }} transition={{ duration: .28, delay: index * .05 }}>
                    <div className="hospital-image"><ImageWithFallback src={item.image} source={item.imageSource} alt={locale === 'bn' ? item.banglaName : item.nameEn} sizes="(max-width: 700px) 90vw, (max-width: 1000px) 45vw, 40vw" /><span>{locale === 'bn' ? item.type : item.typeEn}</span></div>
                    <div className="hospital-card-body">
                      <div className="hospital-card-title"><h3>{locale === 'bn' ? item.banglaName : item.nameEn}</h3><HeartPulse size={18} /></div>
                      <div className="hospital-detail-list">
                        <p><MapPin size={15} /><span><b>{locale === 'bn' ? 'ইউনিয়ন / ঠিকানা' : 'Union / Address'}</b>{locale === 'bn' ? item.union ?? 'তথ্য যাচাই হচ্ছে' : item.unionEn ?? 'Address being verified'}{item.address ?? ''}</span></p>
                        <p><Phone size={15} /><span><b>{locale === 'bn' ? 'ফোন' : 'Phone'}</b>{item.phone ?? (locale === 'bn' ? 'ফোন নম্বর যাচাই হচ্ছে' : 'Phone being verified')}</span></p>
                        <p><AlertTriangle size={15} /><span><b>{locale === 'bn' ? 'জরুরি নম্বর' : 'Emergency Number'}</b>{item.emergency ?? (locale === 'bn' ? 'জরুরি নম্বর যাচাই হচ্ছে' : 'Emergency number being verified')}</span></p>
                        <p><Clock3 size={15} /><span><b>{locale === 'bn' ? 'সেবা সময়' : 'Hours'}</b>{item.openingHours ?? (locale === 'bn' ? 'সেবা সময় যাচাই হচ্ছে' : 'Hours being verified')}</span></p>
                      </div>
                      <div className="hospital-actions">
                        <button className="hospital-action disabled" disabled><Phone size={15} /> {locale === 'bn' ? 'কল করুন' : 'Call'}</button>
                        {item.googleMapsUrl ? <a className="hospital-action" href={item.googleMapsUrl} target="_blank" rel="noreferrer"><ExternalLink size={15} /> Google Maps</a> : <button className="hospital-action disabled" disabled><ExternalLink size={15} /> Google Maps</button>}
                      </div>
                      <span className="hospital-status">{item.source} <ArrowUpRight size={13} /></span>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
