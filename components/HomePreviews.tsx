'use client';

import { ArrowUpRight, Flame, GraduationCap, Hospital, MapPinned } from 'lucide-react';
import Link from 'next/link';
import { educationItems } from '@/data/education';
import { emergencyItems } from '@/data/emergency';
import { hospitalItems } from '@/data/hospitals';
import { unionItems } from '@/data/unions';
import { useLocale } from './LocaleProvider';

const previews = [
  { key: 'education', label: 'শিক্ষা', title: 'শিক্ষা প্রতিষ্ঠান', description: 'স্কুল, কলেজ ও অন্যান্য শিক্ষা প্রতিষ্ঠানের তথ্য দেখুন।', count: educationItems.length, href: '/education', icon: GraduationCap, items: educationItems.slice(0, 3).map((item) => item.banglaName) },
  { key: 'health', label: 'স্বাস্থ্য', title: 'স্বাস্থ্যসেবা', description: 'হাসপাতাল, স্বাস্থ্যকেন্দ্র ও চিকিৎসা সেবার তালিকা।', count: hospitalItems.length, href: '/health', icon: Hospital, items: hospitalItems.slice(0, 3).map((item) => item.name) },
  { key: 'emergency', label: 'জরুরি', title: 'জরুরি যোগাযোগ', description: 'প্রয়োজনের সময়ে যাচাইকৃত জরুরি নম্বরগুলো এক জায়গায়।', count: emergencyItems.length, href: '/emergency', icon: Flame, items: emergencyItems.slice(0, 3).map((item) => `${item.label} · ${item.value}`) },
];

export function HomePreviews() {
  const { locale } = useLocale();
  return (
    <section className="home-previews section-wrap">
      <div className="container">
        <div className="home-preview-heading">
          <div>
            <span className="eyebrow">{locale === 'bn' ? 'চৌগাছা গাইড / ০২' : 'Chougachha Guide / 02'}</span>
            <h2>{locale === 'bn' ? <>আপনার প্রয়োজন,<br /><em>এক জায়গায়।</em></> : <>Everything you need,<br /><em>in one place.</em></>}</h2>
          </div>
          <p>{locale === 'bn' ? 'ঘুরতে, পড়াশোনা করতে বা সেবা নিতে—যে তথ্যটি চান সেটিই খুঁজে নিন।' : 'Find places, education, healthcare and essential local services quickly.'}</p>
        </div>
        <div className="union-preview-strip">
          <div><MapPinned size={21} /><span className="eyebrow">{locale === 'bn' ? 'ইউনিয়ন ডিরেক্টরি' : 'Union Directory'}</span><h3>{locale === 'bn' ? `${unionItems.length}টি ইউনিয়ন` : `${unionItems.length} unions`}</h3><p>{unionItems.slice(0, 3).map((union) => locale === 'bn' ? union.name : union.nameEn).join(' · ')}</p></div>
          <Link className="button ghost-button" href="/unions">{locale === 'bn' ? 'ইউনিয়ন ঘুরে দেখুন' : 'Explore unions'} <ArrowUpRight size={16} /></Link>
        </div>
        <div className="home-preview-grid">
          {previews.map((preview) => {
            const Icon = preview.icon;
            const isEducation = preview.key === 'education';
            const isHealth = preview.key === 'health';
            const label = locale === 'bn' ? preview.label : isEducation ? 'Education' : isHealth ? 'Health' : 'Emergency';
            const title = locale === 'bn' ? preview.title : isEducation ? 'Education Institutions' : isHealth ? 'Healthcare' : 'Emergency Contacts';
            const description = locale === 'bn' ? preview.description : isEducation ? 'Explore schools, colleges and training institutes.' : isHealth ? 'Find hospitals and local healthcare facilities.' : 'Quick access to verified local emergency contacts.';
            return (
              <article className="home-preview-card" key={preview.key}>
                <div className="home-preview-card-top"><Icon size={22} /><span>{String(preview.count).padStart(2, '0')} {locale === 'bn' ? 'তথ্য' : 'entries'}</span></div>
                <span className="eyebrow">{label}</span><h3>{title}</h3><p>{description}</p>
                <ul>{preview.items.map((item) => <li key={item}>{item}</li>)}</ul>
                <Link className="card-link" href={preview.href}>{locale === 'bn' ? 'তালিকা দেখুন' : 'View directory'} <ArrowUpRight size={15} /></Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

