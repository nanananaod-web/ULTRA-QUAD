import { Link } from 'react-router-dom';
import {
  EMAIL_ADDRESS,
  EXPERIENCES,
  LOCATION_TEXT,
  PHONE_NUMBER,
  SOCIAL_LINKS,
} from '../../data';
import { useSite } from '../../lib/site-context';
import { ArrowGlyph, Section } from '../ui/Primitives';

const SOCIALS = [
  { key: 'instagram', label: 'Instagram', href: SOCIAL_LINKS.instagram },
  { key: 'facebook', label: 'Facebook', href: SOCIAL_LINKS.facebook },
  { key: 'tiktok', label: 'TikTok', href: SOCIAL_LINKS.tiktok },
  { key: 'whatsapp', label: 'WhatsApp', href: SOCIAL_LINKS.whatsapp },
];

export function Footer() {
  const { t } = useSite();

  return (
    <Section as="footer" className="border-t border-border bg-background pt-16 pb-10 lg:pt-24">
      {/* Big wordmark + CTA */}
      <div className="flex flex-col gap-10 border-b border-border pb-12 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-4">
            <img
              src="/images/logo.png"
              alt=""
              width={56}
              height={56}
              className="h-12 w-12 object-contain lg:h-14 lg:w-14"
            />
            <span className="type-display text-[clamp(2rem,5vw,3.75rem)]">Ultra Quad</span>
          </div>
          <p className="type-label text-primary">{t('footer.tagline')}</p>
          <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
            {t('footer.blurb')}
          </p>
        </div>

        <a
          href={SOCIAL_LINKS.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="group/btn type-label inline-flex w-full items-center justify-between gap-4 bg-primary px-7 py-5 text-primary-foreground transition-colors duration-300 hover:bg-[#a83817] sm:w-auto"
        >
          {t('cta.bookViaWhatsapp')}
          <ArrowGlyph className="text-base" />
        </a>
      </div>

      {/* Columns */}
      <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          <p className="type-label text-muted-foreground">{t('footer.explore')}</p>
          <ul className="flex flex-col gap-2.5">
            {EXPERIENCES.map((exp) => (
              <li key={exp.slug}>
                <Link
                  to={`/experiences/${exp.slug}`}
                  className="group/card flex items-baseline gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span className="type-index text-[0.5625rem] text-primary">{exp.index}</span>
                  {exp.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <p className="type-label text-muted-foreground">{t('footer.about')}</p>
          <ul className="flex flex-col gap-2.5">
            <li>
              <Link
                to="/experiences"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {t('nav.experiences')}
              </Link>
            </li>
            <li>
              <Link
                to="/offers"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {t('nav.offers')}
              </Link>
            </li>
            <li>
              <Link
                to="/details"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {t('nav.details')}
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {t('nav.contact')}
              </Link>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <p className="type-label text-muted-foreground">{t('contact.title')}</p>
          <ul className="flex flex-col gap-2.5 text-sm">
            <li>
              <a
                href={SOCIAL_LINKS.phone}
                className="text-muted-foreground transition-colors hover:text-foreground"
                dir="ltr"
              >
                {PHONE_NUMBER}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="break-all text-muted-foreground transition-colors hover:text-foreground"
              >
                {EMAIL_ADDRESS}
              </a>
            </li>
            <li className="text-muted-foreground">{LOCATION_TEXT}</li>
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <p className="type-label text-muted-foreground">{t('social.title')}</p>
          <ul className="flex flex-col gap-2.5">
            {SOCIALS.map((s) => (
              <li key={s.key}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/card inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {s.label}
                  <ArrowGlyph className="text-xs opacity-0 transition-opacity group-hover/card:opacity-100" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="type-label text-muted-foreground">{t('footer.rights')}</p>
        <p className="type-label text-muted-foreground/70">{t('footer.regions')}</p>
      </div>
    </Section>
  );
}
