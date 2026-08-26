import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { EXPERIENCES, SOCIAL_LINKS } from '../../data';
import { CURRENCIES } from '../../lib/currency';
import { LANGS } from '../../lib/i18n';
import { useSite } from '../../lib/site-context';
import type { Currency, Lang } from '../../types';
import { ArrowGlyph, cn } from '../ui/Primitives';

/* --- Small dropdown used for both language and currency ------------------ */

function Switcher<T extends string>({
  value,
  options,
  onChange,
  label,
  wide,
}: {
  value: T;
  options: { code: T; label: string; hint?: string }[];
  onChange: (v: T) => void;
  label: string;
  wide?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const current = options.find((o) => o.code === value);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((v) => !v)}
        className="type-label flex items-center gap-1.5 px-2 py-2 text-foreground/70 transition-colors hover:text-foreground"
      >
        {current?.label ?? value}
        <span
          aria-hidden="true"
          className={cn('text-[0.5rem] transition-transform duration-200', open && 'rotate-180')}
        >
          &#9660;
        </span>
      </button>

      {open ? (
        <ul
          role="listbox"
          className={cn(
            'animate-scale-in absolute end-0 top-full z-50 mt-2 origin-top border border-border bg-card py-1 shadow-2xl shadow-black/50',
            wide ? 'min-w-[11rem]' : 'min-w-[8.5rem]',
          )}
        >
          {options.map((opt) => (
            <li key={opt.code} role="option" aria-selected={opt.code === value}>
              <button
                type="button"
                onClick={() => {
                  onChange(opt.code);
                  setOpen(false);
                }}
                className={cn(
                  'flex w-full items-center justify-between gap-3 px-3 py-2.5 text-start text-sm transition-colors',
                  opt.code === value
                    ? 'bg-primary/15 text-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                )}
              >
                <span>{opt.hint ?? opt.label}</span>
                <span className="type-label opacity-60">{opt.label}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

/* --- Header -------------------------------------------------------------- */

export function Header() {
  const { t, lang, setLang, currency, setCurrency } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const navItems = [
    { to: '/experiences', label: t('nav.experiences') },
    { to: '/offers', label: t('nav.offers') },
    { to: '/details', label: t('nav.details') },
    { to: '/contact', label: t('nav.contact') },
  ];

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500',
          scrolled || menuOpen
            ? 'border-b border-border bg-background/92 backdrop-blur-xl'
            : 'border-b border-transparent bg-gradient-to-b from-black/55 to-transparent',
        )}
      >
        <div className="mx-auto flex h-[4.5rem] w-full max-w-[1500px] items-center justify-between gap-4 px-5 sm:px-8 lg:h-20 lg:px-12">
          {/* Wordmark */}
          <Link to="/" className="group/logo flex items-center gap-3" aria-label={BUSINESS_LABEL}>
            <img
              src="/images/logo.png"
              alt=""
              width={40}
              height={40}
              className="h-9 w-9 object-contain lg:h-10 lg:w-10"
            />
            <span className="flex flex-col leading-none">
              <span className="type-display-tight text-sm lg:text-base">Ultra Quad</span>
              <span className="type-label mt-1 text-[0.5rem] text-primary lg:text-[0.5625rem]">
                Marrakech
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'type-label relative px-4 py-2.5 transition-colors',
                    isActive ? 'text-foreground' : 'text-foreground/60 hover:text-foreground',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-x-4 bottom-1 h-px origin-left bg-primary transition-transform duration-300',
                        isActive ? 'scale-x-100' : 'scale-x-0',
                      )}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-1 sm:gap-2">
            <div className="hidden items-center gap-1 sm:flex">
              <Switcher<Currency>
                value={currency}
                options={CURRENCIES.map((c) => ({
                  code: c.code,
                  label: c.code,
                  hint: `${c.symbol} ${c.label}`,
                }))}
                onChange={setCurrency}
                label={t('a11y.currency')}
                wide
              />
              <span aria-hidden="true" className="h-4 w-px bg-border" />
              <Switcher<Lang>
                value={lang}
                options={LANGS.map((l) => ({ code: l.code, label: l.label, hint: l.native }))}
                onChange={setLang}
                label={t('a11y.language')}
              />
            </div>

            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn type-label ms-1 hidden items-center gap-2 bg-primary px-5 py-3.5 text-primary-foreground transition-colors duration-300 hover:bg-[#a83817] md:inline-flex"
            >
              {t('cta.bookNow')}
              <ArrowGlyph />
            </a>

            {/* Burger */}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? t('nav.close') : t('nav.menu')}
              aria-expanded={menuOpen}
              className="relative ms-1 flex h-11 w-11 flex-col items-center justify-center gap-[5px] border border-border transition-colors hover:border-primary lg:hidden"
            >
              <span
                aria-hidden="true"
                className={cn(
                  'block h-px w-5 bg-foreground transition-transform duration-300',
                  menuOpen && 'translate-y-[3px] rotate-45',
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  'block h-px w-5 bg-foreground transition-transform duration-300',
                  menuOpen && '-translate-y-[3px] -rotate-45',
                )}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile sheet */}
      {menuOpen ? (
        <div className="animate-fade fixed inset-0 top-[4.5rem] z-40 overflow-y-auto bg-background lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col border-t border-border">
            {navItems.map((item, i) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'flex items-baseline justify-between border-b border-border px-5 py-6 transition-colors sm:px-8',
                    isActive ? 'bg-muted text-foreground' : 'text-foreground/80',
                  )
                }
              >
                <span className="type-display-tight text-2xl">{item.label}</span>
                <span className="type-index text-xs text-muted-foreground">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </NavLink>
            ))}
          </nav>

          <div className="px-5 py-8 sm:px-8">
            <p className="type-label mb-4 text-muted-foreground">{t('nav.experiences')}</p>
            <ul className="flex flex-col gap-1">
              {EXPERIENCES.map((exp) => (
                <li key={exp.slug}>
                  <Link
                    to={`/experiences/${exp.slug}`}
                    className="flex items-baseline gap-3 py-2 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span className="type-index text-[0.625rem] text-primary">{exp.index}</span>
                    <span className="type-display-tight text-base">{exp.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-2 border-t border-border px-5 py-6 sm:px-8">
            <div className="flex flex-wrap items-center gap-2">
              {CURRENCIES.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => setCurrency(c.code)}
                  className={cn(
                    'type-label border px-3 py-2 transition-colors',
                    currency === c.code
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border text-muted-foreground',
                  )}
                >
                  {c.code}
                </button>
              ))}
              <span aria-hidden="true" className="h-5 w-px bg-border" />
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setLang(l.code)}
                  className={cn(
                    'type-label border px-3 py-2 transition-colors',
                    lang === l.code
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border text-muted-foreground',
                  )}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          <div className="px-5 pb-12 sm:px-8">
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn type-label flex w-full items-center justify-center gap-2 bg-primary px-6 py-4 text-primary-foreground"
            >
              {t('cta.bookViaWhatsapp')}
              <ArrowGlyph />
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}

const BUSINESS_LABEL = 'Ultra Quad Marrakech — home';
