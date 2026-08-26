import { Experience, ExperienceSlug } from './types';

/* ---------------------------------------------------------------------------
   BUSINESS CONTACT — confirmed from reference
--------------------------------------------------------------------------- */
export const BUSINESS_NAME = 'Ultra Quad Marrakech';
export const PHONE_NUMBER = '+212 687 502 126';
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

export const PALMERAIE_TEXT =
  'The desert is more than a backdrop. Explore the beauty of the Palmeraie with Ultra Quad — thrilling rides through scenic desert landscapes and palm groves for an unforgettable adventure in Marrakech.';

export const KEY_LOCATIONS = ['Marrakech', 'Palmeraie', 'Agafay'];

export const DETAILS = [
  { label: 'Base', value: 'Marrakech, Morocco' },
  { label: 'Terrain', value: 'Agafay / Marrakech, Morocco' },
  { label: 'Operation', value: 'Local & organized' },
  { label: 'Transfer', value: 'Pickup & drop-off included at your hotel' },
  { label: 'Support', value: 'Fast WhatsApp reply' },
];

/* Build a WhatsApp deep link with a pre-filled message. */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_RAW_NUMBER}?text=${encodeURIComponent(message)}`;
}

/* ---------------------------------------------------------------------------
   EXPERIENCES — data-driven. Confirmed content preserved; missing info marked
   with [placeholder] copy and null prices instead of invented facts.
--------------------------------------------------------------------------- */
export const EXPERIENCES: Experience[] = [
  {
    slug: 'quad',
    number: '01',
    name: 'QUAD',
    tagline: 'Desert Quad Adventure',
    shortDescription:
      'Explore the Moroccan desert on an unforgettable quad adventure across trails, dunes and palm groves.',
    heroImage: '/images/hero-quad.png',
    detailTitle: 'Quad: The Off-Road Adventure Vehicle',
    detailBody:
      'The quad is a four-wheel all-terrain vehicle built for difficult surfaces such as trails, dunes and rocky terrain. It offers great handling for leisure, exploration and extreme sports — perfect for discovering the landscapes around Marrakech.',
    location: 'Agafay / Marrakech, Morocco',
    startingPrice: '$22',
    gallery: [
      { src: '/images/gallery-1.jpg', title: 'Quad in Palmeraie' },
      { src: '/images/gallery-2.jpg', title: 'Sunset Desert Track' },
      { src: '/images/quad-offer-1.png', title: 'Trail Ride' },
      { src: '/images/quad-offer-2.png', title: 'Dune Crossing' },
    ],
    practical: [
      { label: 'Location', value: 'Agafay / Marrakech, Morocco' },
      { label: 'Booking', value: 'WhatsApp' },
      { label: 'Starting from', value: '$22 per person' },
      { label: 'Transfer', value: 'Hotel pickup & drop-off' },
    ],
    includes: [
      'Guided quad ride',
      'Traditional tea break',
      'Photo stops',
      'Safety briefing & equipment',
      'Hotel pickup & drop-off',
    ],
    offers: [
      {
        id: 'quad-1',
        title: 'QUAD RIDE + TEA BREAK + PHOTO STOPS',
        price: '$22',
        priceNum: 22,
        description:
          'A guided quad ride through the Palmeraie with a traditional tea break and scenic photo stops.',
        duration: '~2 hours',
        included: ['Guided quad ride', 'Tea break', 'Photo stops'],
        image: '/images/quad-offer-1.png',
        available: true,
      },
      {
        id: 'quad-2',
        title: 'QUAD RIDE + PHOTO STOPS + TEA BREAK + CAMEL RIDE',
        price: '$27',
        priceNum: 27,
        description:
          'The full experience — quad ride, photo stops, traditional tea break and an authentic camel ride.',
        duration: '~3 hours',
        included: ['Guided quad ride', 'Photo stops', 'Tea break', 'Camel ride'],
        image: '/images/quad-offer-2.png',
        available: true,
      },
    ],
  },
  {
    slug: 'buggy',
    number: '02',
    name: 'BUGGY',
    tagline: 'Desert Buggy Adventure',
    shortDescription:
      'Power across the desert in a rugged off-road buggy built for dunes and open terrain.',
    heroImage: '/images/hero-buggy.png',
    detailTitle: 'Buggy: Raw Power on the Dunes',
    detailBody:
      'The desert buggy is a powerful two-seat off-road machine built to conquer dunes and rough terrain with speed and control. A thrilling way to experience the Agafay desert.',
    location: 'Agafay / Marrakech, Morocco',
    startingPrice: null,
    gallery: [
      { src: '/images/buggy-offer-1.png', title: 'Buggy in the Desert' },
      { src: '/images/buggy-offer-2.png', title: 'Dune Run' },
      { src: '/images/gallery-4.png', title: 'Agafay Excursion' },
    ],
    practical: [
      { label: 'Location', value: 'Agafay / Marrakech, Morocco' },
      { label: 'Booking', value: 'WhatsApp' },
      { label: 'Starting from', value: 'On request' },
      { label: 'Transfer', value: 'Hotel pickup & drop-off' },
    ],
    includes: [
      'Guided buggy ride',
      'Photo stops',
      'Safety briefing & equipment',
      'Hotel pickup & drop-off',
    ],
    offers: [
      {
        id: 'buggy-1',
        title: 'BUGGY 800CC + TEA BREAK + PHOTO STOPS',
        price: 'On request',
        priceNum: null,
        description:
          'A guided ride in an 800cc buggy with a traditional tea break and photo stops. [Price to be confirmed via WhatsApp.]',
        duration: '~2 hours',
        included: ['800cc buggy ride', 'Tea break', 'Photo stops'],
        image: '/images/buggy-offer-1.png',
        available: true,
      },
      {
        id: 'buggy-2',
        title: 'BUGGY + CAMEL RIDE + PHOTO STOPS + TEA BREAK',
        price: 'On request',
        priceNum: null,
        description:
          'Combine the buggy ride with an authentic camel ride, photo stops and a tea break. [Price to be confirmed via WhatsApp.]',
        duration: '~3 hours',
        included: ['Buggy ride', 'Camel ride', 'Photo stops', 'Tea break'],
        image: '/images/buggy-offer-2.png',
        available: true,
      },
    ],
  },
  {
    slug: 'camel',
    number: '03',
    name: 'CAMEL',
    tagline: 'Authentic Camel Desert Experience',
    shortDescription:
      'Ride through the Palmeraie at a relaxed pace and experience the traditional charm of desert travel.',
    heroImage: '/images/hero-camel.png',
    detailTitle: 'Camel Ride: The Charm of Desert Travel',
    detailBody:
      'A camel ride in the Palmeraie offers a unique opportunity to explore lush palm groves and desert landscapes at a relaxed pace — a traditional and scenic way to experience the region\u2019s natural beauty.',
    location: 'Agafay / Marrakech, Morocco',
    startingPrice: null,
    gallery: [
      { src: '/images/camel-offer.png', title: 'Camel in the Palmeraie' },
      { src: '/images/gallery-3.png', title: 'Palmeraie Adventure' },
      { src: '/images/gallery-1.jpg', title: 'Palm Groves' },
    ],
    practical: [
      { label: 'Location', value: 'Agafay / Marrakech, Morocco' },
      { label: 'Booking', value: 'WhatsApp' },
      { label: 'Starting from', value: 'On request' },
      { label: 'Transfer', value: 'Hotel pickup & drop-off' },
    ],
    includes: [
      'Guided camel ride',
      'Palmeraie route',
      'Photo stops',
      'Hotel pickup & drop-off',
    ],
    offers: [
      {
        id: 'camel-1',
        title: 'CAMEL RIDE THROUGH THE PALMERAIE',
        price: 'On request',
        priceNum: null,
        description:
          'A relaxed guided camel ride through the palm groves of the Palmeraie. [Price to be confirmed via WhatsApp.]',
        duration: '~1 hour',
        included: ['Guided camel ride', 'Photo stops'],
        image: '/images/camel-offer.png',
        available: true,
      },
    ],
  },
  {
    slug: 'hot-air-balloon',
    number: '04',
    name: 'HOT AIR BALLOON',
    tagline: 'Hot Air Balloon Experience',
    shortDescription:
      'Rise above the desert at dawn for a breathtaking aerial view of the Marrakech landscape.',
    heroImage: '/images/hero-balloon.png',
    detailTitle: 'Hot Air Balloon: The Desert From Above',
    detailBody:
      'Float above the Moroccan desert at sunrise and take in sweeping views of the dunes, palm groves and distant Atlas Mountains. An unforgettable premium experience combining flight with ground adventures.',
    location: 'Marrakech, Morocco',
    startingPrice: null,
    gallery: [
      { src: '/images/balloon-offer.png', title: 'Balloon at Sunrise' },
      { src: '/images/gallery-2.jpg', title: 'Sunrise over the Desert' },
    ],
    practical: [
      { label: 'Location', value: 'Marrakech, Morocco' },
      { label: 'Booking', value: 'WhatsApp' },
      { label: 'Starting from', value: 'On request' },
      { label: 'Transfer', value: 'Hotel pickup & drop-off' },
    ],
    includes: [
      'Sunrise balloon flight',
      'Breakfast',
      'Transport',
      'Optional quad & camel add-ons',
    ],
    offers: [
      {
        id: 'balloon-1',
        title: 'BALLOON + BREAKFAST + TRANSPORT + QUAD + CAMEL',
        price: 'On request',
        priceNum: null,
        description:
          'A full VIP day: sunrise balloon flight, breakfast, transport, plus 1 hour of quad and 1 hour of camel riding. [Price to be confirmed via WhatsApp.]',
        duration: 'Half day',
        included: [
          'Sunrise balloon flight',
          'Breakfast',
          'Transport',
          '1h quad ride',
          '1h camel ride',
        ],
        image: '/images/balloon-offer.png',
        available: true,
      },
    ],
  },
  {
    slug: 'motocross',
    number: '05',
    name: 'MOTOCROSS',
    tagline: 'Motocross Experience',
    shortDescription:
      'Take on the desert trails on a motocross bike for a high-adrenaline off-road ride.',
    heroImage: '/images/feature-motocross.png',
    detailTitle: 'Motocross: Adrenaline Off-Road',
    detailBody:
      'Ride a motocross bike across the desert trails and tracks around Marrakech for a high-energy, adrenaline-fueled adventure. [Full details to be confirmed — contact us on WhatsApp.]',
    location: 'Agafay / Marrakech, Morocco',
    startingPrice: null,
    gallery: [
      { src: '/images/feature-motocross.png', title: 'Motocross Desert Track' },
      { src: '/images/gallery-2.jpg', title: 'Desert Trail' },
    ],
    practical: [
      { label: 'Location', value: 'Agafay / Marrakech, Morocco' },
      { label: 'Booking', value: 'WhatsApp' },
      { label: 'Starting from', value: 'On request' },
      { label: 'Transfer', value: 'Hotel pickup & drop-off' },
    ],
    includes: [
      'Motocross bike & equipment',
      'Guided trail ride',
      'Safety briefing',
      'Hotel pickup & drop-off',
    ],
    offers: [
      {
        id: 'motocross-1',
        title: 'GUIDED MOTOCROSS TRAIL RIDE',
        price: 'On request',
        priceNum: null,
        description:
          'A guided motocross ride across desert trails with equipment and safety briefing included. [Price and duration to be confirmed via WhatsApp.]',
        duration: 'On request',
        included: ['Motocross bike', 'Equipment', 'Guided trail ride'],
        image: '/images/feature-motocross.png',
        available: true,
      },
    ],
  },
  {
    slug: 'paragliding',
    number: '06',
    name: 'PARAGLIDING',
    tagline: 'Paragliding Experience',
    shortDescription:
      'Soar above the Moroccan desert and take in the landscape from a bird\u2019s-eye view.',
    heroImage: '/images/feature-paragliding.png',
    detailTitle: 'Paragliding: Freedom in the Sky',
    detailBody:
      'Glide above the desert and palm groves for a serene, panoramic view of the Marrakech landscape. [Full details to be confirmed — contact us on WhatsApp.]',
    location: 'Marrakech, Morocco',
    startingPrice: null,
    gallery: [
      { src: '/images/feature-paragliding.png', title: 'Paragliding over the Desert' },
      { src: '/images/gallery-4.png', title: 'Aerial Desert View' },
    ],
    practical: [
      { label: 'Location', value: 'Marrakech, Morocco' },
      { label: 'Booking', value: 'WhatsApp' },
      { label: 'Starting from', value: 'On request' },
      { label: 'Transfer', value: 'Hotel pickup & drop-off' },
    ],
    includes: [
      'Tandem paragliding flight',
      'Equipment',
      'Certified pilot',
      'Hotel pickup & drop-off',
    ],
    offers: [
      {
        id: 'paragliding-1',
        title: 'TANDEM PARAGLIDING FLIGHT',
        price: 'On request',
        priceNum: null,
        description:
          'A tandem paragliding flight with a certified pilot over the Marrakech desert. [Price and duration to be confirmed via WhatsApp.]',
        duration: 'On request',
        included: ['Tandem flight', 'Equipment', 'Certified pilot'],
        image: '/images/feature-paragliding.png',
        available: true,
      },
    ],
  },
];

export function getExperience(slug: string): Experience | undefined {
  return EXPERIENCES.find((e) => e.slug === slug);
}

export function getRelatedExperiences(slug: string): Experience[] {
  return EXPERIENCES.filter((e) => e.slug !== slug);
}

/* Homepage gallery — curated across experiences */
export const GALLERY_IMAGES = [
  { id: 'g1', src: '/images/gallery-1.jpg', title: 'Quad in Palmeraie' },
  { id: 'g2', src: '/images/gallery-2.jpg', title: 'Sunset Desert Track' },
  { id: 'g3', src: '/images/gallery-3.png', title: 'Palmeraie Adventure' },
  { id: 'g4', src: '/images/gallery-4.png', title: 'Agafay Desert Excursion' },
  { id: 'g5', src: '/images/balloon-offer.png', title: 'Hot Air Balloon Experience' },
  { id: 'g6', src: '/images/feature-motocross.png', title: 'Motocross Track' },
  { id: 'g7', src: '/images/camel-offer.png', title: 'Palmeraie Camel Ride' },
  { id: 'g8', src: '/images/feature-paragliding.png', title: 'Paragliding Flight' },
];

export const NAV_LINKS: { label: string; to: string }[] = [
  { label: 'Experiences', to: '/experiences' },
  { label: 'Offers', to: '/offers' },
  { label: 'Details', to: '/details' },
  { label: 'Contact', to: '/contact' },
];

export const EXPERIENCE_SLUGS: ExperienceSlug[] = EXPERIENCES.map((e) => e.slug);
