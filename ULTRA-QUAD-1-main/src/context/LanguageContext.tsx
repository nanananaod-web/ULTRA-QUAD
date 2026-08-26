import React, { createContext, useContext, useEffect, useState } from 'react';

export type Lang = 'EN' | 'FR' | 'AR';
export const LANGS: Lang[] = ['EN', 'FR', 'AR'];

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  dir: 'ltr' | 'rtl';
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

/*
  Language scaffolding. Content is authored in English today; the provider sets
  the document `lang`/`dir` so the site is ready for translation (AR = RTL)
  without any structural rework later.
*/
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('EN');
  const dir: 'ltr' | 'rtl' = lang === 'AR' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = lang.toLowerCase();
    document.documentElement.dir = dir;
  }, [lang, dir]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
