export type ExperienceSlug =
  | 'quad'
  | 'buggy'
  | 'camel'
  | 'hot-air-balloon'
  | 'motocross'
  | 'paragliding';

export interface Offer {
  id: string;
  title: string;
  price: string;          // display, e.g. "$22" or "On request"
  priceNum: number | null;
  description: string;
  duration: string;
  included: string[];
  image: string;
  available: boolean;
}

export interface Experience {
  slug: ExperienceSlug;
  number: string;         // "01"
  name: string;           // "QUAD"
  tagline: string;        // "Desert Quad Adventure"
  shortDescription: string;
  heroImage: string;
  detailTitle: string;
  detailBody: string;
  location: string;
  startingPrice: string | null;   // display string
  gallery: { src: string; title: string }[];
  practical: { label: string; value: string }[];
  includes: string[];
  offers: Offer[];
}

export interface ReservationDraft {
  experienceName: string;
  offerTitle: string | null;
  price: string | null;
}
