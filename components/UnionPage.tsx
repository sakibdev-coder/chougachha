'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, MapPin, Search, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { unionItems, unionSourceUrl, type Union } from '@/data/unions';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { ImageWithFallback } from './ImageWithFallback';
import { useLocale } from './LocaleProvider';

export function UnionPage({ union }: { union: Union }) {
  const { locale } = useLocale();
  const [query, setQuery] = useState('');
  const villages = useMemo(() => union.villages.filter((village) => village.name.toLocaleLowerCase().includes(query.toLocaleLowerCase())), [query, union.villages]);

  return (
    <div className="site-shell union-page">
      <Navbar />
      <main>
        <section className="union-hero">
          <div className="container union-hero-grid">
            <div>
              <Link className="back-link" href="/"><ArrowLeft size={15} /> {locale === 'bn' ? 'হোমে ফিরে যান' : 'Back to home'}</Link>
              <span className="eyebrow">{locale === 'bn' ? 'ইউনিয়ন' : 'Union'} / {String(union.number).padStart(2, '0')}</span>
              <h1>{locale === 'bn' ? union.name : union.nameEn}</h1>
              <p>{union.description ?? (locale === 'bn' ? 'এই ইউনিয়নের বর্ণনা ও প্রশাসনিক তথ্য যাচাই করে যুক্ত করা হবে।' : 'Details for this union are being verified.')}</p>
              <div className="union-hero-meta"><span><strong>{union.villages.length}</strong> {locale === 'bn' ? 'যাচাইকৃত গ্রাম' : 'listed villages'}</span><span><ShieldCheck size={15} /> {locale === 'bn' ? 'তথ্য যাচাই চলছে' : 'Verification in progress'}</span></div>
            </div>
            <div className="union-hero-image"><ImageWithFallback src={union.image} source={union.imageSource} alt={locale === 'bn' ? union.name : union.nameEn} sizes="(max-width: 800px) 92vw, 48vw" /></div>
          </div>
        </section>
        <section className="village-section section-wrap">
          <div className="container">
            <div className="village-heading"><div><span className="eyebrow">{locale === 'bn' ? 'এই ইউনিয়নের গ্রামসমূহ / ০১' : 'Villages in this union / 01'}</span><h2>{locale === 'bn' ? <>গ্রামের <em>তথ্যভান্ডার।</em></> : <>Village <em>directory.</em></>}</h2></div><p>{locale === 'bn' ? 'সরকারি উৎসে যাচাই করা গ্রাম তথ্য এখানে দেখানো হবে।' : 'Village entries verified through public official sources.'}</p></div>
            <label className="village-search"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={locale === 'bn' ? 'গ্রাম খুঁজুন' : 'Search village'} /></label>
            {villages.length ? (
              <div className="village-grid">
                <AnimatePresence mode="popLayout">
                  {villages.map((village) => (
                    <motion.article className="village-card" key={village.id} layout initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                      <div className="village-card-image"><ImageWithFallback src={village.image} source={village.imageSource} alt={village.name} sizes="(max-width: 700px) 90vw, 30vw" /></div>
                      <div className="village-card-body"><h3>{village.name}</h3><p><MapPin size={14} /> {locale === 'bn' ? union.name : union.nameEn}</p>{village.googleMapsUrl && <a className="card-link" href={village.googleMapsUrl} target="_blank" rel="noreferrer">{locale === 'bn' ? 'Google Maps-এ দেখুন' : 'View on Google Maps'} <ExternalLink size={14} /></a>}<small>{village.source}</small></div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <div className="village-empty"><ShieldCheck size={27} /><h3>{locale === 'bn' ? 'আরও গ্রামের তথ্য যাচাই করা হচ্ছে' : 'More village details are being verified'}</h3><p>{locale === 'bn' ? 'Official village list পাওয়া গেলে যুক্ত হবে।' : 'Verified official village entries will be added here.'}</p><a href={unionSourceUrl} target="_blank" rel="noreferrer">{locale === 'bn' ? 'তথ্যের উৎস দেখুন' : 'View official source'} <ExternalLink size={14} /></a></div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export function getUnion(id: string) { return unionItems.find((union) => union.id === id); }
