export type LocalNewsItem = {
  id: string;
  title: string;
  summary: string;
  date: string;
  source: string;
  href: string;
  image: string;
};

export const localNewsItems: LocalNewsItem[] = [
  {
    id: 'chaugachha-budget',
    title: 'চৌগাছা পৌরসভার বাজেট ঘোষণা',
    summary: '২০২৬-২৭ অর্থবছরের পৌর বাজেট ঘোষণা এবং স্থানীয় উন্নয়ন ও নাগরিক সেবার পরিকল্পনা।',
    date: '২৯ জুন ২০২৬',
    source: 'আমার দেশ',
    href: 'https://www.dailyamardesh.com/topic/%E0%A6%9A%E0%A7%8C%E0%A6%97%E0%A6%BE%E0%A6%9B%E0%A6%BE',
    image: '/images/gallery/chougachha-town.jpg',
  },
  {
    id: 'chaugachha-health',
    title: 'জনবল সংকটে চৌগাছা হাসপাতালের স্বাস্থ্যসেবা',
    summary: 'জনবল সংকটের প্রেক্ষিতে উপজেলা স্বাস্থ্য কমপ্লেক্সের সেবা ও উন্নয়ন নিয়ে সংবাদ প্রতিবেদন।',
    date: '৩০ এপ্রিল ২০২৬',
    source: 'আমার দেশ',
    href: 'https://www.dailyamardesh.com/topic/%E0%A6%9A%E0%A7%8C%E0%A6%97%E0%A6%BE%E0%A6%9B%E0%A6%BE',
    image: '/images/hospitals/chougachha-health.jpg',
  },
  {
    id: 'chaugachha-potol',
    title: 'চৌগাছার পটল যাচ্ছে বিদেশে',
    summary: 'স্থানীয় কৃষি উৎপাদন ও সম্ভাব্য বড় হারে বিক্রির খবর।',
    date: '২৭ এপ্রিল ২০২৬',
    source: 'আমার দেশ',
    href: 'https://www.dailyamardesh.com/topic/%E0%A6%9A%E0%A7%8C%E0%A6%97%E0%A6%BE%E0%A6%9B%E0%A6%BE',
    image: '/images/places/ber-gobindapur-baor.jpg',
  },
  {
    id: 'chaugachha-education',
    title: 'চৌগাছায় শিক্ষা ও বিজ্ঞান মেলায় শিক্ষার্থীদের উদ্ভাবন',
    summary: 'উপজেলা মাধ্যমিক শিক্ষা অফিসের আয়োজিত বিজ্ঞান ও উদ্ভাবনী প্রকল্প প্রদর্শনী।',
    date: '২৬ জুন ২০২৬',
    source: 'দৈনিক এদিন',
    href: 'https://dailyadin.com/country/khulna/jashore/chowgacha',
    image: '/images/education/chougachha-shahadat.jpg',
  },
];

