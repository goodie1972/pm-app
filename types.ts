
export interface User {
  id: string;
  name: string;
  level: string; // e.g., 'IM', 'VP', 'P'
  email: string;
  avatarUrl?: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'Foundation' | 'Energy' | 'Restoration' | 'Weight' | 'AntiAging' | 'Set';
  description: string;
  price: number;
  points: number; // PV
  imageUrl: string;
  benefits: string[];
}

export interface Story {
  id: string;
  author: string;
  title: string;
  content: string;
  avatarUrl: string;
  beforeImage?: string;
  afterImage?: string;
  tags: string[];
}

export interface TrainingSession {
  id: string;
  title: string;
  speaker: string;
  date: string; // YYYY-MM-DD
  time: string;
  thumbnailUrl: string;
  type: 'Live' | 'Video';
  duration: string;
  platform?: 'ZOOM' | 'TENCENT';
  meetingId?: string;
  weekGroup?: string; // e.g., "本周", "上周"
}

// Navigation Types
// Replaced enum with const object to satisfy erasableSyntaxOnly and verbatimModuleSyntax
export const MainTab = {
  HOME: 'HOME',
  PHOTOS: 'PHOTOS',
  POINTS: 'POINTS',
  PARTNERS: 'PARTNERS',
  PROFILE: 'PROFILE'
} as const;
export type MainTab = typeof MainTab[keyof typeof MainTab];

export const SubView = {
  NONE: 'NONE',
  COMPANY: 'COMPANY',
  PRODUCTS: 'PRODUCTS',
  PLAN: 'PLAN',
  STORIES: 'STORIES',
  TRAINING: 'TRAINING',
  FAQ: 'FAQ'
} as const;
export type SubView = typeof SubView[keyof typeof SubView];

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  type: 'MEETING' | 'TRAINING' | 'PROMO' | 'PERSONAL';
  time: string;
}

export interface PhotoPost {
  id: string;
  url: string;
  title: string;
  isPrivate: boolean;
  author: string;
  likes: number;
}
