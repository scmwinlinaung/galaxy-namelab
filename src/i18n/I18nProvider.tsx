import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import en from './locales/en';
import type { Messages } from './locales/en';
import { DEFAULT_LANGUAGE, LANGUAGE_STORAGE_KEY, LanguageCode, detectInitialLanguage } from './languages';

// English is bundled; other languages are loaded on demand (one chunk each).
const loaders: Record<Exclude<LanguageCode, 'en'>, () => Promise<{ default: Messages }>> = {
  th: () => import('./locales/th'),
  'zh-CN': () => import('./locales/zh-CN'),
  'zh-TW': () => import('./locales/zh-TW'),
  vi: () => import('./locales/vi'),
  ko: () => import('./locales/ko'),
  ja: () => import('./locales/ja'),
};

interface I18nContextValue {
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  t: Messages;
}

const I18nContext = createContext<I18nContextValue>({
  lang: DEFAULT_LANGUAGE,
  setLang: () => {},
  t: en,
});

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<LanguageCode>(detectInitialLanguage);
  const [messages, setMessages] = useState<{ lang: LanguageCode; t: Messages }>({ lang: 'en', t: en });

  useEffect(() => {
    let cancelled = false;
    document.documentElement.lang = lang;
    if (lang === 'en') {
      setMessages({ lang, t: en });
      return;
    }
    loaders[lang]()
      .then((mod) => { if (!cancelled) setMessages({ lang, t: mod.default }); })
      .catch((err) => {
        // Network hiccup loading a language chunk: stay usable in English.
        console.error(`Failed to load language "${lang}":`, err);
        if (!cancelled) setMessages({ lang: 'en', t: en });
      });
    return () => { cancelled = true; };
  }, [lang]);

  const setLang = useCallback((next: LanguageCode) => {
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    } catch {
      // storage unavailable — choice lasts for this visit only
    }
    setLangState(next);
  }, []);

  return (
    <I18nContext.Provider value={{ lang: messages.lang, setLang, t: messages.t }}>
      {children}
    </I18nContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useI18n = () => useContext(I18nContext);
// eslint-disable-next-line react-refresh/only-export-components
export const useT = () => useContext(I18nContext).t;
