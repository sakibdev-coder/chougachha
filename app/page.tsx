import { AboutChowgacha } from '@/components/AboutChowgacha';
import { BackToTop } from '@/components/BackToTop';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { HomePreviews } from '@/components/HomePreviews';
import { Navbar } from '@/components/Navbar';
import { NewsSection } from '@/components/NewsSection';
import { EmergencySection } from '@/components/EmergencySection';

export default function Home() {
  return <div className="site-shell modern-site"><Navbar /><main><Hero /><AboutChowgacha /><HomePreviews /><EmergencySection /><NewsSection /></main><Footer /><BackToTop /></div>;
}
