'use client';

import { Building2, CloudSun, Flame, Hospital, Phone, ShieldCheck, Users } from 'lucide-react';
import Image from 'next/image';
import { Mail, MapPin } from 'lucide-react';
import { emergencyItems } from '@/data/emergency';
import { SectionTitle } from './SectionTitle';
import { useLocale } from './LocaleProvider';

const icons = { phone: Phone, shield: ShieldCheck, flame: Flame, building: Building2, hospital: Hospital, users: Users, cloud: CloudSun };
export function EmergencySection() {
  const { locale } = useLocale();
  const emergencyEn: Record<string, { label: string; description: string; address?: string }> = {
    national: { label: 'National Emergency Service', description: 'Police, Fire Service and Ambulance' },
    fire: { label: 'Chougachha Fire Station', description: 'Fire, accidents and urgent rescue', address: 'Chougachha, Jashore' },
    'health-complex': { label: 'Chougachha Upazila Health Complex', description: '24-hour emergency healthcare and laboratory support', address: 'Chougachha Municipal area, Jashore' },
    police: { label: 'Chougachha Police Station', description: 'Police emergency and office contact', address: 'Chougachha Police Station, Jashore' },
    ambulance: { label: 'Ambulance Service', description: 'Ambulance through the national emergency response system' },
    'women-children': { label: 'Women and Child Support', description: 'Prevention of violence against women and children', address: 'Upazila Women Affairs Office, Chougachha' },
    'child-help': { label: 'Child Helpline', description: 'Child protection and safety support' },
    disaster: { label: 'Disaster Helpline', description: 'Disaster alerts and assistance' },
    health: { label: 'Health Hotline', description: 'Doctor advice, healthcare and ambulance support' },
    'gov-service': { label: 'Government Information and Services', description: 'Government information and general assistance' },
    blood: { label: 'Blood Donation Support', description: 'Bangladesh Red Crescent blood donation helpline' },
    admin: { label: 'Chougachha Upazila Administration', description: 'Upazila Executive Officer office', address: 'Chougachha, Jashore' },
    'info-center': { label: 'Chougachha Information Centre', description: 'Government information service centre', address: 'Chougachha Upazila Complex, Jashore' },
  };
  return (
    <section className="section-wrap emergency-section emergency-directory" id="contact">
      <div className="container">
        <SectionTitle
          eyebrow={locale === 'bn' ? 'জরুরি যোগাযোগ / ০৮' : 'Emergency Contacts / 08'}
          title={locale === 'bn' ? <>প্রয়োজনের তথ্য,<br /><em>সঠিকভাবে।</em></> : <>Essential contacts,<br /><em>when they matter.</em></>}
        >
          {locale === 'bn'
            ? 'জরুরি মুহূর্তে দ্রুত যোগাযোগের জন্য যাচাইকৃত সেবা নম্বরগুলো এক জায়গায়।'
            : 'Quick access to local emergency, health and public service contacts.'}
        </SectionTitle>
        <div className="emergency-grid">
          {emergencyItems.map((item) => {
            const Icon = icons[item.icon];
            return (
              <article className="emergency-card" key={item.id}>
                <div className="emergency-card-head">
                  {item.image
                    ? <Image src={item.image} alt="" width={72} height={72} />
                    : <Icon size={23} />}
                </div>
                <strong>{locale === 'bn' ? item.label : emergencyEn[item.id]?.label ?? item.label}</strong>
                <span>{locale === 'bn' ? item.description : emergencyEn[item.id]?.description ?? item.description}</span>
                <a className="emergency-primary-number" href={`tel:${item.value.replace(/[^\d+]/g, '')}`}>{item.value}</a>
                {item.address && <small className="emergency-address"><MapPin size={12} /> {item.address}</small>}
                {item.phone?.slice(1).map((phone) => (
                  <a className="emergency-secondary-number" href={`tel:${phone.replace(/[^\d+]/g, '')}`} key={phone}>{phone}</a>
                ))}
                {item.email && (
                  <a className="emergency-email" href={`mailto:${item.email}`}>
                    <Mail size={12} /> {item.email}
                  </a>
                )}
                <small className="emergency-source">{item.source}</small>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

