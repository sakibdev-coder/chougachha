'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, MapPin, Search } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { unionItems, verifiedVillages } from '@/data/unions';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { useLocale } from './LocaleProvider';

export function VillagesPage() {
  const { locale } = useLocale();
  const [query, setQuery] = useState('');
  const [unionId, setUnionId] = useState('সব');
  const villages = useMemo(() => verifiedVillages.filter((village) =>
    (unionId === 'সব' || village.unionId === unionId) &&
    `${village.name} ${village.unionName}`.toLocaleLowerCase().includes(query.toLocaleLowerCase())
  ), [query, unionId]);

  return (
    <div className="site-shell villages-page">
      <Navbar />
      <main>
        <section className="villages-hero">
          <div className="container">
            <Link className="back-link" href="/"><ArrowLeft size={15} /> {locale === 'bn' ? 'হোমে ফিরে যান' : 'Back to home'}</Link>
            <span className="eyebrow">{locale === 'bn' ? 'সব ইউনিয়নের গ্রাম / ডিরেক্টরি ০১' : 'All Union Villages / Directory 01'}</span>
            <h1>{locale === 'bn' ? <>গ্রাম খুঁজুন,<br /><em>ঠিক তথ্যের সঙ্গে।</em></> : <>Explore villages,<br /><em>with clear details.</em></>}</h1>
            <p>{locale === 'bn' ? 'ইউনিয়নভিত্তিক গ্রাম ও স্থানীয় তথ্য খুঁজে দেখুন।' : 'Search villages and local information by union.'}</p>
          </div>
        </section>
        <section className="all-villages-section section-wrap">
          <div className="container">
            <div className="village-controls">
              <label className="village-search"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={locale === 'bn' ? 'গ্রামের নাম খুঁজুন' : 'Search village name'} /></label>
              <select className="directory-select" value={unionId} onChange={(event) => setUnionId(event.target.value)} aria-label={locale === 'bn' ? 'ইউনিয়ন বাছাই করুন' : 'Choose union'}>
                <option value="সব">{locale === 'bn' ? 'সব ইউনিয়ন' : 'All unions'}</option>
                {unionItems.map((union) => <option value={union.id} key={union.id}>{locale === 'bn' ? union.name : union.nameEn}</option>)}
              </select>
            </div>
            {villages.length ? (
              <div className="village-grid">
                {villages.map((village, index) => {
                  const union = unionItems.find((item) => item.id === village.unionId);
                  return (
                    <motion.article className="village-card" key={village.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .03 }}>
                      <div className="village-card-body">
                        <h3>{village.name}</h3>
                        <p><MapPin size={14} /> {locale === 'bn' ? union?.name ?? village.unionName : union?.nameEn ?? village.unionName}</p>
                        {village.googleMapsUrl && <a className="card-link" href={village.googleMapsUrl} target="_blank" rel="noreferrer">{locale === 'bn' ? 'Google Maps-এ দেখুন' : 'View on Google Maps'} <ExternalLink size={14} /></a>}
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            ) : (
              <div className="village-empty"><Search size={27} /><h3>{locale === 'bn' ? 'কোনো গ্রাম পাওয়া যায়নি' : 'No villages found'}</h3><p>{locale === 'bn' ? 'অন্য নাম বা ইউনিয়ন দিয়ে আবার চেষ্টা করুন।' : 'Try another name or union.'}</p></div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
