import { useState } from 'react';
import { useI18n } from './I18nProvider';
import type { LocaleChoice } from './languages';

// The "Your Language?" answer on the checkout and inquiry forms: the language
// the team replies in. Follows the site's flag until the visitor picks one.
// English is what visitors get when nothing else matched (e.g. a Thai customer
// with an English phone), so it is left empty for them to answer.
export const useReplyLanguage = (): [LocaleChoice | '', (next: LocaleChoice | '') => void] => {
  const { choice } = useI18n();
  const [picked, setPicked] = useState<LocaleChoice | ''>('');
  return [picked || (choice === 'en' ? '' : choice), setPicked];
};
