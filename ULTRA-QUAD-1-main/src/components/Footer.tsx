import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import {
  SOCIAL_LINKS,
  PHONE_NUMBER,
  EMAIL_ADDRESS,
  LOCATION_TEXT,
} from '../data';
import {
  InstagramIcon,
  FacebookIcon,
  TikTokIcon,
  WhatsAppIcon,
} from './ui/SocialIcons';

const socialButtons = [
  { key: 'instagram', href: SOCIAL_LINKS.instagram, label: 'Instagram', Icon: InstagramIcon },
  { key: 'facebook', href: SOCIAL_LINKS.facebook, label: 'Facebook', Icon: FacebookIcon },
  { key: 'tiktok', href: SOCIAL_LINKS.tiktok, label: 'TikTok', Icon: TikTokIcon },
  { key: 'whatsapp', href: SOCIAL_LINKS.whatsapp, label: 'WhatsApp', Icon: WhatsAppIcon },
];

const exploreLinks = [
  { label: 'Home', to: '/' },
  { label: 'Offers', to: '/offers' },
  { label: 'Details', to: '/details' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-panel">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center bg-clay font-display text-lg font-bold text-paper">
                UQ
              </span>
              <span className="font-display text-xl font-semibold uppercase tracking-[0.15em]">
                Ultra Quad Marrakech
              </span>
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
              Desert expeditions — Palmeraie &amp; Agafay, Morocco. Choose your
              experience and discover Morocco differently.
            </p>
            <div className="mt-8 flex items-center gap-3">
              {socialButtons.map(({ key, href, label, Icon }) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center border border-line text-ink transition-colors hover:border-clay hover:text-clay"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div className="md:col-span-3">
            <h3 className="eyebrow text-muted">Explore</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {exploreLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-ink transition-colors hover:text-clay"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="eyebrow text-muted">Contact</h3>
            <ul className="mt-5 flex flex-col gap-4 text-sm">
              <li className="flex flex-col">
                <span className="text-xs uppercase tracking-widest text-muted">Email</span>
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="break-all text-ink transition-colors hover:text-clay"
                >
                  {EMAIL_ADDRESS}
                </a>
              </li>
              <li className="flex flex-col">
                <span className="text-xs uppercase tracking-widest text-muted">Phone</span>
                <a
                  href={SOCIAL_LINKS.phone}
                  className="inline-flex items-center gap-2 text-ink transition-colors hover:text-clay"
                >
                  <Phone size={14} /> {PHONE_NUMBER}
                </a>
              </li>
              <li className="flex flex-col">
                <span className="text-xs uppercase tracking-widest text-muted">Address</span>
                <span className="text-ink">{LOCATION_TEXT}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-[0.65rem] uppercase tracking-[0.3em] text-muted sm:flex-row">
          <span>&copy; 2026 Ultra Quad Marrakech</span>
          <div className="flex gap-8">
            <span>Palmeraie</span>
            <span>Agafay</span>
            <span>Atlas</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
