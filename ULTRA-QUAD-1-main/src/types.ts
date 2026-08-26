export type ExperienceSlug = 'quad' | 'buggy' | 'camel' | 'balloon' | 'motocross' | 'paragliding';

export interface Offer {
  id: string;
  title: string;
  price: number;
  unit: string;
  image: string;
  includes: string[];
}

export interface Experience {
  slug: ExperienceSlug;
  eyebrow: string;
  title: string;
  shortTitle: string;
  description: string;
  longDescription: string;
  hero: string;
  gallery: string[];
  duration: string;
  location: string;
  group: string;
  color: string;
  offers: Offer[];
}

export interface Reservation {
  experience: Experience;
  offer: Offer;
}

export interface PackageOffer extends Offer {
  category: ExperienceSlug;
  priceNum: number;
  priceLabel?: string;
  whatsappMessage?: string;
}

export interface ActivityDetail {
  id: string;
  title: string;
  englishTitle?: string;
  frenchDescription?: string;
  englishDescription?: string;
  featureImage: string;
  badgeOverlayText: string;
}

export interface HeroSlide {
  id: string;
  label: string;
  buttonText: string;
  image: string;
  targetSection: string;
}
