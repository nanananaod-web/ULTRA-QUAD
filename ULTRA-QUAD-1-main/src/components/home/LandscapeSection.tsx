import { PALMERAIE_TEXT, KEY_LOCATIONS } from '../../data';

export function LandscapeSection() {
  return (
    <section className="relative overflow-hidden border-y border-line">
      <img
        src="/images/gallery-3.png"
        alt="Palmeraie palm groves and desert landscape near Marrakech"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-paper/80" />

      <div className="relative mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
        <div className="max-w-3xl">
          <span className="eyebrow text-clay">The Landscape</span>
          <p className="mt-6 text-balance font-display text-2xl uppercase leading-tight text-ink md:text-4xl">
            The desert is more than a backdrop.
          </p>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink/85">
            {PALMERAIE_TEXT}
          </p>
        </div>

        <div className="mt-14 flex flex-wrap gap-px border border-line bg-line">
          {KEY_LOCATIONS.map((loc, i) => (
            <div
              key={loc}
              className="flex flex-1 flex-col gap-2 bg-panel px-8 py-8 min-w-[160px]"
            >
              <span className="font-display text-xs uppercase tracking-widest text-muted">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="font-display text-2xl uppercase text-ink">{loc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
