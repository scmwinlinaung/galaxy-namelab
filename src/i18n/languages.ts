// Supported site languages. `code` is also the key used for package
// translations stored in the database (Package.translations[code]).
export const LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'th', label: 'ไทย', short: 'TH' },
  { code: 'zh-CN', label: '简体中文', short: '简' },
  { code: 'zh-TW', label: '繁體中文', short: '繁' },
  { code: 'vi', label: 'Tiếng Việt', short: 'VI' },
  { code: 'ko', label: '한국어', short: 'KO' },
  { code: 'ja', label: '日本語', short: 'JA' },
] as const;

export type LanguageCode = (typeof LANGUAGES)[number]['code'];

export const DEFAULT_LANGUAGE: LanguageCode = 'en';
export const LANGUAGE_STORAGE_KEY = 'siteLanguage';

export const isLanguageCode = (value: unknown): value is LanguageCode =>
  LANGUAGES.some((l) => l.code === value);

// Map a browser locale (e.g. "zh-HK", "th-TH", "ja") to a supported language.
export const matchBrowserLanguage = (locale: string): LanguageCode | null => {
  const lower = locale.toLowerCase();
  if (lower.startsWith('zh')) {
    return /hant|tw|hk|mo/.test(lower) ? 'zh-TW' : 'zh-CN';
  }
  const base = lower.split('-')[0];
  const found = LANGUAGES.find((l) => l.code === base);
  return found ? found.code : null;
};

// Saved choice first, then the browser's preferred languages, then English.
export const detectInitialLanguage = (): LanguageCode => {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (isLanguageCode(saved)) return saved;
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
