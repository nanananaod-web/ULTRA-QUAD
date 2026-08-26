import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getRelatedExperiences } from '../data';
import { SectionHeading } from './ui/SectionHeading';

export function RelatedExperiences({ currentSlug }: { currentSlug: string }) {
  const related = getRelatedExperiences(currentSlug);

  return (
    <section className="border-t border-line bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading eyebrow="Keep exploring" title="Explore more experiences" />

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-5 md:gap-5">
          {related.map((exp) => (
            <Link
              key={exp.slug}
              to={`/experiences/${exp.slug}`}
              className="group relative aspect-[3/4] overflow-hidden border border-line transition-colors hover:border-clay"
            >
              <img
                src={exp.heroImage || '/placeholder.svg'}
                alt={`${exp.name} — ${exp.tagline}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-paper via-paper/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <h3 className="font-display text-sm font-semibold uppercase leading-tight md:text-base">
                  {exp.name}
                </h3>
                <span className="mt-1 inline-flex items-center gap-1 text-[0.65rem] uppercase tracking-widest text-clay-soft opacity-0 transition-opacity group-hover:opacity-100">
                  View <ArrowRight size={12} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
