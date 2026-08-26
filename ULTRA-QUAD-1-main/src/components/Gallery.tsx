import { useCallback, useEffect, useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export interface GalleryItem {
  src: string;
  title: string;
}

interface GalleryProps {
  images: GalleryItem[];
  /** grid columns on desktop */
  columns?: 3 | 4;
}

export function Gallery({ images, columns = 4 }: GalleryProps) {
  const [active, setActive] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % images.length)),
    [images.length],
  );
  const prev = useCallback(
    () => setActive((i) => (i === null ? i : (i - 1 + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [active, close, next, prev]);

  const gridCols =
    columns === 3
      ? 'sm:grid-cols-2 lg:grid-cols-3'
      : 'sm:grid-cols-2 lg:grid-cols-4';

  return (
    <>
      <div className={`grid grid-cols-2 gap-3 md:gap-4 ${gridCols}`}>
        {images.map((img, i) => (
          <button
            key={`${img.src}-${i}`}
            onClick={() => setActive(i)}
            className="group relative aspect-square overflow-hidden border border-line transition-colors hover:border-clay focus-visible:border-clay"
            aria-label={`Open image: ${img.title}`}
          >
            <img
              src={img.src || '/placeholder.svg'}
              alt={img.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-paper/80 to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
              <span className="font-display text-xs uppercase tracking-widest text-ink">
                {img.title}
              </span>
            </div>
          </button>
        ))}
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          <button
            onClick={close}
            aria-label="Close gallery"
            className="absolute right-4 top-4 text-ink/80 transition-colors hover:text-clay"
          >
            <X size={28} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/80 transition-colors hover:text-clay md:left-8"
          >
            <ChevronLeft size={40} />
          </button>
          <figure
            className="max-h-[85vh] max-w-4xl"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchStartX.current;
              if (dx > 50) prev();
              if (dx < -50) next();
              touchStartX.current = null;
            }}
          >
            <img
              src={images[active].src || '/placeholder.svg'}
              alt={images[active].title}
              className="max-h-[80vh] w-auto object-contain"
            />
            <figcaption className="mt-4 text-center font-display text-sm uppercase tracking-widest text-ink">
              {images[active].title}{' '}
              <span className="text-muted">
                — {active + 1} / {images.length}
              </span>
            </figcaption>
          </figure>
          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-ink/80 transition-colors hover:text-clay md:right-8"
          >
            <ChevronRight size={40} />
          </button>
        </div>
      )}
    </>
  );
}
