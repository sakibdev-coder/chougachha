'use client';

import Image from 'next/image';
import { ArrowUpRight, CalendarDays } from 'lucide-react';
import { localNewsItems } from '@/data/news';
import { useLocale } from './LocaleProvider';

export function NewsSection({ limit = 3 }: { limit?: number }) {
  const { locale } = useLocale();
  return (
    <section className="news-section section-wrap" id="news">
      <div className="container">
        <div className="news-section-heading">
          <div>
            <span className="eyebrow">{locale === 'bn' ? 'চৌগাছার খবর / ০৩' : 'Chougachha News / 03'}</span>
            <h2>{locale === 'bn' ? <>পথের খবর,<br /><em>দিনের শেষে।</em></> : <>Local stories,<br /><em>updated regularly.</em></>}</h2>
          </div>
          <a className="news-all-link" href="/news">{locale === 'bn' ? 'সর্বশেষ সংবাদ' : 'Latest news'} <ArrowUpRight size={16} /></a>
        </div>
        <div className="news-grid">
          {localNewsItems.slice(0, limit).map((item, index) => (
            <article className={index === 0 ? 'news-card news-card-featured' : 'news-card'} key={item.id}>
              <a href={item.href} target="_blank" rel="noreferrer" aria-label={item.title}>
                <div className="news-card-image">
                  <Image src={item.image} alt="" fill sizes={index === 0 ? '(max-width: 800px) 92vw, 58vw' : '(max-width: 800px) 92vw, 28vw'} />
                  <span>{item.source}</span>
                </div>
                <div className="news-card-body">
                  <div className="news-date"><CalendarDays size={13} /> {item.date}</div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <span className="news-read">{locale === 'bn' ? 'বিস্তারিত পড়ুন' : 'Read more'} <ArrowUpRight size={14} /></span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

