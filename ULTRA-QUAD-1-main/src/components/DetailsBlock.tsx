import { MapPin, Compass, ShieldCheck, Car, MessageCircle } from 'lucide-react';
import { DETAILS } from '../data';

const icons = [MapPin, Compass, ShieldCheck, Car, MessageCircle];

export function DetailsBlock() {
  return (
    <div className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
      {DETAILS.map((item, i) => {
        const Icon = icons[i % icons.length];
        return (
          <div key={item.label} className="flex flex-col gap-4 bg-panel p-7">
            <Icon size={22} className="text-clay" aria-hidden="true" />
            <div>
              <p className="text-[0.6rem] uppercase tracking-[0.2em] text-muted">
                {item.label}
              </p>
              <p className="mt-1 text-sm font-medium leading-snug text-ink">
                {item.value}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
