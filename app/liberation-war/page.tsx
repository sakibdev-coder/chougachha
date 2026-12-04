import type { Metadata } from 'next';
import { LiberationWarPage } from '@/components/LiberationWarPage';

export const metadata: Metadata = {
  title: 'মুক্তিযুদ্ধ ও বিজয় দিবস | আমার চৌগাছা',
  description: '৬ ডিসেম্বর চৌগাছা মুক্ত দিবস, গরীবপুরের যুদ্ধ এবং ১৯৭১ সালের মহান মুক্তিযুদ্ধের ঐতিহাসিক তথ্য।',
};

export default function LiberationWarRoute() {
  return <LiberationWarPage />;
}
