import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { useReservation } from '../context/ReservationContext';
import { buildWhatsAppUrl, BUSINESS_NAME } from '../data';
import { Button } from './ui/Button';
import { WhatsAppIcon } from './ui/SocialIcons';

export function ReservationModal() {
  const { isOpen, seed, closeReservation } = useReservation();
  const dialogRef = useRef<HTMLDivElement>(null);
  const [date, setDate] = useState('');
  const [people, setPeople] = useState(2);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  // Reset form each time a new reservation is opened
  useEffect(() => {
    if (isOpen) {
      setDate('');
      setPeople(2);
      setName('');
      setPhone('');
      setMessage('');
    }
  }, [isOpen, seed]);

  // Escape to close + lock body scroll
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeReservation();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, closeReservation]);

  if (!isOpen || !seed) return null;

  const canSubmit = name.trim().length > 0 && date.length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    const lines = [
      `Hello ${BUSINESS_NAME},`,
      '',
      'I would like to book:',
      `Experience: ${seed.experienceName}`,
      seed.offerTitle ? `Offer: ${seed.offerTitle}` : null,
      seed.price ? `Price: ${seed.price}` : null,
      `Date: ${date}`,
      `People: ${people}`,
      `Name: ${name}`,
      phone ? `Phone / WhatsApp: ${phone}` : null,
      message ? `Message: ${message}` : null,
      '',
      'Thank you.',
    ].filter(Boolean);
    window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
    closeReservation();
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) closeReservation();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="reservation-title"
        className="animate-fade-up max-h-[92vh] w-full max-w-lg overflow-y-auto border border-line bg-panel no-scrollbar"
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-line p-6">
          <div>
            <p className="eyebrow text-clay">Reservation</p>
            <h2 id="reservation-title" className="mt-2 font-display text-2xl uppercase">
              Book your experience
            </h2>
          </div>
          <button
            onClick={closeReservation}
            aria-label="Close reservation"
            className="text-muted transition-colors hover:text-ink"
          >
            <X size={22} />
          </button>
        </div>

        {/* Summary */}
        <dl className="grid grid-cols-2 gap-px border-b border-line bg-line">
          <div className="bg-panel p-5">
            <dt className="text-[0.6rem] uppercase tracking-widest text-muted">Experience</dt>
            <dd className="mt-1 font-display text-lg uppercase">{seed.experienceName}</dd>
          </div>
          <div className="bg-panel p-5">
            <dt className="text-[0.6rem] uppercase tracking-widest text-muted">Price</dt>
            <dd className="mt-1 font-display text-lg text-clay">
              {seed.price ?? 'On request'}
            </dd>
          </div>
          {seed.offerTitle && (
            <div className="col-span-2 bg-panel p-5">
              <dt className="text-[0.6rem] uppercase tracking-widest text-muted">Selected offer</dt>
              <dd className="mt-1 text-sm leading-relaxed text-ink">{seed.offerTitle}</dd>
            </div>
          )}
        </dl>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-widest text-muted">Date</span>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="border border-line bg-paper px-3 py-2.5 text-sm text-ink outline-none focus:border-clay [color-scheme:dark]"
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-widest text-muted">People</span>
              <select
                value={people}
                onChange={(e) => setPeople(Number(e.target.value))}
                className="border border-line bg-paper px-3 py-2.5 text-sm text-ink outline-none focus:border-clay"
              >
                {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'person' : 'people'}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-widest text-muted">Name</span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="border border-line bg-paper px-3 py-2.5 text-sm text-ink outline-none placeholder:text-muted/60 focus:border-clay"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-widest text-muted">Phone / WhatsApp</span>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+212 ..."
              className="border border-line bg-paper px-3 py-2.5 text-sm text-ink outline-none placeholder:text-muted/60 focus:border-clay"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-widest text-muted">
              Message <span className="normal-case">(optional)</span>
            </span>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Anything we should know?"
              className="resize-none border border-line bg-paper px-3 py-2.5 text-sm text-ink outline-none placeholder:text-muted/60 focus:border-clay"
            />
          </label>

          <Button type="submit" size="lg" disabled={!canSubmit} className="mt-2 w-full">
            <WhatsAppIcon className="h-4 w-4" />
            Book via WhatsApp
          </Button>
          <p className="text-center text-[0.7rem] leading-relaxed text-muted">
            No online payment. Your details open a pre-filled WhatsApp message to
            confirm availability directly with our team.
          </p>
        </form>
      </div>
    </div>
  );
}
