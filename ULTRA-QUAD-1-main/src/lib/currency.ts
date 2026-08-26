import type { Currency, Price } from '../types';

export const CURRENCIES: { code: Currency; symbol: string; label: string }[] = [
  { code: 'USD', symbol: '$', label: 'US Dollar' },
  { code: 'EUR', symbol: '\u20ac', label: 'Euro' },
  { code: 'MAD', symbol: 'DH', label: 'Moroccan Dirham' },
];

export function amountFor(price: Price, currency: Currency): number {
  switch (currency) {
    case 'USD':
      return price.usd;
    case 'EUR':
      return price.eur;
    case 'MAD':
      return price.mad;
  }
}

/** "$22" / "22 €" / "220 DH" — symbol placement follows local convention. */
export function formatPrice(price: Price | null, currency: Currency): string {
  if (!price) return 'On request';
  const amount = amountFor(price, currency);
  switch (currency) {
    case 'USD':
      return `$${amount}`;
    case 'EUR':
      return `${amount}\u00a0\u20ac`;
    case 'MAD':
      return `${amount}\u00a0DH`;
  }
}

/** Renders every currency at once, for the booking summary. */
export function formatAllCurrencies(price: Price | null): string {
  if (!price) return 'On request';
  return `$${price.usd} / ${price.eur}\u00a0\u20ac / ${price.mad}\u00a0DH`;
}

export function multiplyPrice(price: Price, qty: number): Price {
  return { eur: price.eur * qty, usd: price.usd * qty, mad: price.mad * qty };
}
