import React, { createContext, useContext, useEffect, useState } from 'react';

export type AppLanguage = 'de' | 'la' | 'en' | 'bilingual';

interface LanguageContextValue {
  lang: AppLanguage;
  setLang: (lang: AppLanguage) => void;
  wordHelpEnabled: boolean;
  setWordHelpEnabled: (enabled: boolean) => void;
  t: (de: string, en: string, la?: string) => string;
}

const LANG_KEY = 'gebetbuch_lang_v1';
const WORD_HELP_KEY = 'gebetbuch_word_help_v1';

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<AppLanguage>(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'en' || saved === 'bilingual' || saved === 'de' || saved === 'la') {
        return saved;
      }
      return 'de';
    } catch {
      return 'de';
    }
  });

  const [wordHelpEnabled, setWordHelpState] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(WORD_HELP_KEY);
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(WORD_HELP_KEY, String(wordHelpEnabled));
    } catch {
      // ignore
    }
  }, [wordHelpEnabled]);

  const setLang = (next: AppLanguage) => setLangState(next);
  const setWordHelpEnabled = (next: boolean) => setWordHelpState(next);

  const t = (de: string, en: string, la?: string) => {
    if (lang === 'en') return en;
    if (lang === 'la') return la ? `${la} · ${de}` : de;
    if (lang === 'bilingual') return `${de} · ${en}`;
    return de;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, wordHelpEnabled, setWordHelpEnabled, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
