import type { Experience, ExperienceSlug, GalleryImage, Offer, Price } from './types';

/* ==========================================================================
   BUSINESS CONTACT — confirmed information only. Do not invent.
   ========================================================================== */

export const BUSINESS_NAME = 'Ultra Quad Marrakech';
export const PHONE_NUMBER = '+212 687 502 126';
export const PHONE_NUMBER_ALT = '+212 710 592 922';
export const PHONE_CALL_URL = 'tel:+212687502126';
export const WHATSAPP_RAW_NUMBER = '212687502126';
export const EMAIL_ADDRESS = 'ultraquadmarrakech@gmail.com';
export const LOCATION_TEXT = 'Agafay / Marrakech, Morocco';

export const SOCIAL_LINKS = {
  instagram:
    'https://www.instagram.com/ultra_quad_marrakech09?igsh=bjFzZTBwOXI1cjFo',
  facebook: 'https://www.facebook.com/profile.php?id=61560068225815',
  tiktok: 'https://www.tiktok.com/@ayoub_ultra?_r=1&_t=ZS-98tOS3tYq52',
  whatsapp: 'https://wa.me/212687502126',
  phone: 'tel:+212687502126',
};

/* --------------------------------------------------------------------------
   Pricing. EUR is the figure the business quotes; USD matches the published
   reference site; MAD is the local dirham equivalent.
   -------------------------------------------------------------------------- */

const price = (eur: number, usd: number, mad: number): Price => ({ eur, usd, mad });

const P_20 = price(20, 22, 220);
const P_25 = price(25, 27, 270);
const P_80 = price(80, 86, 860);
const P_150 = price(150, 162, 1620);

/* --------------------------------------------------------------------------
   Offers, grouped per experience.
   -------------------------------------------------------------------------- */

const quadOffers: Offer[] = [
  {
    id: 'quad-1',
    experience: 'quad',
    index: '01',
    title: 'Quad Ride + Tea Break + Photo Stops',
    summary:
      'The signature run through the Palmeraie tracks, broken by a mint tea stop and the best viewpoints for photographs.',
    price: P_20,
    duration: '2 h approx.',
    included: ['Quad + fuel', 'Helmet & goggles', 'Local guide', 'Mint tea break', 'Photo stops'],
    image: '/images/quad-offer-1.png',
    bookable: true,
  },
  {
    id: 'quad-2',
    experience: 'quad',
    index: '02',
    title: 'Quad Ride + Photo Stops + Tea Break + Camel Ride',
    summary:
      'The full afternoon: engine first, then the slow pace of a camel through the palm groves.',
    price: P_25,
    duration: '3 h approx.',
    included: [
      'Quad + fuel',
      'Helmet & goggles',
      'Local guide',
      'Mint tea break',
      'Photo stops',
      'Camel ride',
    ],
    image: '/images/quad-offer-2.png',
    bookable: true,
  },
];

const buggyOffers: Offer[] = [
  {
    id: 'buggy-1',
    experience: 'buggy',
    index: '01',
    title: 'Buggy 800cc Ride + Tea Break + Photo Stops',
    summary:
      'Two seats, 800cc, and open desert track. Mint tea and photo stops along the route.',
    price: P_80,
    duration: '2 h approx.',
    included: ['Buggy 800cc + fuel', 'Helmet & goggles', 'Local guide', 'Mint tea break', 'Photo stops'],
    image: '/images/buggy-offer-1.png',
    bookable: true,
  },
  {
    id: 'buggy-2',
    experience: 'buggy',
    index: '02',
    title: 'Buggy Ride + Camel Ride + Photo Stops + Tea Break',
    summary:
      'The buggy circuit paired with a camel ride through the Palmeraie, with tea and photo stops.',
    price: P_80,
    duration: '3 h approx.',
    included: [
      'Buggy 800cc + fuel',
      'Helmet & goggles',
      'Local guide',
      'Camel ride',
      'Mint tea break',
      'Photo stops',
    ],
    image: '/images/buggy-offer-2.png',
    bookable: true,
  },
];

