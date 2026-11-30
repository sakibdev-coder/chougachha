import type { Metadata } from 'next';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { NewsSection } from '@/components/NewsSection';
import { localNewsItems } from '@/data/news';

export const metadata: Metadata = {
  title: 'চৌগাছার সংবাদ | আমার চৌগাছা',
  description: 'যশোর জেলার চৌগাছা উপজেলা এবং এলাকার সর্বশেষ সংবাদ ও উৎস।',
};

export default function NewsRoute() {
  return (
    <div className="site-shell news-page">
      <Navbar />
      <main><NewsSection limit={localNewsItems.length} /></main>
      <Footer />
    </div>
  );
}
