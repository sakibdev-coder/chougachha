'use client';

import { Building2, Map, Users } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { SectionTitle } from './SectionTitle';
import { useLocale } from './LocaleProvider';

export function AboutChowgacha() {
  const { locale } = useLocale();
  return (
    <section className="section-wrap about-modern" id="about">
      <div className="container">
        <SectionTitle
          eyebrow={locale === 'bn' ? 'চৌগাছা পরিচিতি / ০১' : 'About Chougachha / 01'}
          title={locale === 'bn' ? <>মাটির গল্পে গড়া<br /><em>একটি জীবন্ত উপজেলা।</em></> : <>A living upazila<br /><em>shaped by its land.</em></>}
        >
          {locale === 'bn'
            ? 'নদী ও কৃষিপ্রধান এই জনপদটির মানুষ, ইতিহাস ও সেবাকে একটি সুন্দর এবং বিশ্বাসযোগ্য তথ্যভান্ডারে সাজানোর উদ্যোগ।'
            : 'A curated guide to the people, history and essential services of this river and agriculture region.'}
        </SectionTitle>
        <div className="about-cards">
          <GlassCard><Map className="card-icon" /><strong>{locale === 'bn' ? 'যশোরের দক্ষিণাঞ্চল' : 'Southwestern Jashore'}</strong><p>{locale === 'bn' ? 'যশোর জেলার একটি পরিচিত ও প্রাণবন্ত উপজেলা।' : 'A familiar and vibrant upazila in Jashore District.'}</p></GlassCard>
          <GlassCard><Users className="card-icon" /><strong>{locale === 'bn' ? 'মানুষের অভিজ্ঞতা' : 'People and stories'}</strong><p>{locale === 'bn' ? 'প্রতিটি ইউনিয়ন ও গ্রামের নিজস্ব ইতিহাস, স্মৃতি ও জীবনযাত্রা।' : 'Distinct histories, memories and ways of life across every union and village.'}</p></GlassCard>
          <GlassCard><Building2 className="card-icon" /><strong>{locale === 'bn' ? 'নিশ্চিত পথনির্দেশ' : 'Clear local guidance'}</strong><p>{locale === 'bn' ? 'শিক্ষা, সেবা, যোগাযোগ ও দর্শনীয় স্থানের সহজ পরিচিতি।' : 'Simple guidance for education, services, contacts and places to visit.'}</p></GlassCard>
        </div>
      </div>
    </section>
  );
}

