import { ButtonLink } from '../ui/Button';
import { useReservation } from '../../context/ReservationContext';
import { Button } from '../ui/Button';
import { ChevronDown } from 'lucide-react';

export function HomeHero() {
  const { openReservation } = useReservation();

  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden">
      {/* Background */}
      <img
        src="/images/hero-quad.png"
        alt="Quad riding through the Moroccan desert near Marrakech"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-paper via-paper/55 to-paper/40" />
      <div className="absolute inset-0 grain opacity-60" />

      {/* Content */}
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-28 md:px-8 md:pb-24">
        <div className="animate-fade-up max-w-3xl">
          <p className="eyebrow text-sand">Marrakech / Desert &amp; Palm Groves</p>
          <p className="mt-6 font-display text-sm uppercase tracking-[0.3em] text-clay-soft">
            Desert Quad Adventure
          </p>
          <h1 className="mt-3 font-display text-7xl font-bold uppercase leading-[0.85] text-ink sm:text-8xl md:text-[9rem]">
            Quad
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-ink/90">
            Explore the Moroccan desert on an unforgettable quad adventure —
            across dunes, rocky trails and the palm groves of the Palmeraie.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/experiences/quad" size="lg">
              Discover Quad
            </ButtonLink>
            <Button
              variant="outline"
              size="lg"
              onClick={() =>
                openReservation({
                  experienceName: 'Quad',
                  offerTitle: null,
                  price: '$22',
                })
              }
            >
              Book now
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-ink/60">
        <ChevronDown className="animate-bounce" size={24} aria-hidden="true" />
      </div>
    </section>
  );
}
