import { AboutChowgacha } from '@/components/AboutChowgacha';
import { BackToTop } from '@/components/BackToTop';
import { EmergencySection } from '@/components/EmergencySection';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { HomePreviews } from '@/components/HomePreviews';
import { Navbar } from '@/components/Navbar';
import { NewsSection } from '@/components/NewsSection';

export default function Home() {
  return (
    <div className="civic-shell">
      <Navbar />
      <main>
        <Hero />
        <HomePreviews />
        <AboutChowgacha />
        <EmergencySection />
        <NewsSection />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