const camelOffers: Offer[] = [
  {
    id: 'camel-1',
    experience: 'camel',
    index: '01',
    title: 'Camel Ride in the Palmeraie',
    summary:
      'A traditional ride at walking pace through the palm groves — the oldest way to read this landscape.',
    price: P_80,
    duration: 'On request',
    included: ['Camel & handler', 'Local guide', 'Photo stops'],
    image: '/images/camel-offer.png',
    bookable: true,
  },
];

const balloonOffers: Offer[] = [
  {
    id: 'balloon-1',
    experience: 'hot-air-balloon',
    index: '01',
    title: 'Balloon Flight + Breakfast + Transport + 1 h Quad + 1 h Camel',
    summary:
      'Sunrise from the basket, breakfast on landing, then an hour of quad and an hour of camel. The complete day.',
    price: P_150,
    duration: 'Half day',
    included: [
      'Hot air balloon flight',
      'Breakfast',
      'Transport',
      '1 h quad ride',
      '1 h camel ride',
    ],
    image: '/images/balloon-offer.png',
    bookable: true,
  },
];

/* Motocross and paragliding: the business has not published packages or
   prices for these. Enquiry-only — never invent a figure. */
const motocrossOffers: Offer[] = [];
const paraglidingOffers: Offer[] = [];

/* --------------------------------------------------------------------------
   Practical information shared across experiences.
   -------------------------------------------------------------------------- */

const basePractical = [
  { label: 'Meeting point', value: 'Agafay / Marrakech, Morocco' },
  { label: 'Pickup & drop-off', value: 'Included at your hotel in Marrakech' },
  { label: 'Operator', value: 'Local & organized' },
  { label: 'Booking', value: 'WhatsApp — fast reply' },
];

/* --------------------------------------------------------------------------
   The six experiences.
   -------------------------------------------------------------------------- */

