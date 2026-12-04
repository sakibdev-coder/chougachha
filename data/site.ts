export type BannerItem = {
  id: string;
  titleBn: string;
  titleEn: string;
  subtitleBn: string;
  subtitleEn: string;
  badgeBn: string;
  badgeEn: string;
  ctaLabelBn: string;
  ctaLabelEn: string;
  ctaHref: string;
  image: string;
  active: boolean;
  order: number;
};

export type SeoSettings = {
  id: string;
  siteTitleBn: string;
  siteTitleEn: string;
  taglineBn: string;
  taglineEn: string;
  metaDescriptionBn: string;
  metaDescriptionEn: string;
  keywords: string;
  ogImage: string;
  contactEmail: string;
  contactPhone: string;
  addressBn: string;
  addressEn: string;
};

export type LiberationItem = {
  id: string;
  dateBn: string;
  dateEn: string;
  titleBn: string;
  titleEn: string;
  summaryBn: string;
  summaryEn: string;
  detailBn: string;
  detailEn: string;
  locationBn: string;
  locationEn: string;
  sector: string;
  source: string;
};

export const defaultBanners: BannerItem[] = [
  {
    id: 'banner-chougachha-civic',
    titleBn: 'মাটি, মানুষ ও ঐতিহ্যের ভূমি — আমার চৌগাছা',
    titleEn: 'Soil, People & Heritage — Amar Chougachha',
    subtitleBn: 'যশোরের চৌগাছা উপজেলার ১১টি ইউনিয়ন, ১৫৪টি গ্রাম, শিক্ষা, স্বাস্থ্য ও জরুরি সেবার একক ডিজিটাল পোর্টাল।',
    subtitleEn: 'Unified civic information portal for 11 unions, 154 villages, education, healthcare and emergency services of Chougachha.',
    badgeBn: 'উপজেলা নাগরিক পোর্টাল',
    badgeEn: 'Upazila Civic Portal',
    ctaLabelBn: 'ইউনিয়ন ও গ্রাম দেখুন',
    ctaLabelEn: 'Explore Unions & Villages',
    ctaHref: '/unions',
    image: '/images/home/chougachha-evening-v2.jpeg',
    active: true,
    order: 1,
  },
  {
    id: 'banner-liberation-1971',
    titleBn: '৬ ডিসেম্বর ১৯৭১ — চৌগাছা মুক্ত দিবস',
    titleEn: '6 December 1971 — Chougachha Liberation Day',
    subtitleBn: 'মহান মুক্তিযুদ্ধে সীমান্তবর্তী চৌগাছার বীরত্বগাথা, গরীবপুর যুদ্ধ ও ঐতিহাসিক স্মৃতিকথা।',
    subtitleEn: 'Honoring the heroism of Chougachha, the Battle of Garibpur, and the liberation of 6 December 1971.',
    badgeBn: 'মুক্তিযুদ্ধ ও বিজয় দিবস',
    badgeEn: 'Liberation War & Victory Day',
    ctaLabelBn: 'মুক্তিযুদ্ধের ইতিহাস পড়ুন',
    ctaLabelEn: 'Read 1971 Archive',
    ctaHref: '/liberation-war',
    image: '/images/education/chougachha-shahadat-war.jpg',
    active: true,
    order: 2,
  },
  {
    id: 'banner-kopotakkho-heritage',
    titleBn: 'কপোতাক্ষ নদ, কাটগড়া বাওড় ও দর্শনীয় স্থান',
    titleEn: 'Kapotakkho River, Katgara Baor & Attractions',
    subtitleBn: 'চৌগাছার প্রাকৃতিক সৌন্দর্য, নদী, বাওড় এবং ঐতিহাসিক নিদর্শনের যাচাইকৃত নির্দেশিকা।',
    subtitleEn: 'Explore the rivers, oxbow lakes, heritage landmarks and local culture across Chougachha.',
    badgeBn: 'পর্যটন ও দর্শনীয় স্থান',
    badgeEn: 'Tourism & Attractions',
    ctaLabelBn: 'দর্শনীয় স্থান দেখুন',
    ctaLabelEn: 'Explore Attractions',
    ctaHref: '/places',
    image: '/images/places/kopotakkho-river.jpg',
    active: true,
    order: 3,
  },
];

export const defaultSeoSettings: SeoSettings = {
  id: 'default-seo',
  siteTitleBn: 'আমার চৌগাছা | মাটি, মানুষ ও ঐতিহ্যের ভূমি',
  siteTitleEn: 'Amar Chougachha | Civic & Heritage Portal, Jashore',
  taglineBn: 'মাটি, মানুষ ও ঐতিহ্যের ভূমি',
  taglineEn: 'Land of Soil, People & Heritage',
  metaDescriptionBn: 'চৌগাছা উপজেলার ১১টি ইউনিয়ন, ১৫৪টি গ্রাম, শিক্ষা প্রতিষ্ঠান, হাসপাতাল, মুক্তিযুদ্ধের ইতিহাস, দর্শনীয় স্থান, সংবাদ ও জরুরি যোগাযোগের সম্পূর্ণ তথ্যভান্ডার।',
  metaDescriptionEn: 'Complete civic directory of Chougachha Upazila, Jashore: 11 unions, 154 villages, education, healthcare, 1971 liberation history, attractions, news and emergency contacts.',
  keywords: 'চৌগাছা, আমার চৌগাছা, Chougachha, Jashore, যশোর, ইউনিয়ন, গ্রাম, শিক্ষা, হাসপাতাল, মুক্তিযুদ্ধ, জরুরি সেবা',
  ogImage: '/images/home/chougachha-evening-v2.jpeg',
  contactEmail: 'info@amarchougachha.local',
  contactPhone: '0422456600',
  addressBn: 'চৌগাছা উপজেলা সদর, যশোর-৭৪১০, বাংলাদেশ',
  addressEn: 'Chougachha Upazila Sadar, Jashore-7410, Bangladesh',
};

