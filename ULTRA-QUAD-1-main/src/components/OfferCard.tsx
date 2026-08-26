import { Check } from 'lucide-react';
import { Offer } from '../types';
import { Button } from './ui/Button';

interface OfferCardProps {
  offer: Offer;
  index: number;
  onBook: (offer: Offer) => void;
}

export function OfferCard({ offer, index, onBook }: OfferCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden border border-line bg-panel transition-all duration-300 hover:border-clay">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={offer.image || '/placeholder.svg'}
          alt={offer.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-panel/90 to-transparent" />
        <span className="absolute left-4 top-4 font-display text-xs uppercase tracking-[0.3em] text-ink/80">
          Offer {String(index + 1).padStart(2, '0')}
        </span>
        <span className="absolute bottom-4 right-4 bg-paper/80 px-3 py-1 font-display text-lg text-clay backdrop-blur">
          {offer.price}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3">
          <span className="font-display text-xs uppercase tracking-widest text-muted">
            {offer.duration}
          </span>
        </div>
        <h3 className="mt-2 font-display text-lg font-semibold uppercase leading-tight">
          {offer.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{offer.description}</p>

        <ul className="mt-5 flex flex-col gap-2">
          {offer.included.map((item) => (
            <li key={item} className="flex items-center gap-2 text-sm text-ink">
              <Check size={15} className="shrink-0 text-clay" />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <Button onClick={() => onBook(offer)} className="w-full">
            Book experience
          </Button>
        </div>
      </div>
    </article>
  );
}
