import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Currency, Lang } from '../types';
import { translate, type TranslationKey } from './i18n';

interface SiteContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  t: (key: TranslationKey) => string;
  dir: 'ltr' | 'rtl';
}

const SiteContext = createContext<SiteContextValue | null>(null);

const LANG_KEY = 'uq-lang';
const CURRENCY_KEY = 'uq-currency';

function readStored<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const v = window.localStorage.getItem(key) as T | null;
    return v && allowed.includes(v) ? v : fallback;
  } catch {
    return fallback;
  }
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() =>
    readStored<Lang>(LANG_KEY, ['en', 'fr', 'ar'], 'en'),
  );
  const [currency, setCurrencyState] = useState<Currency>(() =>
    readStored<Currency>(CURRENCY_KEY, ['USD', 'EUR', 'MAD'], 'USD'),
  );

  const dir: 'ltr' | 'rtl' = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = dir;
  }, [lang, dir]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem(LANG_KEY, l);
    } catch {
      /* storage unavailable — language still applies for the session */
    }
  }, []);

  const setCurrency = useCallback((c: Currency) => {
    setCurrencyState(c);
    try {
      window.localStorage.setItem(CURRENCY_KEY, c);
    } catch {
      /* storage unavailable — currency still applies for the session */
    }
  }, []);

  const t = useCallback((key: TranslationKey) => translate(lang, key), [lang]);

  const value = useMemo<SiteContextValue>(
    () => ({ lang, setLang, currency, setCurrency, t, dir }),
    [lang, setLang, currency, setCurrency, t, dir],
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside <SiteProvider>');
  return ctx;
}
