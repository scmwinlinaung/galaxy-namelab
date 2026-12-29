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

// Time zone -> language, for visitors whose browser is in English (or in a
// language we don't have). A guess at the region that needs no IP lookup.
const TIME_ZONE_LANGUAGES: Record<string, LocaleChoice> = {
  'Asia/Bangkok': 'th',
  'Asia/Taipei': 'zh-TW',
  'Asia/Hong_Kong': 'zh-HK',
  'Asia/Macau': 'zh-HK',
  'Asia/Shanghai': 'zh-CN',
  'Asia/Urumqi': 'zh-CN',
  'Asia/Ho_Chi_Minh': 'vi',
  'Asia/Saigon': 'vi',
  'Asia/Seoul': 'ko',
  'Asia/Tokyo': 'ja',
};

const languageFromTimeZone = (): LocaleChoice | null => {
  try {
    return TIME_ZONE_LANGUAGES[Intl.DateTimeFormat().resolvedOptions().timeZone] ?? null;
  } catch {
    return null;
  }
};

// Language in the link, e.g. galaxynamelab.com/?lang=th (used in ads). Kept for
// the browser session, so a refresh on another page stays in that language.
const LINK_LANGUAGE_KEY = 'linkLanguage';

const languageFromLink = (): LocaleChoice | null => {
  const param = new URLSearchParams(window.location.search).get('lang');
  const fromLink = param ? matchBrowserLanguage(param.trim().replace('_', '-')) : null;
  try {
    if (fromLink) sessionStorage.setItem(LINK_LANGUAGE_KEY, fromLink);
    const kept = sessionStorage.getItem(LINK_LANGUAGE_KEY);
    return fromLink ?? (isLocaleChoice(kept) ? kept : null);
  } catch {
    return fromLink; // storage unavailable
  }
};

// The visitor picked a language in the menu: the link no longer decides, also
// after a refresh.
export const forgetLinkLanguage = () => {
  try {
    sessionStorage.removeItem(LINK_LANGUAGE_KEY);
  } catch {
    // storage unavailable
  }
  const url = new URL(window.location.href);
  if (!url.searchParams.has('lang')) return;
  url.searchParams.delete('lang');
  window.history.replaceState(window.history.state, '', url);
};

const languageFromBrowser = (): LocaleChoice | null => {
  const prefs = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const pref of prefs) {
    const match = pref ? matchBrowserLanguage(pref) : null;
    if (match) return match;
  }
  return null;
};

// 1. ?lang= in the link, 2. the visitor's own saved choice, 3. the browser's
// language, 4. the region (only if the browser is in English or a language we
// don't have), 5. English.
export const detectInitialLanguage = (): LocaleChoice => {
  const fromLink = languageFromLink();
  if (fromLink) return fromLink;
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (isLocaleChoice(saved)) return saved;
  } catch {
    // storage unavailable
  }
  const fromBrowser = languageFromBrowser();
  if (fromBrowser && fromBrowser !== 'en') return fromBrowser;
  return languageFromTimeZone() ?? DEFAULT_LANGUAGE;
};
