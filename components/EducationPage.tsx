'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, BookOpen, CheckCircle2, GraduationCap, MapPin, Phone, Search, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { educationItems, educationStats, type EducationType } from '@/data/education';
import { unionItems } from '@/data/unions';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { ImageWithFallback } from './ImageWithFallback';
import { useLocale } from './LocaleProvider';

const educationTypeEn: Record<EducationType, string> = {
  'প্রাথমিক বিদ্যালয়': 'Primary School',
  'মাধ্যমিক বিদ্যালয়': 'Secondary School',
  'কলেজ': 'College',
  'মাদ্রাসা': 'Madrasa',
  'কারিগরি শিক্ষা': 'Technical Education',
  'অন্যান্য': 'Other',
};

const categories: Array<'সব' | EducationType> = ['সব', 'প্রাথমিক বিদ্যালয়', 'মাধ্যমিক বিদ্যালয়', 'কলেজ', 'মাদ্রাসা', 'কারিগরি শিক্ষা', 'অন্যান্য'];

export function EducationPage() {
  const { locale } = useLocale();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'সব' | EducationType>('সব');
  const [unionFilter, setUnionFilter] = useState('সব');
  const [sort, setSort] = useState<'name' | 'type'>('name');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filteredItems = useMemo(() => educationItems.filter((item) => {
    const matchesCategory = category === 'সব' || item.type === category;
    const matchesUnion = unionFilter === 'সব' || item.union === unionFilter;
    const searchable = `${item.name} ${item.banglaName} ${item.type} ${item.union ?? ''} ${item.address ?? ''}`.toLocaleLowerCase();
    return matchesCategory && matchesUnion && searchable.includes(query.toLocaleLowerCase());
  }), [category, query, unionFilter]);

  const sortedItems = useMemo(() => [...filteredItems].sort((a, b) => {
    if (sort === 'type') return (locale === 'bn' ? a.type : educationTypeEn[a.type]).localeCompare(locale === 'bn' ? b.type : educationTypeEn[b.type], locale === 'bn' ? 'bn' : 'en');
    return (locale === 'bn' ? a.banglaName : a.name).localeCompare(locale === 'bn' ? b.banglaName : b.name, locale === 'bn' ? 'bn' : 'en');
  }), [filteredItems, sort, locale]);

  const selectedItem = educationItems.find((item) => item.id === selectedId);

  const displayName = (item: (typeof educationItems)[number]) => locale === 'bn' ? item.banglaName : item.name;
  const displayType = (type: EducationType) => locale === 'bn' ? type : educationTypeEn[type];
  const displayAddress = (address: string | null) => address ?? (locale === 'bn' ? 'ঠিকানা যাচাই করা হচ্ছে' : 'Address being verified');
  const displayPhone = (item: (typeof educationItems)[number]) => item.phone ?? item.mobile ?? (locale === 'bn' ? 'ফোন যাচাই করা হচ্ছে' : 'Phone being verified');

  return (
    <div className="site-shell education-page">
      <Navbar />
      <main>
        <section className="education-hero">
          <div className="container education-hero-grid">
            <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
              <Link className="back-link" href="/"><ArrowLeft size={15} /> {locale === 'bn' ? 'হোমে ফিরে যান' : 'Back to home'}</Link>
              <span className="eyebrow">{locale === 'bn' ? 'শিক্ষা ও প্রতিষ্ঠান / ডিরেক্টরি ০১' : 'Education / Directory 01'}</span>
              <h1>{locale === 'bn' ? <>শেখার জায়গা,<br /><em>গড়ার ভবিষ্যৎ।</em></> : <>Places to learn,<br /><em>paths to grow.</em></>}</h1>
              <p>{locale === 'bn' ? 'চৌগাছা উপজেলার শিক্ষা প্রতিষ্ঠানগুলোর তথ্য খোঁজা যায় এমন তথ্যভান্ডার।' : 'A searchable guide to educational institutions across Chougachha Upazila.'}</p>
              <div className="education-hero-stats"><span><strong>{educationItems.length}</strong><small>{locale === 'bn' ? 'ডেটা এন্ট্রি' : 'Institutions'}</small></span><span><strong>0{educationStats.length}</strong><small>{locale === 'bn' ? 'শিক্ষা তথ্য' : 'Education types'}</small></span><span><GraduationCap size={22} /></span></div>
            </motion.div>
            <motion.div className="education-hero-art" initial={{ opacity: 0, scale: .85, rotate: -5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .85, delay: .15 }}>
              <div className="edu-glow" /><div className="edu-book"><BookOpen size={90} strokeWidth={1.1} /><span>LEARN<br />GROW<br />RETURN</span></div>
              <div className="edu-float edu-float-one"><Sparkles size={15} /> {locale === 'bn' ? 'জ্ঞান' : 'Knowledge'}</div>
              <div className="edu-float edu-float-two">0{educationStats.length} <small>{locale === 'bn' ? 'তথ্যধারা' : 'Directories'}</small></div>
            </motion.div>
          </div>
        </section>

        <section className="education-directory section-wrap">
          <div className="container">
            <div className="education-heading">
              <div><span className="eyebrow">{locale === 'bn' ? 'প্রতিষ্ঠান খুঁজুন / ০২' : 'Find Institutions / 02'}</span><h2>{locale === 'bn' ? <>আপনার <em>প্রয়োজনের</em> তথ্য।</> : <>Find the right<br /><em>institution.</em></>}</h2></div>
              <p>{locale === 'bn' ? 'নাম, ধরন বা ইউনিয়ন দিয়ে প্রতিষ্ঠান খুঁজুন।' : 'Search by name, type or union.'}</p>
            </div>
            <div className="education-stat-strip">{educationStats.slice(0, 5).map((stat) => <div key={stat.label}><strong>{stat.value}</strong><span>{locale === 'bn' ? stat.label : stat.label.replace('সরকারি প্রাথমিক বিদ্যালয়', 'Government Primary Schools').replace('বে-সরকারি প্রাথমিক বিদ্যালয়', 'Non-government Primary Schools').replace('কমিউনিটি প্রাথমিক বিদ্যালয়', 'Community Primary Schools').replace('সহশিক্ষা উচ্চ বিদ্যালয়', 'Secondary Schools').replace('বালিকা উচ্চ বিদ্যালয়', 'Girls Secondary Schools')}</span><small>{stat.year}</small></div>)}</div>
            <div className="education-controls">
              <label className="education-search"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={locale === 'bn' ? 'প্রতিষ্ঠানের নাম বা এলাকা খুঁজুন' : 'Search institution or area'} /></label>
              <div className="filter-label"><SlidersHorizontal size={15} /> {locale === 'bn' ? 'Filter' : 'Filter'}</div>
              <div className="education-filters" role="group">
                {categories.map((item) => <button key={item} className={item === category ? 'filter-button active' : 'filter-button'} onClick={() => setCategory(item)} aria-pressed={item === category}>{item === 'সব' ? (locale === 'bn' ? 'সব' : 'All') : displayType(item)}</button>)}
              </div>
              <select className="directory-select" value={unionFilter} onChange={(event) => setUnionFilter(event.target.value)}>
                <option value="সব">{locale === 'bn' ? 'সব ইউনিয়ন' : 'All unions'}</option>
                {unionItems.map((union) => <option value={union.name} key={union.id}>{locale === 'bn' ? union.name : union.nameEn}</option>)}
              </select>
              <select className="directory-select" value={sort} onChange={(event) => setSort(event.target.value as 'name' | 'type')}>
                <option value="name">{locale === 'bn' ? 'নাম অনুযায়ী' : 'By name'}</option>
                <option value="type">{locale === 'bn' ? 'ধরন অনুযায়ী' : 'By type'}</option>
              </select>
            </div>
            <div className="education-result-line"><span><strong>{sortedItems.length}</strong> {locale === 'bn' ? 'টি প্রতিষ্ঠান' : 'institutions'}</span>{(query || category !== 'সব' || unionFilter !== 'সব') && <button onClick={() => { setQuery(''); setCategory('সব'); setUnionFilter('সব'); }}>{locale === 'bn' ? 'ফিল্টার মুছুন' : 'Clear filters'}</button>}</div>
            <div className="education-grid">
              <AnimatePresence mode="popLayout">
                {sortedItems.map((item, index) => (
                  <motion.article className="education-card" key={item.id} layout initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: .96 }} transition={{ duration: .28, delay: index * .04 }}>
                    <div className="education-image"><ImageWithFallback src={item.image} source={item.imageSource} alt={displayName(item)} sizes="(max-width: 700px) 90vw, (max-width: 1000px) 45vw, 30vw" /><span>{displayType(item.type)}</span></div>
                    <div className="education-card-body">
                      <div className="education-card-title"><h3>{displayName(item)}</h3>{item.eiin && <CheckCircle2 size={17} />}</div>
                      {item.eiin && <p className="education-location"><GraduationCap size={14} /> EIIN: {item.eiin}</p>}
                      <div className="education-info"><p><MapPin size={13} /> {displayAddress(item.address)}</p><p><Phone size={13} /> {displayPhone(item)}</p></div>
                      <div className="education-card-footer"><span className="data-status">{item.source}</span><button className="education-link" onClick={() => setSelectedId(item.id)}>{locale === 'bn' ? 'বিস্তারিত' : 'Details'} <ArrowUpRight size={15} /></button></div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
            {sortedItems.length === 0 && <div className="education-empty"><Search size={25} /><h3>{locale === 'bn' ? 'কোনো প্রতিষ্ঠান পাওয়া যায়নি' : 'No institutions found'}</h3><p>{locale === 'bn' ? 'অন্য নাম বা বিভাগ দিয়ে আবার চেষ্টা করুন।' : 'Try another name or category.'}</p></div>}
          </div>
        </section>

        {selectedItem && (
          <div className="details-overlay" role="dialog" aria-modal="true">
            <div className="details-modal">
              <button className="details-close" onClick={() => setSelectedId(null)} aria-label="Close"><X size={19} /></button>
              <span className="eyebrow">{displayType(selectedItem.type)}</span><h2>{displayName(selectedItem)}</h2>
              <p className="detail-lead">{locale === 'bn' ? selectedItem.description ?? 'বিস্তারিত তথ্য যাচাই করা হচ্ছে।' : selectedItem.description ?? 'Details are being verified.'}</p>
              <div className="modal-data"><span><b>{locale === 'bn' ? 'ইংরেজি নাম' : 'Bangla name'}</b>{locale === 'bn' ? selectedItem.name : selectedItem.banglaName}</span><span><b>EIIN</b>{selectedItem.eiin ?? (locale === 'bn' ? 'যাচাই করা হচ্ছে' : 'Being verified')}</span><span><b>{locale === 'bn' ? 'ঠিকানা' : 'Address'}</b>{displayAddress(selectedItem.address)}</span><span><b>{locale === 'bn' ? 'যোগাযোগ' : 'Contact'}</b>{displayPhone(selectedItem)}</span></div>
              <small>{selectedItem.source}</small>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
