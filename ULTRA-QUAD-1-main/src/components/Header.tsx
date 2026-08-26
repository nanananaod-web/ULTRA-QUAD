import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data';
import { useLanguage, LANGS } from '../context/LanguageContext';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang } = useLanguage();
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

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled || menuOpen
          ? 'bg-paper/95 backdrop-blur border-b border-line'
          : 'bg-gradient-to-b from-paper/80 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8">
        <Link to="/" className="flex items-center gap-3" aria-label="Ultra Quad Marrakech home">
          <span className="flex h-9 w-9 items-center justify-center bg-clay font-display text-lg font-bold text-paper">
            UQ
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="font-display text-sm font-semibold uppercase tracking-[0.2em]">
              Ultra Quad
            </span>
            <span className="text-[0.6rem] uppercase tracking-[0.35em] text-muted">
              Marrakech
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `eyebrow transition-colors hover:text-clay ${
                  isActive ? 'text-clay' : 'text-ink'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* Language switcher */}
          <div
            className="flex items-center gap-1 border border-line p-1"
            role="group"
            aria-label="Language"
          >
            {LANGS.map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`px-2 py-0.5 font-display text-[0.65rem] uppercase tracking-widest transition-colors ${
                  lang === l ? 'bg-clay text-paper' : 'text-muted hover:text-ink'
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          <button
            className="text-ink lg:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="border-t border-line bg-paper lg:hidden" aria-label="Mobile">
          <ul className="flex flex-col px-5 py-2">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `block border-b border-line/60 py-4 font-display text-lg uppercase tracking-wide ${
                      isActive ? 'text-clay' : 'text-ink'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
