export interface WorkLogItem {
  id: string;
  no: string;
  era: string;
  company: string;
  companyEn?: string;
  role: string;
  tagline?: string;
  underlineText?: string;
  quote: string;
  date: string;
  pinColor: 'red' | 'blue' | 'yellow' | 'orange';
  badgeColor: 'red' | 'blue' | 'yellow' | 'orange';
  imageUrl: string;
  
  // Detailed Modal Information
  description: string;
  responsibilities: string[];
  keyAchievements: string[];
  techStack: string[];
  location?: string;
}

export interface CardLayoutProps {
  id: string;
  rot: number;
  translateX: number;
  translateY: number;
  zIndex: number;
}
