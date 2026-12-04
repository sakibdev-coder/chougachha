import type { CmsResource } from './repositories/cms';

export type FieldConfig = {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'select' | 'checkbox' | 'image' | 'video';
  options?: string[];
  required?: boolean;
  placeholder?: string;
};

export type AdminModuleConfig = {
  slug: string;
  resource: CmsResource;
  titleBn: string;
  titleEn: string;
  description: string;
  columns: { key: string; label: string }[];
  fields: FieldConfig[];
};

export const ADMIN_MODULES: Record<string, AdminModuleConfig> = {
  unions: {
    slug: 'unions',
    resource: 'unions',
    titleBn: 'ইউনিয়ন ব্যবস্থাপনা',
    titleEn: 'Manage Unions',
    description: 'চৌগাছার ১১টি ইউনিয়নের তথ্য, চেয়ারম্যান ও যোগাযোগ হালনাগাদ করুন।',
    columns: [
      { key: 'unionNo', label: 'নং' },
      { key: 'name', label: 'ইউনিয়নের নাম' },
      { key: 'nameEn', label: 'English Name' },
      { key: 'villageCount', label: 'গ্রাম সংখ্যা' },
      { key: 'chairman', label: 'চেয়ারম্যান' },
    ],
    fields: [
      { key: 'unionNo', label: 'ইউনিয়ন নং', type: 'text', required: true, placeholder: '01' },
      { key: 'name', label: 'বাংলা নাম', type: 'text', required: true },
      { key: 'nameEn', label: 'ইংরেজি নাম', type: 'text', required: true },
      { key: 'chairman', label: 'চেয়ারম্যানের নাম', type: 'text' },
      { key: 'phone', label: 'ফোন নম্বর', type: 'text' },
      { key: 'address', label: 'ঠিকানা', type: 'text' },
      { key: 'image', label: 'ছবি (URL / Cloudinary)', type: 'image' },
      { key: 'description', label: 'বিবরণ', type: 'textarea' },
    ],
  },
  villages: {
    slug: 'villages',
    resource: 'villages',
    titleBn: 'গ্রাম ব্যবস্থাপনা',
    titleEn: 'Manage Villages',
    description: 'চৌগাছার ১৫৪টি গ্রামের ডিরেক্টরি পরিচালনা করুন।',
    columns: [
      { key: 'id', label: 'ID' },
      { key: 'name', label: 'গ্রামের নাম' },
      { key: 'unionName', label: 'ইউনিয়ন' },
      { key: 'population', label: 'জনসংখ্যা' },
    ],
    fields: [
      { key: 'name', label: 'গ্রামের নাম', type: 'text', required: true },
      { key: 'unionId', label: 'ইউনিয়ন ID', type: 'text', required: true, placeholder: 'phulsara' },
      { key: 'unionName', label: 'ইউনিয়নের নাম', type: 'text', required: true },
      { key: 'population', label: 'জনসংখ্যা', type: 'text' },
      { key: 'description', label: 'বিবরণ', type: 'textarea' },
      { key: 'googleMapsUrl', label: 'Google Maps লিংক', type: 'text' },
    ],
  },
  education: {
    slug: 'education',
    resource: 'education',
    titleBn: 'শিক্ষা প্রতিষ্ঠান',
    titleEn: 'Manage Schools & Colleges',
    description: 'স্কুল, কলেজ ও মাদ্রাসার EIIN, ফোন এবং তথ্য আপডেট করুন।',
    columns: [
      { key: 'banglaName', label: 'প্রতিষ্ঠানের নাম' },
      { key: 'type', label: 'ধরন' },
      { key: 'eiin', label: 'EIIN' },
      { key: 'address', label: 'ঠিকানা' },
    ],
    fields: [
      { key: 'banglaName', label: 'বাংলা নাম', type: 'text', required: true },
      { key: 'name', label: 'ইংরেজি নাম', type: 'text', required: true },
      {
        key: 'type',
        label: 'ধরন',
        type: 'select',
        options: ['প্রাথমিক বিদ্যালয়', 'মাধ্যমিক বিদ্যালয়', 'কলেজ', 'মাদ্রাসা', 'কারিগরি শিক্ষা', 'অন্যান্য'],
        required: true,
      },
      { key: 'eiin', label: 'EIIN নম্বর', type: 'text' },
      { key: 'address', label: 'ঠিকানা', type: 'text' },
      { key: 'phone', label: 'ফোন', type: 'text' },
      { key: 'image', label: 'ছবি / লোগো', type: 'image' },
      { key: 'source', label: 'তথ্যসূত্র', type: 'text' },
    ],
  },
  hospitals: {
    slug: 'hospitals',
    resource: 'hospitals',
    titleBn: 'হাসপাতাল ও স্বাস্থ্যসেবা',
    titleEn: 'Manage Hospitals',
    description: 'উপজেলা স্বাস্থ্য কমপ্লেক্স, ক্লিনিক ও ইউনিয়ন স্বাস্থ্যকেন্দ্র পরিচালনা করুন।',
    columns: [
      { key: 'banglaName', label: 'স্বাস্থ্যকেন্দ্র' },
      { key: 'type', label: 'ধরন' },
      { key: 'union', label: 'অবস্থান / ইউনিয়ন' },
      { key: 'phone', label: 'ফোন' },
    ],
    fields: [
      { key: 'banglaName', label: 'বাংলা নাম', type: 'text', required: true },
      { key: 'nameEn', label: 'ইংরেজি নাম', type: 'text', required: true },
      {
        key: 'type',
        label: 'ধরন',
        type: 'select',
        options: ['সরকারি হাসপাতাল', 'স্বাস্থ্য ও পরিবার কল্যাণ কেন্দ্র', 'ক্লিনিক', 'কমিউনিটি ক্লিনিক', 'অন্যান্য'],
        required: true,
      },
      { key: 'union', label: 'ইউনিয়ন / অবস্থান', type: 'text' },
      { key: 'phone', label: 'ফোন নম্বর', type: 'text' },
      { key: 'emergency', label: 'জরুরি নম্বর', type: 'text' },
      { key: 'image', label: 'ছবি', type: 'image' },
    ],
  },
  places: {
    slug: 'places',
    resource: 'places',
    titleBn: 'পর্যটন ও দর্শনীয় স্থান',
    titleEn: 'Manage Attractions',
    description: 'চৌগাছার দর্শনীয় স্থান ও ঐতিহ্যবাহী জায়গাগুলোর তথ্য যুক্ত ও সংশোধন করুন।',
    columns: [
      { key: 'name', label: 'স্থানের নাম' },
      { key: 'nameEn', label: 'English Name' },
      { key: 'union', label: 'ইউনিয়ন' },
      { key: 'source', label: 'তথ্যসূত্র' },
    ],
    fields: [
      { key: 'name', label: 'বাংলা নাম', type: 'text', required: true },
      { key: 'nameEn', label: 'ইংরেজি নাম', type: 'text', required: true },
      { key: 'union', label: 'ইউনিয়ন', type: 'text' },
      { key: 'address', label: 'ঠিকানা', type: 'text' },
      { key: 'image', label: 'ছবি', type: 'image' },
      { key: 'description', label: 'বাংলা বিবরণ', type: 'textarea' },
      { key: 'descriptionEn', label: 'ইংরেজি বিবরণ', type: 'textarea' },
      { key: 'source', label: 'তথ্যসূত্র', type: 'text' },
    ],
  },
  news: {
    slug: 'news',
    resource: 'news',
    titleBn: 'সংবাদ ও ইভেন্ট',
    titleEn: 'Manage News & Events',
    description: 'চৌগাছার স্থানীয় সংবাদ, নোটিশ ও অনুষ্ঠান প্রকাশ করুন।',
    columns: [
      { key: 'title', label: 'শিরোনাম' },
      { key: 'date', label: 'তারিখ' },
      { key: 'source', label: 'উৎস' },
    ],
    fields: [
      { key: 'title', label: 'সংবাদ শিরোনাম', type: 'text', required: true },
      { key: 'date', label: 'তারিখ', type: 'text', required: true, placeholder: '০৪ ডিসেম্বর ২০২৬' },
      { key: 'source', label: 'সংবাদ মাধ্যম / উৎস', type: 'text', required: true },
      { key: 'href', label: 'বিস্তারিত লিংক', type: 'text' },
      { key: 'image', label: 'থাম্বনেইল ছবি', type: 'image' },
      { key: 'summary', label: 'সংক্ষিপ্ত সারসংক্ষেপ', type: 'textarea', required: true },
    ],
  },
  gallery: {
    slug: 'gallery',
    resource: 'gallery',
    titleBn: 'ছবি ও ভিডিও গ্যালারি',
    titleEn: 'Manage Gallery',
    description: 'Cloudinary-র মাধ্যমে ছবি ও ভিডিও আপলোড এবং গ্যালারি পরিচালনা করুন।',
    columns: [
      { key: 'title', label: 'শিরোনাম' },
      { key: 'mediaType', label: 'ধরন' },
      { key: 'category', label: 'ক্যাটাগরি' },
    ],
    fields: [
      { key: 'title', label: 'বাংলা শিরোনাম', type: 'text', required: true },
      { key: 'titleEn', label: 'ইংরেজি শিরোনাম', type: 'text' },
      { key: 'mediaType', label: 'মিডিয়ার ধরন', type: 'select', options: ['photo', 'video'], required: true },
      {
        key: 'category',
        label: 'ক্যাটাগরি',
        type: 'select',
        options: ['town', 'village', 'nature', 'river', 'heritage', 'education', 'other'],
        required: true,
      },
      { key: 'image', label: 'ছবি আপলোড / URL', type: 'image' },
      { key: 'videoUrl', label: 'ভিডিও আপলোড / URL', type: 'video' },
      { key: 'description', label: 'বিবরণ', type: 'textarea' },
    ],
  },
  emergency: {
    slug: 'emergency',
    resource: 'emergency',
    titleBn: 'জরুরি যোগাযোগ',
    titleEn: 'Manage Emergency Contacts',
    description: 'থানা, ফায়ার সার্ভিস, হাসপাতাল ও হেল্পলাইন নম্বর আপডেট করুন।',
    columns: [
      { key: 'label', label: 'সেবার নাম' },
      { key: 'value', label: 'হটলাইন / নম্বর' },
      { key: 'source', label: 'তথ্যসূত্র' },
    ],
    fields: [
      { key: 'label', label: 'সেবার নাম', type: 'text', required: true },
      { key: 'value', label: 'প্রধান নম্বর', type: 'text', required: true },
      {
        key: 'icon',
        label: 'আইকন',
        type: 'select',
        options: ['phone', 'shield', 'flame', 'building', 'hospital', 'users', 'cloud'],
        required: true,
      },
      { key: 'description', label: 'বিবরণ', type: 'textarea', required: true },
      { key: 'address', label: 'ঠিকানা', type: 'text' },
      { key: 'email', label: 'ইমেইল', type: 'text' },
      { key: 'source', label: 'তথ্যসূত্র', type: 'text' },
    ],
  },
  banners: {
    slug: 'banners',
    resource: 'banners',
    titleBn: 'হোমপেজ ব্যানার',
    titleEn: 'Manage Homepage Banners',
    description: 'হোমপেজের প্রধান স্লাইডার ব্যানার, ছবি ও বাটন লিংক নিয়ন্ত্রণ করুন।',
    columns: [
      { key: 'order', label: 'ক্রম' },
      { key: 'titleBn', label: 'ব্যানার শিরোনাম' },
      { key: 'ctaHref', label: 'লিংক' },
      { key: 'active', label: 'সক্রিয়' },
    ],
    fields: [
      { key: 'order', label: 'ক্রম (1, 2, 3)', type: 'text', required: true },
      { key: 'badgeBn', label: 'ব্যাজ (বাংলা)', type: 'text', required: true },
      { key: 'badgeEn', label: 'Badge (English)', type: 'text', required: true },
      { key: 'titleBn', label: 'শিরোনাম (বাংলা)', type: 'text', required: true },
      { key: 'titleEn', label: 'Title (English)', type: 'text', required: true },
      { key: 'subtitleBn', label: 'উপ-শিরোনাম (বাংলা)', type: 'textarea' },
      { key: 'subtitleEn', label: 'Subtitle (English)', type: 'textarea' },
      { key: 'ctaLabelBn', label: 'বাটন লেখা (বাংলা)', type: 'text' },
      { key: 'ctaLabelEn', label: 'CTA Label (English)', type: 'text' },
      { key: 'ctaHref', label: 'বাটন লিংক', type: 'text', required: true },
      { key: 'image', label: 'ব্যানার ছবি', type: 'image', required: true },
      { key: 'active', label: 'হোমপেজে সক্রিয় রাখুন', type: 'checkbox' },
    ],
  },
  liberation: {
    slug: 'liberation',
    resource: 'liberation',
    titleBn: 'মুক্তিযুদ্ধ আর্কাইভ',
    titleEn: 'Manage Liberation War Archive',
    description: '১৯৭১ সালের মুক্তিযুদ্ধ, ৬ ডিসেম্বর চৌগাছা মুক্ত দিবস ও বিজয় দিবসের তথ্য পরিচালনা করুন।',
    columns: [
      { key: 'dateBn', label: 'তারিখ' },
      { key: 'titleBn', label: 'ঘটনা' },
      { key: 'sector', label: 'সেক্টর' },
    ],
    fields: [
      { key: 'dateBn', label: 'তারিখ (বাংলা)', type: 'text', required: true },
      { key: 'dateEn', label: 'Date (English)', type: 'text', required: true },
      { key: 'titleBn', label: 'শিরোনাম (বাংলা)', type: 'text', required: true },
      { key: 'titleEn', label: 'Title (English)', type: 'text', required: true },
      { key: 'sector', label: 'সেক্টর', type: 'text' },
      { key: 'locationBn', label: 'স্থান', type: 'text' },
      { key: 'summaryBn', label: 'সারসংক্ষেপ', type: 'textarea', required: true },
      { key: 'detailBn', label: 'বিস্তারিত বিবরণ', type: 'textarea' },
      { key: 'source', label: 'তথ্যসূত্র', type: 'text' },
    ],
  },
  contacts: {
    slug: 'contacts',
    resource: 'contacts',
    titleBn: 'নাগরিক বার্তা',
    titleEn: 'Citizen Messages',
    description: 'যোগাযোগ ফর্মের মাধ্যমে পাঠানো নাগরিকদের বার্তা ও তথ্য সংশোধন অনুরোধ।',
    columns: [
      { key: 'name', label: 'নাম' },
      { key: 'email', label: 'যোগাযোগ' },
      { key: 'subject', label: 'বিষয়' },
      { key: 'status', label: 'অবস্থা' },
    ],
    fields: [
      { key: 'name', label: 'নাম', type: 'text', required: true },
      { key: 'email', label: 'ইমেইল/ফোন', type: 'text' },
      { key: 'subject', label: 'বিষয়', type: 'text' },
      { key: 'message', label: 'বার্তা', type: 'textarea', required: true },
      { key: 'status', label: 'অবস্থা', type: 'select', options: ['new', 'reviewed', 'resolved'] },
    ],
  },
};
