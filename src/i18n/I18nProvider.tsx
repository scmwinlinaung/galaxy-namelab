import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import en from './locales/en';
import type { Messages } from './locales/en';
import { DEFAULT_LANGUAGE, LANGUAGE_STORAGE_KEY, LanguageCode, LocaleChoice, contentLanguageOf, detectInitialLanguage } from './languages';

// English is bundled; other languages are loaded on demand (one chunk each).
const loaders: Record<Exclude<LanguageCode, 'en'>, () => Promise<{ default: Messages }>> = {
  th: () => import('./locales/th'),
  'zh-CN': () => import('./locales/zh-CN'),
  'zh-TW': () => import('./locales/zh-TW'),
  'zh-HK': () => import('./locales/zh-HK'),
  vi: () => import('./locales/vi'),
  ko: () => import('./locales/ko'),
  ja: () => import('./locales/ja'),
};

// Script font each language needs (Latin text uses the fonts in index.css).
// Loaded on demand so English visitors don't download any of them.
const SCRIPT_FONTS: Partial<Record<LanguageCode, string>> = {
  th: 'Noto+Sans+Thai:wght@400;500;600;700',
  'zh-CN': 'Noto+Sans+SC:wght@400;500;700',
  'zh-TW': 'Noto+Sans+TC:wght@400;500;700',
  'zh-HK': 'Noto+Sans+HK:wght@400;500;700',
  ja: 'Noto+Sans+JP:wght@400;500;700',
  ko: 'Noto+Sans+KR:wght@400;500;700',
};

const loadScriptFont = (lang: LanguageCode) => {
  const family = SCRIPT_FONTS[lang];
  if (!family || document.querySelector(`link[data-script-font="${lang}"]`)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?family=${family}&display=swap`;
  link.dataset.scriptFont = lang;
  document.head.appendChild(link);
};

interface I18nContextValue {
  // Language of the text shown (also what is sent to the API / Stripe).
  lang: LanguageCode;
  // What the visitor picked (decides the flag shown).
  choice: LocaleChoice;
  setLang: (choice: LocaleChoice) => void;
  t: Messages;
}

const I18nContext = createContext<I18nContextValue>({
  lang: 'en',
  choice: DEFAULT_LANGUAGE,
  setLang: () => {},
  t: en,
});

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [choice, setChoice] = useState<LocaleChoice>(detectInitialLanguage);
  const lang = contentLanguageOf(choice);
  const [messages, setMessages] = useState<{ lang: LanguageCode; t: Messages }>({ lang: 'en', t: en });

  useEffect(() => {
    document.documentElement.lang = choice;
  }, [choice]);

  useEffect(() => {
    let cancelled = false;
    loadScriptFont(lang);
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

  const setLang = useCallback((next: LocaleChoice) => {
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    } catch {
      // storage unavailable — choice lasts for this visit only
    }
    setChoice(next);
  }, []);

  return (
    <I18nContext.Provider value={{ lang: messages.lang, choice, setLang, t: messages.t }}>
      {children}
    </I18nContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useI18n = () => useContext(I18nContext);
// eslint-disable-next-line react-refresh/only-export-components
export const useT = () => useContext(I18nContext).t;
