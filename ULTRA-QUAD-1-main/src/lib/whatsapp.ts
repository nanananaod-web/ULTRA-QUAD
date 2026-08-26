import { WHATSAPP_RAW_NUMBER } from '../data';
import type { Experience, Offer } from '../types';
import { formatAllCurrencies, multiplyPrice } from './currency';

export interface ReservationDetails {
  experience: Experience;
  offer: Offer | null;
  date: string;
  people: number;
  name: string;
  phone: string;
  message: string;
}

function buildUrl(text: string): string {
  return `https://wa.me/${WHATSAPP_RAW_NUMBER}?text=${encodeURIComponent(text)}`;
}

/** Generic contact link — no reservation attached. */
export function whatsappUrl(text?: string): string {
  return buildUrl(
    text ??
      'Hello Ultra Quad Marrakech, I would like some information about your desert experiences.',
  );
}

/**
 * Pre-filled reservation message. Prices are quoted in all three currencies so
 * there is no ambiguity between what the visitor saw and what we received.
 */
export function reservationUrl(d: ReservationDetails): string {
  const lines: string[] = ['Hello Ultra Quad Marrakech,', ''];

  if (d.offer && d.offer.price) {
    lines.push('I would like to book:');
  } else {
    lines.push('I would like to enquire about:');
  }
  lines.push('');
  lines.push(`Experience: ${d.experience.name}`);

  if (d.offer) {
    lines.push(`Offer: ${d.offer.title}`);
  }

  if (d.offer?.price) {
    lines.push(`Price: ${formatAllCurrencies(d.offer.price)} per person`);
  } else {
    lines.push('Price: on request');
  }

  if (d.date) lines.push(`Date: ${d.date}`);
  lines.push(`People: ${d.people}`);

  if (d.offer?.price && d.people > 1) {
    lines.push(`Estimated total: ${formatAllCurrencies(multiplyPrice(d.offer.price, d.people))}`);
  }

  lines.push('');
  lines.push(`Name: ${d.name}`);
  if (d.phone) lines.push(`Phone: ${d.phone}`);
  if (d.message.trim()) {
    lines.push('');
    lines.push(`Message: ${d.message.trim()}`);
  }

  lines.push('');
  lines.push('Thank you.');

  return buildUrl(lines.join('\n'));
}

/** Enquiry link used by experiences with no published packages. */
export function enquiryUrl(experience: Experience): string {
  return buildUrl(
    [
      'Hello Ultra Quad Marrakech,',
      '',
      `I would like more information about the ${experience.name} experience`,
      `(${experience.tagline}) — availability, duration and price.`,
      '',
      'Thank you.',
    ].join('\n'),
  );
}
