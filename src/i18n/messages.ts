import en from './locales/en';
import type { Messages } from './locales/en';
import type { LanguageCode } from './languages';

export interface LoadedMessages {
  lang: LanguageCode;
  t: Messages;
}

export const ENGLISH: LoadedMessages = { lang: 'en', t: en };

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

export const loadMessages = async (lang: LanguageCode): Promise<LoadedMessages> => {
  loadScriptFont(lang);
  if (lang === 'en') return ENGLISH;
  try {
    return { lang, t: (await loaders[lang]()).default };
  } catch (err) {
    // Network hiccup loading a language chunk: stay usable in English.
    console.error(`Failed to load language "${lang}":`, err);
    return ENGLISH;
  }
};

// The visitor's language, for the first render: showing English until it
// arrives made visitors from Thai ads see an English page first. If it takes
// very long, start in English and let I18nProvider switch when it's ready.
const FIRST_RENDER_WAIT_MS = 8000;

export const loadFirstMessages = (lang: LanguageCode): Promise<LoadedMessages> =>
  Promise.race([
    loadMessages(lang),
    new Promise<LoadedMessages>((resolve) => setTimeout(() => resolve(ENGLISH), FIRST_RENDER_WAIT_MS)),
  ]);
