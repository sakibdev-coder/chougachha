'use client';

import { ArrowUpRight, Landmark, MapPin, Search } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { unionItems } from '@/data/unions';
import { ImageWithFallback } from './ImageWithFallback';
import { useLocale } from './LocaleProvider';

export function UnionSection() {
  const [query, setQuery] = useState('');
  const { locale } = useLocale();
  const villageCount = unionItems.reduce((total, union) => total + union.villages.length, 0);
  const filteredUnions = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    if (!term) return unionItems;
    return unionItems.filter((union) =>
      `${union.name} ${union.nameEn} ${union.unionNo}`.toLocaleLowerCase().includes(term),
    );
  }, [query]);

  return (
    <section className="union-section" id="unions">
      <div className="union-directory-hero">
        <div className="container union-directory-hero-grid">
          <div>
            <span className="union-kicker">{locale === 'bn' ? 'ইউনিয়ন ডিরেক্টরি / ১১টি এলাকা' : 'Union Directory / 11 wards'}</span>
            <h1>{locale === 'bn' ? <>চৌগাছার সব<br /><em>ইউনিয়ন পরিচিতি</em></> : <>Explore every union<br />of <em>Chougachha</em></>}</h1>
            <p>{locale === 'bn' ? 'ইউনিয়ন, গ্রাম ও উপজেলার পরিচিত এলাকা সম্পর্কে জানুন।' : 'Discover local unions, villages and community areas across the upazila.'}</p>
          </div>
          <div className="union-hero-stats" aria-label="Directory summary">
            <div><strong>{unionItems.length}</strong><span>{locale === 'bn' ? 'ইউনিয়ন' : 'Unions'}</span></div>
            <div><strong>{villageCount}</strong><span>{locale === 'bn' ? 'গ্রাম' : 'Villages'}</span></div>
          </div>
        </div>
      </div>

      <div className="container union-directory-content">
        <div className="union-map-layout">
          <div className="union-map-card">
            <iframe
              title="Interactive map of Chougachha"
              src="https://www.openstreetmap.org/export/embed.html?bbox=89.1767%2C23.1984%2C89.2862%2C23.2882&amp;layer=mapnik&amp;marker=23.2432%2C89.2314"
              loading="lazy"
            />
            <div className="union-map-location"><MapPin size={16} /> Chougachha, Jashore</div>
          </div>
          <div className="union-directory-intro">
            <span className="union-kicker">{locale === 'bn' ? '১১টি ইউনিয়ন' : 'The 11 unions'}</span>
            <h2>{locale === 'bn' ? <>আপনার<br /><em>এলাকা খুঁজুন</em></> : <>Find your<br /><em>community</em></>}</h2>
            <p>{locale === 'bn' ? 'সম্পূর্ণ ইউনিয়ন ডিরেক্টরি থেকে যেকোনো ইউনিয়ন খুলে গ্রামগুলো দেখুন।' : 'Browse the complete union directory and open any union to explore its villages.'}</p>
            <label className="union-search">
              <Search size={18} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={locale === 'bn' ? 'ইউনিয়ন খুঁজুন' : 'Search union'}
                aria-label={locale === 'bn' ? 'ইউনিয়ন খুঁজুন' : 'Search union'}
              />
            </label>
          </div>
        </div>

        <div className="union-grid">
          {filteredUnions.map((union) => (
            <article className="union-card" key={union.id}>
              <Link className="union-card-link" href={`/unions/${union.id}`}>
                <div className="union-card-image">
                  <ImageWithFallback src={union.image} source={union.imageSource} alt={`${locale === 'bn' ? union.name : union.nameEn} representative view`} sizes="(max-width: 700px) 90vw, 25vw" />
                </div>
                <div className="union-card-body">
                  <span className="union-number">{locale === 'bn' ? `ইউনিয়ন ${union.unionNo}` : `Union ${union.unionNo}`}</span>
                  <div className="union-card-title">
                    <Landmark size={19} />
                    <strong>{locale === 'bn' ? union.name : union.nameEn}</strong>
                  </div>
                  <div className="union-card-footer">
                    <small>{locale === 'bn' ? `${union.villages.length}টি গ্রাম` : `${union.villages.length} villages`}</small>
                    <ArrowUpRight className="union-arrow" size={18} />
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
