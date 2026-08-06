export type Language = 'zh' | 'en';

export interface AIStop {
  id: string;
  company: string;
  companyEn: string;
  role: string;
  roleEn: string;
  period: string;
  category: string;
  question: string;
  questionEn: string;
  takeaway: string;
  takeawayEn: string;
  details: string[];
  detailsEn: string[];
  tags: string[];
  gradient: string;
  icon: string;
}

export interface BusinessCard {
  id: string;
  title: string;
  titleEn: string;
  subtitle: string;
  subtitleEn: string;
  content: string;
  contentEn: string;
  frameworkPoints: { label: string; labelEn: string; desc: string; descEn: string }[];
  caseStudy: string;
  caseStudyEn: string;
}

export interface SongItem {
  id: string;
  title: string;
  titleEn?: string;
  artist: string;
  note: string;
  noteEn: string;
  quote: string;
  quoteEn: string;
  lyrics: string[];
  lyricsEn?: string[];
  albumCover: string;
  audioUrl?: string;
}

export interface BuiltProject {
  id: string;
  title: string;
  titleEn: string;
  category: string;
  categoryEn: string;
  description: string;
  descriptionEn: string;
  highlights: string[];
  highlightsEn: string[];
  techStack: string[];
  linkText?: string;
}

export interface NoteItem {
  id: string;
  title: string;
  titleEn: string;
  date: string;
  readTime: string;
  category: string;
  excerpt: string;
  excerptEn: string;
  fullText: string;
  fullTextEn: string;
}

