// Languages the visitor can pick (one flag each). `code` is the choice;
// `content` is the language whose text is shown. Hong Kong and Taiwan both
// write Traditional Chinese but use different words, so each has its own text
// (locales/zh-TW and locales/zh-HK): change both when the copy changes.
// `content` is also the key used for package translations stored in the
// database (Package.translations[content]) and the language sent to the API.
export const LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN', content: 'en' },
  { code: 'th', label: 'ไทย', short: 'TH', content: 'th' },
  { code: 'zh-CN', label: '简体中文', short: '简', content: 'zh-CN' },
  { code: 'zh-TW', label: '中文 (台灣)', short: '繁', content: 'zh-TW' },
  { code: 'zh-HK', label: '中文 (香港)', short: '港', content: 'zh-HK' },
  { code: 'vi', label: 'Tiếng Việt', short: 'VI', content: 'vi' },
  { code: 'ko', label: '한국어', short: 'KO', content: 'ko' },
  { code: 'ja', label: '日本語', short: 'JA', content: 'ja' },
] as const;

// What the visitor picked (decides the flag shown).
export type LocaleChoice = (typeof LANGUAGES)[number]['code'];
// The language of the text shown (and sent to the API / Stripe).
export type LanguageCode = (typeof LANGUAGES)[number]['content'];

export const DEFAULT_LANGUAGE: LocaleChoice = 'en';
export const LANGUAGE_STORAGE_KEY = 'siteLanguage';

export const isLocaleChoice = (value: unknown): value is LocaleChoice =>
  LANGUAGES.some((l) => l.code === value);

export const contentLanguageOf = (choice: LocaleChoice): LanguageCode =>
  (LANGUAGES.find((l) => l.code === choice) ?? LANGUAGES[0]).content;

// Map a browser locale (e.g. "zh-HK", "th-TH", "ja") to a supported language.
export const matchBrowserLanguage = (locale: string): LocaleChoice | null => {
  const lower = locale.toLowerCase();
  if (lower.startsWith('zh')) {
    if (/hk|mo/.test(lower)) return 'zh-HK';
    return /hant|tw/.test(lower) ? 'zh-TW' : 'zh-CN';
  }
  const base = lower.split('-')[0];
  const found = LANGUAGES.find((l) => l.code === base);
  return found ? found.code : null;
};

// Saved choice first, then the browser's preferred languages, then English.
export const detectInitialLanguage = (): LocaleChoice => {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (isLocaleChoice(saved)) return saved;
  } catch {
    // storage unavailable
  }
  const prefs = typeof navigator !== 'undefined'
    ? (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language])
    : [];
  for (const pref of prefs) {
    if (!pref) continue;
    const match = matchBrowserLanguage(pref);
    if (match) return match;
  }
  return DEFAULT_LANGUAGE;
};
