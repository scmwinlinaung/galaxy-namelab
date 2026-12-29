import React from 'react';
import Flag from '@components/layouts/Flag';
import SelectMenu from './SelectMenu';
import { useT } from '../../i18n/I18nProvider';
import { LANGUAGES } from '../../i18n/languages';
import type { LocaleChoice } from '../../i18n/languages';

interface ReplyLanguageSelectProps {
  id: string;
  value: LocaleChoice | '';
  onChange: (next: LocaleChoice | '') => void;
  disabled?: boolean;
  className?: string;
}

// Each language is listed in its own script, so anyone can find theirs.
const OPTIONS = LANGUAGES.map((l) => ({
  value: l.code,
  label: l.label,
  lang: l.code,
  icon: <Flag code={l.code} className="w-6 h-4 shrink-0" />,
}));

const ReplyLanguageSelect: React.FC<ReplyLanguageSelectProps> = ({ onChange, ...props }) => {
  const t = useT().common.language;
  return (
    <SelectMenu
      {...props}
      name="replyLanguage"
      options={OPTIONS}
      placeholder={t.yoursPlaceholder}
      hint={t.yoursHint}
      onChange={(next) => onChange(next as LocaleChoice)}
    />
  );
};

export default ReplyLanguageSelect;
