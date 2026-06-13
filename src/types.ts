export type EventType = 'wedding' | 'reception' | 'shagun' | 'birthday' | 'anniversary' | 'corporate';

export interface ServiceDetail {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  event: string;
  rating: number;
  date: string;
  comment: string;
  category: 'venue' | 'catering' | 'decoration' | 'all';
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface StressReliever {
  title: string;
  traditionalWay: string;
  shivWay: string;
  iconName: string;
}

export interface QuoteRequest {
  fullName: string;
  phone: string;
  eventType: EventType;
  eventDate: string;
  guestCount: number;
  wantsRooms: boolean;
  roomsNeeded: number;
  wantsCatering: boolean;
  wantsDecor: boolean;
  additionalNotes?: string;
}
