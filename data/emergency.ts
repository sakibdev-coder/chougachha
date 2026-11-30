export type EmergencyItem = {
  id: string;
  label: string;
  labelEn?: string;
  value: string;
  description: string;
  descriptionEn?: string;
  icon: 'phone' | 'shield' | 'flame' | 'building' | 'hospital' | 'users' | 'cloud';
  source: string;
  image?: string;
  phone?: string[];
  email?: string;
  address?: string;
};

export const emergencyItems: EmergencyItem[] = [
  { id: 'national', label: 'জাতীয় জরুরি সেবা', value: '999', description: 'পুলিশ, ফায়ার সার্ভিস ও অ্যাম্বুলেন্স', icon: 'phone', source: 'জাতীয় ইমার্জেন্সি সার্ভিস' },
  { id: 'fire', label: 'চৌগাছা ফায়ার স্টেশন', value: '102', description: 'অগ্নিকাণ্ড, দুর্ঘটনা ও জরুরি উদ্ধার', icon: 'flame', source: 'ফায়ার সার্ভিস ও সিভিল ডিফেন্স', image: '/images/emergency/fire-service-logo.png', phone: ['01901022840', '01901022839'], email: 'riponghosh222@gmail.com', address: 'চৌগাছা, যশোর' },
  { id: 'health-complex', label: 'চৌগাছা উপজেলা স্বাস্থ্য কমপ্লেক্স', value: '01701248571', description: '২৪ ঘণ্টা জরুরি স্বাস্থ্যসেবা, চিকিৎসা ও ল্যাব তথ্য', icon: 'hospital', source: 'DGHS Facility Registry', image: '/images/hospitals/chougachha-health.jpg', phone: ['01701248571', '0422456231'], email: 'chowgacha@uhfpo.dghs.gov.bd', address: 'চৌগাছা পৌরসদর, যশোর' },
  { id: 'police', label: 'চৌগাছা থানা', value: '999', description: 'জরুরি পুলিশ সহায়তা ও অফিস যোগাযোগ', icon: 'shield', source: 'বাংলাদেশ পুলিশ—চৌগাছা থানা', image: '/images/emergency/chougachha-police-logo.png', phone: ['01320143284', '0422456202'], email: 'occhowgacha@gmail.com', address: 'চৌগাছা থানা, যশোর' },
  { id: 'ambulance', label: 'অ্যাম্বুলেন্স সেবা', value: '999', description: 'জরুরি রেসপন্স সেন্টারের মাধ্যমে অ্যাম্বুলেন্স', icon: 'hospital', source: 'জাতীয় জরুরি সেবা—999', phone: ['999'] },
  { id: 'women-children', label: 'মহিলা ও শিশু সহায়তা', value: '109', description: 'নারী ও শিশু নির্যাতন প্রতিরোধ', icon: 'users', source: 'মহিলা বিষয়ক কর্মকর্তার কার্যালয়', phone: ['109', '01718044999'], email: 'uwaochowgacha2020@gmail.com', address: 'উপজেলা মহিলা বিষয়ক কার্যালয়, চৌগাছা' },
  { id: 'child-help', label: 'শিশু সহায়তা লাইন', value: '1098', description: 'শিশু সুরক্ষা ও নিরাপত্তা সহায়তা', icon: 'users', source: 'জাতীয় শিশু সহায়তা হেল্পলাইন' },
  { id: 'disaster', label: 'দুর্যোগ সহায়তা', value: '1090', description: 'দুর্যোগ আগাম বার্তা ও সহায়তা', icon: 'cloud', source: 'দুর্যোগ ব্যবস্থাপনা হেল্পলাইন' },
  { id: 'health', label: 'স্বাস্থ্য বাতায়ন', value: '16263', description: 'ডাক্তারের পরামর্শ, স্বাস্থ্যসেবা ও অ্যাম্বুলেন্স সহায়তা', icon: 'hospital', source: 'স্বাস্থ্য অধিদপ্তর', phone: ['16263'] },
  { id: 'gov-service', label: 'সরকারি তথ্য ও সেবা', value: '333', description: 'সরকারি তথ্য, সেবা ও সাধারণ সহায়তা', icon: 'building', source: 'জাতীয় তথ্য ও সেবা ক্যাল সেন্টার' },
  { id: 'blood', label: 'রক্তদান ও রক্তের প্রয়োজনে সহায়তা', value: '01811458524', description: 'বাংলাদেশ রেড ক্রিসেন্টের রক্তদান হেল্পলাইন', icon: 'users', source: 'Bangladesh Red Crescent Society', phone: ['01811458524'] },
  { id: 'admin', label: 'চৌগাছা উপজেলা প্রশাসন', value: '0422456600', description: 'উপজেলা নির্বাহী অফিসার অফিস', icon: 'building', source: 'চৌগাছা উপজেলা অফিসিয়াল পোর্টাল', phone: ['0422456600', '01716466586'], email: 'unochougachha11@gmail.com', address: 'চৌগাছা, যশোর' },
  { id: 'info-center', label: 'তথ্যকেন্দ্র—চৌগাছা', value: '01313704274', description: 'সরকারি তথ্যসেবা কেন্দ্র', icon: 'phone', source: 'তথ্য আপা', phone: ['01313704274'], email: 'tsk.chougachha@totthoapa.gov.bd', address: 'চৌগাছা উপজেলা কমপ্লেক্স, যশোর' },
];
