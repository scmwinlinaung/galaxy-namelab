import React from 'react';
import { useT } from '../../i18n/I18nProvider';
import { LANGUAGES, isLocaleChoice } from '../../i18n/languages';
import type { LocaleChoice } from '../../i18n/languages';

interface ReplyLanguageSelectProps {
  id: string;
  value: LocaleChoice | '';
  onChange: (next: LocaleChoice | '') => void;
  disabled?: boolean;
  className?: string;
}

// Each language is listed in its own script, so anyone can find theirs.
const ReplyLanguageSelect: React.FC<ReplyLanguageSelectProps> = ({ id, value, onChange, disabled, className }) => {
  const t = useT().common.language;
  return (
    <>
      <select
        id={id}
        name="replyLanguage"
        value={value}
        onChange={(e) => onChange(isLocaleChoice(e.target.value) ? e.target.value : '')}
        required
        disabled={disabled}
        aria-describedby={`${id}-hint`}
        className={className}
      >
        <option value="" disabled className="bg-primary-950 text-white">{t.yoursPlaceholder}</option>
        {LANGUAGES.map((l) => (
          <option key={l.code} value={l.code} lang={l.code} className="bg-primary-950 text-white">{l.label}</option>
        ))}
      </select>
      <p id={`${id}-hint`} className="text-xs text-primary-300 mt-2 font-body">{t.yoursHint}</p>
    </>
  );
};

export default ReplyLanguageSelect;
