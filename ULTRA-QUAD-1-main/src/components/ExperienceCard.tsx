import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Experience } from '../types';

export function ExperienceCard({ experience }: { experience: Experience }) {
  return (
    <Link
      to={`/experiences/${experience.slug}`}
      className="group relative flex flex-col overflow-hidden border border-line bg-panel transition-colors hover:border-clay focus-visible:border-clay"
      aria-label={`Explore ${experience.name} — ${experience.tagline}`}
    >
      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={experience.heroImage || '/placeholder.svg'}
          alt={`${experience.name} — ${experience.tagline}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-paper via-paper/25 to-transparent" />
        <span className="absolute left-4 top-4 font-display text-4xl font-bold text-ink/85">
          {experience.number}
        </span>
        {experience.startingPrice && (
          <span className="absolute right-4 top-4 bg-clay px-3 py-1 font-display text-xs uppercase tracking-widest text-paper">
            From {experience.startingPrice}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-2xl font-semibold uppercase leading-none">
          {experience.name}
        </h3>
        <p className="mt-1 text-sm font-medium text-clay-soft">{experience.tagline}</p>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">
          {experience.shortDescription}
        </p>
        <span className="mt-5 inline-flex items-center gap-1.5 font-display text-xs uppercase tracking-widest text-ink transition-colors group-hover:text-clay">
          Explore experience
          <ArrowUpRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </div>
    </Link>
  );
}
