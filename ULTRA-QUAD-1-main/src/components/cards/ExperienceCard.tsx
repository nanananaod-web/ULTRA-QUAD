import { Link } from 'react-router-dom';
import { formatPrice } from '../../lib/currency';
import { useSite } from '../../lib/site-context';
import type { Experience } from '../../types';
import { ArrowGlyph, cn } from '../ui/Primitives';

/**
 * The directory card. Photograph fills the frame, the index sits in the
 * corner, and price/offer count form a single meta line at the base.
 */
export function ExperienceCard({
  experience,
  index,
  featured,
}: {
  experience: Experience;
  index: number;
  featured?: boolean;
}) {
  const { t, currency } = useSite();
  const offerCount = experience.offers.length;

  return (
    <Link
      to={`/experiences/${experience.slug}`}
      className={cn(
        'group/card reveal relative flex flex-col justify-end overflow-hidden border border-border bg-card transition-colors duration-500 hover:border-primary/70',
        featured ? 'min-h-[30rem] lg:min-h-[38rem]' : 'min-h-[24rem] lg:min-h-[28rem]',
      )}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Image */}
      <div className="grain absolute inset-0">
        <img
          src={experience.featureImage}
          alt={experience.tagline}
          loading={index < 2 ? 'eager' : 'lazy'}
          className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover/card:scale-[1.06]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/5"
        />
      </div>

      {/* Index */}
      <span
        aria-hidden="true"
        className="type-index absolute start-5 top-5 text-xs text-foreground/50 lg:start-6 lg:top-6"
      >
        {experience.index}
      </span>

      {/* Body */}
      <div className="relative flex flex-col gap-3 p-5 lg:p-7">
        <p className="type-label text-primary">{experience.tagline}</p>

        <h3
          className={cn(
            'type-display text-balance',
            featured
              ? 'text-[clamp(2rem,4.5vw,3.5rem)]'
              : 'text-[clamp(1.75rem,3.5vw,2.5rem)]',
          )}
        >
          {experience.name}
        </h3>

        <p className="max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
          {experience.intro}
        </p>

        {/* Meta line */}
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border/70 pt-4">
          {experience.startingPrice ? (
            <p className="flex items-baseline gap-2">
              <span className="type-label text-muted-foreground">{t('exp.from')}</span>
              <span className="type-display-tight text-lg text-foreground">
                {formatPrice(experience.startingPrice, currency)}
              </span>
            </p>
          ) : (
            <p className="type-label text-muted-foreground">{t('exp.onRequest')}</p>
          )}

          {offerCount > 0 ? (
            <span className="type-label text-muted-foreground/70">
              {offerCount} {t('exp.offers')}
            </span>
          ) : null}

          <span className="type-label ms-auto flex items-center gap-2 text-foreground">
            {t('cta.explore')}
            <ArrowGlyph />
          </span>
        </div>
      </div>
    </Link>
  );
}
