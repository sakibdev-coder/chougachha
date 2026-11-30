'use client';

import { ExternalLink, MapPin } from 'lucide-react';
import { placeItems } from '@/data/places';
import { SectionTitle } from './SectionTitle';
import { GlassCard } from './GlassCard';
import { ImageWithFallback } from './ImageWithFallback';
import { useLocale } from './LocaleProvider';

export function PlacesSection() {
  const { locale } = useLocale();
  return (
    <section className="section-wrap places-section" id="places">
      <div className="container">
        <SectionTitle
          eyebrow={locale === 'bn' ? 'গুরুত্বপূর্ণ স্থান / ০৫' : 'Places of Interest / 05'}
          title={locale === 'bn' ? <>চৌগাছাকে <em>চেনা যাক।</em></> : <>Explore <em>Chougachha.</em></>}
        >
          {locale === 'bn'
            ? 'প্রকাশ্য তথ্যসূত্রে থাকা স্থানগুলোর সংক্ষিপ্ত পরিচয়। ছবি ও map link স্থানীয়ভাবে যাচাই করে যুক্ত করা হচ্ছে।'
            : 'A guide to places documented in public sources, with photographs and map links being verified locally.'}
        </SectionTitle>
        <div className="places-grid">
          {placeItems.map((place, index) => (
            <GlassCard key={place.id} className={index === 0 ? 'featured-place' : ''}>
              <div className="card-image"><ImageWithFallback src={place.image} source={place.imageSource} alt={locale === 'bn' ? place.name : place.nameEn} sizes="(max-width: 700px) 90vw, 38vw" /></div>
              <div className="card-body">
                <span className="category-label">0{index + 1} / {locale === 'bn' ? 'দর্শনীয় স্থান' : 'Place'}</span>
                <h3>{locale === 'bn' ? place.name : place.nameEn}</h3>
                <p>{locale === 'bn' ? place.description ?? 'বিস্তারিত তথ্য যাচাই করা হচ্ছে' : place.descriptionEn ?? 'Details are being verified.'}</p>
                <p><MapPin size={14} /> {locale === 'bn' ? place.address ?? place.union ?? 'ঠিকানা যাচাই করা হচ্ছে' : place.address ?? place.unionEn ?? 'Address being verified'}</p>
                <span className="card-link disabled-link">Google Maps <ExternalLink size={14} /></span>
                <small className="pending-label">{place.source}</small>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

