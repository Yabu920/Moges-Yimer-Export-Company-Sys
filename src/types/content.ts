export type Language = 'en' | 'am';

export interface LocalizedText {
  en: string;
  am: string;
}

export interface CoffeeOffering {
  id: string;
  slug: string;
  region: LocalizedText;
  title: LocalizedText;
  process: LocalizedText;
  elevationRange: string;
  profileDescription: LocalizedText;
  availabilityLabel: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
}

export interface OriginRegion {
  id: 'southwest' | 'yirgacheffe' | 'guji' | 'sidama';
  name: LocalizedText;
  shortLabel: LocalizedText;
  elevationRange: string;
  harvestWindow: LocalizedText;
  processingStyles: LocalizedText;
  sensoryProfile: LocalizedText;
  description: LocalizedText;
  mapX: number;
  mapY: number;
  labelX: number;
  labelY: number;
  textAnchor: 'start' | 'middle' | 'end';
}

export interface JourneyStage {
  id: string;
  stepNumber: string;
  label: LocalizedText;
  eyebrow: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface SustainabilityPillar {
  id: string;
  number: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface ArticlePreview {
  id: string;
  slug: string;
  category: LocalizedText;
  readTime: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  image?: string;
  imageAlt?: LocalizedText;
}

export interface NavSubItem {
  label: LocalizedText;
  description: LocalizedText;
  to: string;
}

export interface NavItem {
  id: string;
  label: LocalizedText;
  to?: string;
  children?: NavSubItem[];
}
