'use client';

import { CheckCircle2, ExternalLink, Mail, MapPin, Phone, Send } from 'lucide-react';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { unionSourceUrl } from '@/data/unions';
import { Footer } from './Footer';
import { useLocale } from './LocaleProvider';
import { Navbar } from './Navbar';

export function ContactPage() {
  const { locale } = useLocale();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setStatus('submitting');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });
      if (!response.ok) throw new Error('Failed');
      setStatus('sent');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="civic-shell">
      <Navbar />
      <main>
        <section className="info-hero contact-hero">
          <div className="container info-hero-grid">
            <div>
              <span className="eyebrow">{locale === 'bn' ? 'যোগাযোগ / নাগরিক সহায়তা' : 'Contact Us / Citizen Support'}</span>
              <h1>
                {locale === 'bn' ? (
                  <>চৌগাছার সঙ্গে<br /><em>যুক্ত থাকুন।</em></>
                ) : (
                  <>Stay connected<br /><em>with Chougachha.</em></>
                )}
              </h1>
              <p>
                {locale === 'bn'
                  ? 'স্থানীয় তথ্য সংযোজন, সংশোধন বা জরুরি কোনো পরামর্শ জানাতে নিচের ফর্ম বা সরকারি যোগাযোগের মাধ্যম ব্যবহার করুন।'
                  : 'Submit local information updates, corrections, or civic inquiries using the form or verified upazila contacts.'}
              </p>
            </div>
            <div className="info-hero-stamp">
              <Mail size={22} />
              <strong>{locale === 'bn' ? 'নাগরিক তথ্যকেন্দ্র' : 'Citizen Desk'}</strong>
              <span>{locale === 'bn' ? 'যাচাইকৃত তথ্য পাঠান' : 'Submit verified info'}</span>
            </div>
          </div>
        </section>

        <section className="civic-section">
          <div className="civic-container grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="civic-card">
                <span className="civic-kicker">{locale === 'bn' ? 'সরাসরি যোগাযোগ' : 'Direct Details'}</span>
                <h2 className="mt-3 text-2xl font-extrabold text-[var(--civic-text)]">
                  {locale === 'bn' ? 'কোথায় যোগাযোগ করবেন?' : 'Where to reach us?'}
                </h2>
                <div className="mt-5 flex flex-col gap-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="text-[var(--civic-green)] mt-0.5 shrink-0" />
                    <div>
                      <strong className="block text-[var(--civic-text)]">{locale === 'bn' ? 'অবস্থান' : 'Location'}</strong>
                      <span className="text-[var(--civic-muted)]">
                        {locale === 'bn' ? 'চৌগাছা উপজেলা সদর, যশোর-৭৪১০, বাংলাদেশ' : 'Chougachha Upazila Sadar, Jashore-7410, Bangladesh'}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone size={18} className="text-[var(--civic-green)] mt-0.5 shrink-0" />
                    <div>
                      <strong className="block text-[var(--civic-text)]">{locale === 'bn' ? 'জরুরি হেল্পলাইন' : 'Emergency Helpline'}</strong>
                      <Link href="/emergency" className="text-[var(--civic-green)] font-bold">
                        {locale === 'bn' ? 'সকল জরুরি নম্বর দেখুন →' : 'View all emergency numbers →'}
                      </Link>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ExternalLink size={18} className="text-[var(--civic-green)] mt-0.5 shrink-0" />
                    <div>
                      <strong className="block text-[var(--civic-text)]">{locale === 'bn' ? 'সরকারি ওয়েব পোর্টাল' : 'Official Portal'}</strong>
                      <a href={unionSourceUrl} target="_blank" rel="noreferrer" className="text-[var(--civic-green)] font-bold">
                        chougachha.jessore.gov.bd
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 civic-card">
              <span className="civic-kicker">{locale === 'bn' ? 'বার্তা পাঠান' : 'Send Message'}</span>
              <h3 className="mt-2 text-xl font-extrabold text-[var(--civic-text)]">
                {locale === 'bn' ? 'তথ্য সংযোজন বা সংশোধনের অনুরোধ' : 'Submit an Update or Inquiry'}
              </h3>

              <form onSubmit={handleSubmit} className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 text-xs font-bold text-[var(--civic-text)]">
                  <span>{locale === 'bn' ? 'আপনার নাম *' : 'Your Name *'}</span>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={locale === 'bn' ? 'যেমন: মো. রাশেদ হাসান' : 'Full name'}
                    className="rounded-lg border border-[var(--civic-border)] bg-[var(--civic-bg)] px-3 py-2.5 text-sm font-normal outline-none focus:border-[var(--civic-green)]"
                  />
                </label>
                <label className="flex flex-col gap-1.5 text-xs font-bold text-[var(--civic-text)]">
                  <span>{locale === 'bn' ? 'ইমেইল / মোবাইল' : 'Email or Phone'}</span>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com / 017..."
                    className="rounded-lg border border-[var(--civic-border)] bg-[var(--civic-bg)] px-3 py-2.5 text-sm font-normal outline-none focus:border-[var(--civic-green)]"
                  />
                </label>
                <label className="flex flex-col gap-1.5 text-xs font-bold text-[var(--civic-text)] sm:col-span-2">
                  <span>{locale === 'bn' ? 'বিষয়' : 'Subject'}</span>
                  <input
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={locale === 'bn' ? 'যেমন: স্কুল বা গ্রামের তথ্য সংশোধন' : 'e.g., School or village info update'}
                    className="rounded-lg border border-[var(--civic-border)] bg-[var(--civic-bg)] px-3 py-2.5 text-sm font-normal outline-none focus:border-[var(--civic-green)]"
                  />
                </label>
                <label className="flex flex-col gap-1.5 text-xs font-bold text-[var(--civic-text)] sm:col-span-2">
                  <span>{locale === 'bn' ? 'বিস্তারিত বার্তা *' : 'Message *'}</span>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={locale === 'bn' ? 'উৎসসহ আপনার তথ্য বা মতামত লিখুন...' : 'Write your message with source details...'}
                    className="rounded-lg border border-[var(--civic-border)] bg-[var(--civic-bg)] px-3 py-2.5 text-sm font-normal outline-none focus:border-[var(--civic-green)]"
                  />
                </label>

                <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="civic-btn-primary"
                  >
                    <Send size={15} />
                    {status === 'submitting'
                      ? locale === 'bn' ? 'পাঠানো হচ্ছে...' : 'Sending...'
                      : locale === 'bn' ? 'বার্তা পাঠান' : 'Submit Message'}
                  </button>

                  {status === 'sent' && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--civic-green)]">
                      <CheckCircle2 size={15} />
                      {locale === 'bn' ? 'আপনার বার্তা সফলভাবে গৃহীত হয়েছে।' : 'Your message has been received.'}
                    </span>
                  )}
                  {status === 'error' && (
                    <span className="text-xs font-bold text-[var(--civic-crimson)]">
                      {locale === 'bn' ? 'পাঠানো যায়নি, অনুগ্রহ করে আবার চেষ্টা করুন।' : 'Could not send message. Please try again.'}
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
