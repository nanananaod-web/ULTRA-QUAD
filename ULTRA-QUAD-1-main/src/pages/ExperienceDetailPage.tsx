import { useParams, Navigate, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Check } from 'lucide-react';
import { getExperience } from '../data';
import { Offer } from '../types';
import { useReservation } from '../context/ReservationContext';
import { Button, ButtonLink } from '../components/ui/Button';
import { SectionHeading } from '../components/ui/SectionHeading';
import { OfferCard } from '../components/OfferCard';
import { Gallery } from '../components/Gallery';
import { RelatedExperiences } from '../components/RelatedExperiences';

export function ExperienceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const experience = slug ? getExperience(slug) : undefined;
  const { openReservation } = useReservation();

  if (!experience) return <Navigate to="/experiences" replace />;

  const handleBook = (offer: Offer) => {
    openReservation({
      experienceName: experience.name,
      offerTitle: offer.title,
      price: offer.price,
    });
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative flex min-h-[75vh] items-end overflow-hidden">
        <img
          src={experience.heroImage || '/placeholder.svg'}
          alt={experience.name}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-paper via-paper/50 to-paper/20" />
        <div className="relative mx-auto w-full max-w-6xl px-5 pb-14 pt-32">
          <Link
            to="/experiences"
            className="mb-6 inline-flex items-center gap-2 font-display text-xs uppercase tracking-[0.25em] text-muted transition-colors hover:text-clay"
          >
            <ArrowLeft size={14} /> All experiences
          </Link>
          <span className="block font-display text-sm uppercase tracking-[0.35em] text-clay">
            {experience.number} — {experience.tagline}
          </span>
          <h1 className="mt-3 font-display text-5xl font-bold uppercase leading-none tracking-tight md:text-7xl">
            {experience.name}
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
            {experience.shortDescription}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Button
              onClick={() =>
                openReservation({ experienceName: experience.name, price: experience.startingPrice })
              }
            >
              Reserve now
            </Button>
            <span className="inline-flex items-center gap-2 font-display text-sm uppercase tracking-widest text-muted">
              <MapPin size={15} className="text-clay" />
              {experience.location}
            </span>
          </div>
        </div>
      </section>

      {/* About + practical */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <SectionHeading eyebrow="About" title={experience.detailTitle} align="left" />
            <p className="mt-6 text-pretty text-lg leading-relaxed text-muted">
              {experience.detailBody}
            </p>
            <h3 className="mt-10 font-display text-sm uppercase tracking-[0.25em] text-clay">
              What&apos;s included
            </h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {experience.includes.map((item) => (
                <li key={item} className="flex items-center gap-3 text-ink">
                  <Check size={16} className="shrink-0 text-clay" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <aside className="h-fit border border-line bg-panel p-7">
            <h3 className="font-display text-sm uppercase tracking-[0.25em] text-muted">
              Practical info
            </h3>
            <dl className="mt-5 flex flex-col divide-y divide-line">
              {experience.practical.map((row) => (
                <div key={row.label} className="flex items-center justify-between py-3">
                  <dt className="font-display text-xs uppercase tracking-widest text-muted">
                    {row.label}
                  </dt>
                  <dd className="text-right text-sm text-ink">{row.value}</dd>
                </div>
              ))}
            </dl>
            <ButtonLink
              to="/contact"
              variant="outline"
              className="mt-6 w-full justify-center"
            >
              Ask a question
            </ButtonLink>
          </aside>
        </div>
      </section>

      {/* Offers */}
      <section className="border-t border-line bg-panel/40 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            eyebrow="Offers"
            title={`${experience.name} packages`}
            description="Choose a package and reserve in seconds via WhatsApp."
          />
          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {experience.offers.map((offer, i) => (
              <OfferCard key={offer.id} offer={offer} index={i} onBook={handleBook} />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      {experience.gallery.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading eyebrow="Gallery" title="Moments from the ride" />
          <div className="mt-12">
            <Gallery images={experience.gallery} columns={3} />
          </div>
        </section>
      )}

      {/* Related */}
      <RelatedExperiences currentSlug={experience.slug} />
    </div>
  );
}
