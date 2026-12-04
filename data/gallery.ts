import { imageSources } from './images';

export type GalleryCategory = 'town' | 'village' | 'nature' | 'river' | 'heritage' | 'education' | 'other';
export type GalleryMediaType = 'photo' | 'video';

export type GalleryItem = {
  id: string;
  title: string;
  titleEn?: string;
  mediaType?: GalleryMediaType;
  image: string | null;
  videoUrl?: string | null;
  imageSource: string | null;
  category: GalleryCategory;
  description?: string | null;
};

export const galleryItems: GalleryItem[] = [
  {
    id: 'chowgacha-town',
    title: 'চৌগাছা উপজেলা সদর',
    titleEn: 'Chougachha Upazila Sadar',
    mediaType: 'photo',
    image: '/images/gallery/chougachha-town.jpg',
    imageSource: imageSources.officialGallery,
    category: 'town',
    description: 'চৌগাছা উপজেলা সরকারি ফটো গ্যালারি থেকে নেওয়া ছবি।',
  },
  {
    id: 'chowgacha-village',
    title: 'চৌগাছার গ্রামীণ জনপদ',
    titleEn: 'Rural Chougachha Landscape',
    mediaType: 'photo',
    image: '/images/gallery/chougachha-village.jpg',
    imageSource: imageSources.officialGallery,
    category: 'village',
    description: 'চৌগাছা উপজেলা সরকারি ফটো গ্যালারি থেকে নেওয়া ছবি।',
  },
  {
    id: 'kopotakkho-river',
    title: 'কপোতাক্ষ নদ',
    titleEn: 'Kapotakkho River',
    mediaType: 'photo',
    image: '/images/places/kopotakkho-river.jpg',
    imageSource: imageSources.officialPortal,
    category: 'river',
    description: 'চৌগাছা উপজেলা অফিসিয়াল পোর্টালে প্রকাশিত ছবি।',
  },
  {
    id: 'chowgacha-nature',
    title: 'চৌগাছার প্রকৃতি ও প্রান্তর',
    titleEn: 'Chougachha Green Fields',
    mediaType: 'photo',
    image: imageSources.about,
    imageSource: imageSources.officialPortal,
    category: 'nature',
    description: 'চৌগাছা উপজেলা সরকারি পোর্টালের ছবি।',
  },
  {
    id: 'chowgacha-heritage',
    title: 'চৌগাছার ঐতিহ্য ও ইতিহাস',
    titleEn: 'Chougachha Heritage Archive',
    mediaType: 'photo',
    image: imageSources.officialAbout,
    imageSource: imageSources.officialPortal,
    category: 'heritage',
    description: 'চৌগাছা উপজেলা সরকারি পোর্টালের ছবি।',
  },
  {
    id: 'shahadat-pilot-heritage',
    title: 'শতবর্ষী শিক্ষা ঐতিহ্য — শাহাদৎ পাইলট',
    titleEn: 'Shahadat Pilot Secondary School Heritage',
    mediaType: 'photo',
    image: '/images/education/chougachha-shahadat.jpg',
    imageSource: 'https://www.cgspmss.edu.bd/',
    category: 'education',
    description: 'চৌগাছা সরকারি শাহাদৎ পাইলট মডেল মাধ্যমিক বিদ্যালয়।',
  },
];