export const liberationWarItems: LiberationItem[] = [
  {
    id: 'battle-of-garibpur-1971',
    dateBn: '২০–২১ নভেম্বর ১৯৭১',
    dateEn: '20–21 November 1971',
    titleBn: 'গরীবপুরের ঐতিহাসিক সম্মুখযুদ্ধ',
    titleEn: 'The Historic Battle of Garibpur',
    summaryBn: 'সিংহঝুলী ইউনিয়নের গরীবপুর এলাকায় মুক্তিযুদ্ধের অন্যতম গুরুত্বপূর্ণ ট্যাংক ও সম্মুখযুদ্ধ সংঘটিত হয়।',
    summaryEn: 'A decisive battle of the 1971 Liberation War took place at Garibpur in Singhajhuli Union, opening the advance toward Jashore.',
    detailBn: '১৯৭১ সালের নভেম্বর মাসে সীমান্তবর্তী চৌগাছার গরীবপুর-জগন্নাথপুর এলাকায় মুক্তিবাহিনী ও মিত্রবাহিনী তীব্র প্রতিরোধ গড়ে তোলে। এই যুদ্ধ যশোর অঞ্চলের চূড়ান্ত বিজয়ের পথ প্রশস্ত করে।',
    detailEn: 'In November 1971, allied and freedom fighter forces held strategic ground around Garibpur and Jagannathpur in Chougachha, paving the way for the liberation of Jashore.',
    locationBn: 'গরীবপুর, সিংহঝুলী ইউনিয়ন, চৌগাছা',
    locationEn: 'Garibpur, Singhajhuli Union, Chougachha',
    sector: 'সেক্টর ৮ (যশোর অঞ্চল)',
    source: 'বাংলাদেশ মুক্তিযুদ্ধ ও যশোর জেলা ইতিহাস সূত্র',
  },
  {
    id: 'chougachha-liberation-day',
    dateBn: '৬ ডিসেম্বর ১৯৭১',
    dateEn: '6 December 1971',
    titleBn: 'চৌগাছা শত্রুমুক্ত দিবস',
    titleEn: 'Chougachha Liberation Day',
    summaryBn: '৬ ডিসেম্বর ১৯৭১ তারিখে চৌগাছা উপজেলা শত্রুমুক্ত হয় এবং স্বাধীন বাংলাদেশের পতাকা উত্তোলিত হয়।',
    summaryEn: 'On 6 December 1971, Chougachha was liberated and the flag of independent Bangladesh was raised across the upazila.',
    detailBn: 'প্রকাশ্য তথ্যসূত্র অনুযায়ী ৬ ডিসেম্বর ১৯৭১ চৌগাছা মুক্ত দিবস হিসেবে পালিত হয়। স্থানীয় মুক্তিযোদ্ধা ও সাধারণ মানুষের আত্মত্যাগে চৌগাছা মুক্ত অঞ্চলে পরিণত হয়।',
    detailEn: 'Observed locally as Chougachha Liberation Day, 6 December 1971 marks the victory of freedom fighters and residents in freeing the upazila.',
    locationBn: 'চৌগাছা উপজেলা সদর',
    locationEn: 'Chougachha Upazila Sadar',
    sector: 'সেক্টর ৮',
    source: 'Chougachha Upazila: History, Wikipedia & Local Commemorations',
  },
  {
    id: 'victory-day-16-december',
    dateBn: '১৬ ডিসেম্বর ১৯৭১',
    dateEn: '16 December 1971',
    titleBn: 'মহান বিজয় দিবস ও শহীদ স্মৃতি',
    titleEn: 'Great Victory Day & Martyr Remembrance',
    summaryBn: 'মহান বিজয় দিবসে চৌগাছার সকল শহীদ মুক্তিযোদ্ধা, বীরাঙ্গনা ও বীর সন্তানদের গভীর শ্রদ্ধায় স্মরণ।',
    summaryEn: 'Paying tribute on Victory Day to all martyrs, freedom fighters and citizens of Chougachha who sacrificed for independence.',
    detailBn: 'প্রতি বছর ১৬ ডিসেম্বর চৌগাছা উপজেলা প্রশাসন, শিক্ষা প্রতিষ্ঠান ও সামাজিক সংগঠনের উদ্যোগে শহীদ মিনার ও স্মৃতিস্তম্ভে শ্রদ্ধা নিবেদন ও আলোচনা সভা অনুষ্ঠিত হয়।',
    detailEn: 'Every year on 16 December, Chougachha honors its martyrs with floral tributes, rallies, and civic programs across schools and upazila grounds.',
    locationBn: 'চৌগাছা শহীদ মিনার ও উপজেলা প্রাঙ্গণ',
    locationEn: 'Chougachha Shaheed Minar & Upazila Grounds',
    sector: 'জাতীয় ও স্থানীয় দিবস',
    source: 'চৌগাছা উপজেলা বিজয় দিবস কর্মসূচি',
  },
];
