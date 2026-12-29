import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import en from './locales/en';
import type { Messages } from './locales/en';
import { DEFAULT_LANGUAGE, LANGUAGE_STORAGE_KEY, LanguageCode, LocaleChoice, contentLanguageOf, forgetLinkLanguage } from './languages';
import { LoadedMessages, loadMessages } from './messages';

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

interface I18nProviderProps {
  // The visitor's language and its text, loaded before the first render (main.tsx).
  initialChoice: LocaleChoice;
  initialMessages: LoadedMessages;
  children: React.ReactNode;
}

export const I18nProvider: React.FC<I18nProviderProps> = ({ initialChoice, initialMessages, children }) => {
  const [choice, setChoice] = useState<LocaleChoice>(initialChoice);
  const lang = contentLanguageOf(choice);
  const [messages, setMessages] = useState<LoadedMessages>(initialMessages);

  useEffect(() => {
    document.documentElement.lang = choice;
  }, [choice]);

  useEffect(() => {
    let cancelled = false;
    loadMessages(lang).then((loaded) => {
      if (!cancelled) setMessages((shown) => (shown.t === loaded.t ? shown : loaded));
    });
    return () => { cancelled = true; };
  }, [lang]);

  const setLang = useCallback((next: LocaleChoice) => {
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    } catch {
      // storage unavailable — choice lasts for this visit only
    }
    forgetLinkLanguage();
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
