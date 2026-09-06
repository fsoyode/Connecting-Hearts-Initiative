export type PageId = 'home' | 'about' | 'blooming-dames' | 'projects' | 'privacy' | 'contact';

export interface Trustee {
  id: string;
  name: string;
  role?: string;
  image: string;
  bio: string[];
  socialLinks?: {
    instagram?: string;
    linkedin?: string;
    facebook?: string;
    email?: string;
    phone?: string;
  };
  placeholder?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  tag?: string;
  description: string;
  stats?: { label: string; value: string }[];
  highlights?: string[];
  funders?: string;
  iconName?: string;
}

export interface BankAccount {
  name: string;
  bank: string;
  accountNumber: string;
  currency?: string;
}

export interface StatItem {
  id: string;
  category: string;
  label: string;
  value: number;
  suffix?: string;
  description: string;
  icon: 'Award' | 'Heart' | 'GraduationCap' | 'Sparkles' | 'Users' | 'Activity';
}
