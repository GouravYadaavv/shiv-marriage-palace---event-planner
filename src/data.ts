import { ServiceDetail, Testimonial, FAQItem, StressReliever } from './types';

export const SERVICES: ServiceDetail[] = [
  {
    id: 'banquet',
    title: 'The Grand Banquet',
    subtitle: 'Majestic Venues for Your Life\'s Main Chapters',
    description: 'A spacious and meticulously detailed celebration hall featuring classical architectural accents, customizable lighting, and flexible seating plans to bring your dream event to life.',
    image: 'royal_hall_hero', // We will resolve this to the generated image URL
    features: [
      'Accommodates up to 800+ guests comfortably',
      'Fully air-conditioned layouts with power backup',
      'Magnificent stage setup & ceremonial entrance gate',
      'Ample dedicated vehicle parking space with safety guards',
      'Professional cleaning staff available throughout the event'
    ]
  },
  {
    id: 'guesthouse',
    title: 'Comfort Stays Guest House',
    subtitle: 'A Comfortable Home-Away-From-Home for Guests',
    description: 'Providing pristine, fully-furnished AC and Non-AC lodging directly on-premises for immediate family and traveling wedding guests. Unwind in spotless, peaceful surroundings.',
    image: 'comfort_stays_room',
    features: [
      '25+ premium rooms with modern restroom facilities',
      'Comfortable bedding, neat linens & 24/7 water backup',
      'Dedicated guest helpdesk & luggage storage assistance',
      'Located inside the secure gated campus of the palace',
      'In-room service and morning tea setups for families'
    ]
  },
  {
    id: 'planning',
    title: 'Complete Event Planning',
    subtitle: 'All-In-One Stress-Free Management & Gourmet Catering',
    description: 'Our top-tier decorators, master chefs, and logistical managers coordinate everything. From jaw-dropping theme decor to mouth-watering delicacies, you do not have to worry about a thing.',
    image: 'wedding_stage_decor',
    features: [
      'Gourmet Catering (Pure vegetarian & premium multi-cuisine options)',
      'Mesmerizing Theme Decoration & customized floral entries',
      'Live music, high-bass DJ sound, and grand light setups',
      'Pooja items arrangement, local priest referencing, & welcoming party',
      'Experienced on-site supervisor handling vendors so you remain stress-free'
    ]
  }
];

export const STRESS_RELIEVERS: StressReliever[] = [
  {
    title: 'Vendor Coordination',
    traditionalWay: 'Running after 5 separate vendors (florist, cook, decorator, music, logistics) on your wedding morning.',
    shivWay: 'One dedicated palace supervisor manages all services. Sit back and look your absolute best.',
    iconName: 'ShieldCheck'
  },
  {
    title: 'Guest Lodging & Commute',
    traditionalWay: 'Booking distant hotels, pleading for taxi timings, and stressing over guest arrivals.',
    shivWay: 'Comfortable guest house rooms directly within the secure palace campus. Simple and safe.',
    iconName: 'Home'
  },
  {
    title: 'Catering & Food Quality',
    traditionalWay: 'Hiring freelance cooks, procurement of groceries, and monitoring quality constantly.',
    shivWay: 'Our master chefs serve gourmet multi-cuisine buffets in certified high-hygiene kitchens. Rated 5★ for flavor.',
    iconName: 'Utensils'
  },
  {
    title: 'Power & Amenities Backup',
    traditionalWay: 'Sudden load-shedding during ceremonies, waiting hours to fix generator fuels.',
    shivWay: 'Heavy-duty automatic dual-source diesel generators trigger in under 12 seconds. Seamless joy.',
    iconName: 'Zap'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sanjay Mishra',
    role: 'Father of the Bride',
    event: 'Daughter\'s Grand Royal Wedding',
    rating: 5,
    date: 'February 2026',
    comment: 'Managing a wedding in Deoghar used to be extremely hectic, but Shiv Marriage Palace handled everything. The catering buffet was delicious, and having rooms directly at the venue meant my family could rest comfortably without traveling back and forth. Absolutely worth every rupee.',
    category: 'all'
  },
  {
    id: '2',
    name: 'Dr. Ruchi Sharma',
    role: 'Bride',
    event: 'Elegant Wedding & Reception',
    rating: 5,
    date: 'January 2026',
    comment: 'The stage decoration was breath-taking! It matched my crimson and gold theme perfectly. Booking their comprehensive planning package saved my parents from so much run-around. If you are planning an event in Williams Town, this is the best decision you can make!',
    category: 'decoration'
  },
  {
    id: '3',
    name: 'Vikram Singh',
    role: 'Corporate Organizer',
    event: 'Business Seminar & Banquet Feast',
    rating: 4,
    date: 'November 2025',
    comment: 'Very professional management. The banquet is located right on College Road, making it very accessible for everyone. Clean halls, helpful guards, and prompt staff response.',
    category: 'venue'
  },
  {
    id: '4',
    name: 'Anjali Gupta',
    role: 'Mother of the Groom',
    event: 'Pre-wedding Shagun Rituals',
    rating: 5,
    date: 'March 2026',
    comment: 'We booked 15 guest rooms and they were clean and perfectly prepared. Service was extremely polite. The vegetarian catering left a lasting impression on our guests from Kolkata.',
    category: 'catering'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How many months in advance should we book the venue?',
    answer: 'Given our central location in Williams Town and highly-rated wedding packages, we recommend booking 4 to 8 months in advance, especially during the auspicious wedding (lagan) dates.',
    category: 'booking'
  },
  {
    id: 'faq-2',
    question: 'Do you offer pure vegetarian catering, and can we customize the menu?',
    answer: 'Yes! We specialize in premium pure vegetarian multi-cuisine menus including Traditional North Indian, South Indian, Chinese, and specialized sweet counters. You can sit with our Head Chef to fully customize the dishes.',
    category: 'catering'
  },
  {
    id: 'faq-3',
    question: 'Are guest rooms air-conditioned, and what facilities are included?',
    answer: 'Yes, we offer premium Air-Conditioned (AC) family suites. Each room is furnished with high-end comfortable mattresses, clean linens, attached western restrooms, geysers, and dedicated daily maintenance.',
    category: 'accommodation'
  },
  {
    id: 'faq-4',
    question: 'What happens in case of sudden power outages?',
    answer: 'Our premises are fitted with automated dual-source high-tonnage industrial power generators that switch on in under 12 seconds to ensure completely uninterrupted lighting, sound, and air-conditioning.',
    category: 'facilities'
  },
  {
    id: 'faq-5',
    question: 'Can we hire external decorators or caterers if we choose to?',
    answer: 'Our standard packages include in-house decoration and catering to ensure high standards of event quality and stress-free execution, but we do allow customizable options. Let us discuss this over a cup of tea!',
    category: 'booking'
  }
];

export const PRIME_LOCATION_INFO = {
  address: 'College Road, Williams Town, Deoghar, Jharkhand - 814112',
  landmark: 'Near Rama Devi Bajla Mahila College',
  rating: 4.3,
  reviewCount: 147,
  phone: '+91 94311 02321', // Reliable simulated contact numbers
  whatsapp: '919431102321'
};