export const EXPERIENCES: Experience[] = [
  {
    slug: 'quad',
    index: '01',
    name: 'Quad',
    tagline: 'Desert Quad Adventure',
    intro: 'Explore the Moroccan desert on an unforgettable quad adventure.',
    descriptionTitle: 'Quad: The Off-Road Adventure Vehicle',
    description:
      'The quad is a four-wheel all-terrain vehicle built for difficult surfaces such as trails, dunes and rocky terrain. It offers great handling for leisure, exploration and extreme sports.',
    heroImage: '/images/hero-quad.png',
    featureImage: '/images/feature-quad.jpg',
    location: 'Agafay / Marrakech, Morocco',
    startingPrice: P_20,
    practical: basePractical,
    includedServices: [
      'Quad and fuel',
      'Helmet and protective goggles',
      'Experienced local guide',
      'Mint tea break',
      'Hotel pickup and drop-off',
    ],
    offers: quadOffers,
    gallery: [
      { id: 'quad-g1', src: '/images/gallery-1.jpg', title: 'Quad in the Palmeraie' },
      { id: 'quad-g2', src: '/images/gallery-2.jpg', title: 'Sunset desert track' },
      { id: 'quad-g3', src: '/images/quad-offer-1.png', title: 'Tea break on the trail' },
      { id: 'quad-g4', src: '/images/quad-offer-2.png', title: 'Quad and camel combination' },
    ],
  },
  {
    slug: 'buggy',
    index: '02',
    name: 'Buggy',
    tagline: 'Desert Buggy Adventure',
    intro: 'Take on the desert track behind the wheel of an 800cc buggy.',
    descriptionTitle: null,
    description: null,
    heroImage: '/images/hero-buggy.png',
    featureImage: '/images/feature-buggy.jpg',
    location: 'Agafay / Marrakech, Morocco',
    startingPrice: P_80,
    practical: basePractical,
    includedServices: [
      'Buggy 800cc and fuel',
      'Helmet and protective goggles',
      'Experienced local guide',
      'Mint tea break',
      'Hotel pickup and drop-off',
    ],
    offers: buggyOffers,
    gallery: [
      { id: 'buggy-g1', src: '/images/feature-buggy.jpg', title: 'Buggy in the desert' },
      { id: 'buggy-g2', src: '/images/buggy-offer-1.png', title: 'Buggy 800cc on the track' },
      { id: 'buggy-g3', src: '/images/buggy-offer-2.png', title: 'Buggy and camel combination' },
      { id: 'buggy-g4', src: '/images/gallery-4.png', title: 'Agafay desert excursion' },
    ],
  },
  {
    slug: 'camel',
    index: '03',
    name: 'Camel',
    tagline: 'Authentic Camel Desert Experience',
    intro: 'Cross the palm groves at the oldest pace in Morocco.',
    descriptionTitle: 'Camel Ride: Experience the Charm of Desert Travel in the Palmeraie',
    description:
      'A camel ride in the Palmeraie offers a unique opportunity to explore lush palm groves and desert landscapes at a relaxed pace, providing a traditional and scenic way to experience the region\u2019s natural beauty.',
    heroImage: '/images/hero-camel.png',
    featureImage: '/images/feature-camel.jpg',
    location: 'Agafay / Marrakech, Morocco',
    startingPrice: P_80,
    practical: basePractical,
    includedServices: [
      'Camel and experienced handler',
      'Local guide',
      'Photo stops',
      'Hotel pickup and drop-off',
    ],
    offers: camelOffers,
    gallery: [
      { id: 'camel-g1', src: '/images/feature-camel.jpg', title: 'Camel in the Palmeraie' },
      { id: 'camel-g2', src: '/images/camel-offer.png', title: 'Camel ride at golden hour' },
      { id: 'camel-g3', src: '/images/gallery-3.png', title: 'Palmeraie adventure' },
    ],
  },
  {
    slug: 'hot-air-balloon',
    index: '04',
    name: 'Hot Air Balloon',
    tagline: 'Hot Air Balloon Experience',
    intro: 'Watch the Atlas light up from the basket at sunrise.',
    descriptionTitle: null,
    description: null,
    heroImage: '/images/hero-balloon.png',
    featureImage: '/images/feature-balloon.jpg',
    location: 'Agafay / Marrakech, Morocco',
    startingPrice: P_150,
    practical: basePractical,
    includedServices: [
      'Hot air balloon flight',
      'Breakfast',
      'Transport',
      'Quad ride',
      'Camel ride',
    ],
    offers: balloonOffers,
    gallery: [
      { id: 'balloon-g1', src: '/images/feature-balloon.jpg', title: 'Hot air balloon experience' },
      { id: 'balloon-g2', src: '/images/balloon-offer.png', title: 'Sunrise flight over Marrakech' },
      { id: 'balloon-g3', src: '/images/gallery-2.jpg', title: 'Sunrise over the desert' },
    ],
  },
  {
    slug: 'motocross',
    index: '05',
    name: 'Motocross',
    tagline: 'Motocross Experience',
    intro: 'Ride the open desert on two wheels.',
    descriptionTitle: null,
    description: null,
    heroImage: '/images/hero-motocross.png',
    featureImage: '/images/feature-motocross.png',
    location: 'Agafay / Marrakech, Morocco',
    startingPrice: null,
    practical: [
      { label: 'Meeting point', value: 'Agafay / Marrakech, Morocco' },
      { label: 'Pickup & drop-off', value: 'Included at your hotel in Marrakech' },
      { label: 'Operator', value: 'Local & organized' },
      { label: 'Booking', value: 'WhatsApp — details on request' },
    ],
    includedServices: [],
    offers: motocrossOffers,
    gallery: [
      { id: 'moto-g1', src: '/images/hero-motocross.png', title: 'Motocross in the Agafay desert' },
      { id: 'moto-g2', src: '/images/feature-motocross.png', title: 'Motocross rider on desert clay' },
    ],
  },
  {
    slug: 'paragliding',
    index: '06',
    name: 'Paragliding',
    tagline: 'Paragliding Experience',
    intro: 'See the Palmeraie and the Atlas from the air.',
    descriptionTitle: null,
    description: null,
    heroImage: '/images/hero-paragliding.png',
    featureImage: '/images/feature-paragliding.png',
    location: 'Agafay / Marrakech, Morocco',
    startingPrice: null,
    practical: [
      { label: 'Meeting point', value: 'Agafay / Marrakech, Morocco' },
      { label: 'Pickup & drop-off', value: 'Included at your hotel in Marrakech' },
      { label: 'Operator', value: 'Local & organized' },
      { label: 'Booking', value: 'WhatsApp — details on request' },
    ],
    includedServices: [],
    offers: paraglidingOffers,
    gallery: [
      { id: 'para-g1', src: '/images/hero-paragliding.png', title: 'Paragliding above Marrakech' },
      { id: 'para-g2', src: '/images/feature-paragliding.png', title: 'Canopy preparation on the hillside' },
    ],
  },
];

