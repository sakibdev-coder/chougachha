'use client';

import { ArrowUpRight, Search, X } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { educationItems } from '@/data/education';
import { emergencyItems } from '@/data/emergency';
import { hospitalItems } from '@/data/hospitals';
import { placeItems } from '@/data/places';
import { unionItems, verifiedVillages } from '@/data/unions';
import { localNewsItems } from '@/data/news';
import { liberationWarItems } from '@/data/site';
import { useLocale } from './LocaleProvider';

type SearchResult = { id: string; title: string; meta: string; href: string };

export function GlobalSearch() {
  const { locale } = useLocale();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const results = useMemo<SearchResult[]>(() => {
    if (!query.trim()) return [];
    const term = query.toLocaleLowerCase();
    return [
      ...unionItems
        .filter((item) => `${item.name} ${item.nameEn}`.toLocaleLowerCase().includes(term))
        .map((item) => ({
          id: item.id,
          title: locale === 'bn' ? item.name : item.nameEn,
          meta: locale === 'bn' ? 'ইউনিয়ন' : 'Union',
          href: `/unions/${item.id}`,
        })),
      ...verifiedVillages
        .filter((item) => `${item.name} ${item.unionName}`.toLocaleLowerCase().includes(term))
        .map((item) => ({
          id: item.id,
          title: item.name,
          meta: `${locale === 'bn' ? 'গ্রাম' : 'Village'} · ${item.unionName}`,
          href: `/villages/${item.id}`,
        })),
      ...educationItems
        .filter((item) => `${item.banglaName} ${item.name} ${item.type}`.toLocaleLowerCase().includes(term))
        .map((item) => ({
          id: item.id,
          title: locale === 'bn' ? item.banglaName : item.name,
          meta: `${locale === 'bn' ? 'শিক্ষা' : 'Education'} · ${item.type}`,
          href: '/education',
        })),
      ...hospitalItems
        .filter((item) => `${item.banglaName} ${item.nameEn} ${item.type} ${item.union ?? ''}`.toLocaleLowerCase().includes(term))
        .map((item) => ({
          id: item.id,
          title: locale === 'bn' ? item.banglaName : item.nameEn,
          meta: `${locale === 'bn' ? 'স্বাস্থ্যসেবা' : 'Healthcare'} · ${item.type}`,
          href: '/health',
        })),
      ...emergencyItems
        .filter((item) => `${item.label} ${item.value} ${item.description}`.toLocaleLowerCase().includes(term))
        .map((item) => ({
          id: item.id,
          title: `${item.label} (${item.value})`,
          meta: locale === 'bn' ? 'জরুরি সেবা' : 'Emergency',
          href: '/emergency',
        })),
      ...localNewsItems
        .filter((item) => `${item.title} ${item.summary}`.toLocaleLowerCase().includes(term))
        .map((item) => ({
          id: item.id,
          title: item.title,
          meta: `${locale === 'bn' ? 'সংবাদ' : 'News'} · ${item.source}`,
          href: '/news',
        })),
      ...placeItems
        .filter((item) => `${item.name} ${item.nameEn} ${item.union ?? ''}`.toLocaleLowerCase().includes(term))
        .map((item) => ({
          id: item.id,
          title: locale === 'bn' ? item.name : item.nameEn,
          meta: locale === 'bn' ? 'দর্শনীয় স্থান' : 'Attraction',
          href: '/places',
        })),
      ...liberationWarItems
        .filter((item) => `${item.titleBn} ${item.titleEn} ${item.dateBn}`.toLocaleLowerCase().includes(term))
        .map((item) => ({
          id: item.id,
          title: locale === 'bn' ? item.titleBn : item.titleEn,
          meta: locale === 'bn' ? 'মুক্তিযুদ্ধ ১৯৭১' : 'Liberation War 1971',
          href: '/liberation-war',
        })),
    ].slice(0, 10);
  }, [query, locale]);

  return (
    <>
      <button
        type="button"
        className="civic-icon-btn"
        onClick={() => setOpen(true)}
        aria-label={locale === 'bn' ? 'সার্চ খুলুন' : 'Open search'}
      >
        <Search size={17} />
      </button>
      {open && (
        <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Global search">
          <div className="search-modal">
            <div className="search-modal-head">
              <span className="civic-kicker">{locale === 'bn' ? 'সকল তথ্য একসাথে খুঁজুন' : 'Search All Civic Records'}</span>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setQuery('');
                }}
                aria-label="Close search"
              >
                <X size={19} />
              </button>
            </div>
            <label className="global-search-input">
              <Search size={19} />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={
                  locale === 'bn'
                    ? 'ইউনিয়ন, গ্রাম, স্কুল, হাসপাতাল, মুক্তিযুদ্ধ বা জরুরি নম্বর খুঁজুন'
                    : 'Search unions, villages, schools, hospitals, 1971 or emergency'
                }
              />
            </label>
            {query && (
              <div className="global-results">
                {results.length ? (
                  results.map((result) => (
                    <Link
                      href={result.href}
                      key={`${result.id}-${result.meta}`}
                      onClick={() => setOpen(false)}
                    >
                      <span>
                        <strong>{result.title}</strong>
                        <small>{result.meta}</small>
                      </span>
                      <ArrowUpRight size={16} />
                    </Link>
                  ))
                ) : (
                  <p>{locale === 'bn' ? 'কোনো ফলাফল পাওয়া যায়নি।' : 'No matching records found.'}</p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
