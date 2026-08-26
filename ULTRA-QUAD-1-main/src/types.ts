export type ExperienceSlug =
  | 'quad'
  | 'buggy'
  | 'camel'
  | 'hot-air-balloon'
  | 'motocross'
  | 'paragliding';

export type Currency = 'USD' | 'EUR' | 'MAD';

export type Lang = 'en' | 'fr' | 'ar';

/** A price expressed once, rendered in any currency. EUR is the source of truth. */
export interface Price {
  eur: number;
  usd: number;
  mad: number;
}

export interface Offer {
  id: string;
  experience: ExperienceSlug;
  /** Index shown on the card, e.g. "01" */
  index: string;
  title: string;
  summary: string;
  /** null when no price is published — renders as "On request". */
  price: Price | null;
  duration: string | null;
  included: string[];
  image: string;
  /** false => enquiry-only flow instead of a priced booking flow */
  bookable: boolean;
}

export interface GalleryImage {
  id: string;
  src: string;
  title: string;
}

export interface Experience {
  slug: ExperienceSlug;
  /** Two-digit directory index, e.g. "01" */
  index: string;
  /** Short wordmark used in display type, e.g. "QUAD" */
  name: string;
  /** Full descriptor, e.g. "Desert Quad Adventure" */
  tagline: string;
  /** One-line hero sentence */
  intro: string;
  /** Long-form body copy. null when not supplied by the business. */
  description: string | null;
  /** Editorial sub-heading for the description block. */
  descriptionTitle: string | null;
  heroImage: string;
  featureImage: string;
  location: string;
  /** null when no price is published for this experience. */
  startingPrice: Price | null;
  practical: { label: string; value: string }[];
  includedServices: string[];
  offers: Offer[];
  gallery: GalleryImage[];
}