export const EXPERIENCE_MAP: Record<ExperienceSlug, Experience> = EXPERIENCES.reduce(
  (acc, exp) => {
    acc[exp.slug] = exp;
    return acc;
  },
  {} as Record<ExperienceSlug, Experience>,
);

export const ALL_OFFERS: Offer[] = EXPERIENCES.flatMap((e) => e.offers);

export function getExperience(slug: string | undefined): Experience | undefined {
  if (!slug) return undefined;
  return EXPERIENCE_MAP[slug as ExperienceSlug];
}

export function getRelatedExperiences(slug: ExperienceSlug): Experience[] {
  return EXPERIENCES.filter((e) => e.slug !== slug);
}

export function findOffer(id: string): Offer | undefined {
  return ALL_OFFERS.find((o) => o.id === id);
}

/* --------------------------------------------------------------------------
   Site-wide gallery.
   -------------------------------------------------------------------------- */

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: 'g1', src: '/images/gallery-1.jpg', title: 'Quad in the Palmeraie' },
  { id: 'g2', src: '/images/feature-buggy.jpg', title: 'Buggy in the desert' },
  { id: 'g3', src: '/images/gallery-2.jpg', title: 'Sunset desert track' },
  { id: 'g4', src: '/images/gallery-3.png', title: 'Palmeraie adventure' },
  { id: 'g5', src: '/images/gallery-4.png', title: 'Agafay desert excursion' },
  { id: 'g6', src: '/images/feature-balloon.jpg', title: 'Hot air balloon experience' },
  { id: 'g7', src: '/images/feature-camel.jpg', title: 'Camel ride in the Palmeraie' },
  { id: 'g8', src: '/images/hero-paragliding.png', title: 'Paragliding above the Atlas' },
];

/* --------------------------------------------------------------------------
   Landscape section.
   -------------------------------------------------------------------------- */

export const PALMERAIE_TEXT =
  'Explore the beauty of the Palmeraie with Ultra Quad, offering thrilling quad rides through scenic desert landscapes and palm groves for an unforgettable adventure in Marrakech.';

export const KEY_LOCATIONS = [
  {
    name: 'Marrakech',
    note: 'The red city — every expedition starts at your hotel door.',
    image: '/images/gallery-3.png',
  },
  {
    name: 'Palmeraie',
    note: 'Thousands of palms, sand tracks and irrigation channels north of the city.',
    image: '/images/gallery-1.jpg',
  },
  {
    name: 'Agafay',
    note: 'The stone desert. Lunar hills, no dunes, the Atlas on the horizon.',
    image: '/images/gallery-4.png',
  },
];
