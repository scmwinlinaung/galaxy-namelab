import React from 'react';
import { FiGlobe } from 'react-icons/fi';
import { useI18n } from '../../i18n/I18nProvider';
import { LANGUAGES } from '../../i18n/languages';
import Flag from './Flag';

// A row of country flags shown at the top of the home page on phones and
// tablets (where the header language menu is hidden in the hamburger), so a
// visitor sees their own flag straight away and can switch with one tap.
const LanguageFlagBar: React.FC<{ className?: string }> = ({ className = '' }) => {
    const { choice, setLang, t } = useI18n();

    return (
        <nav
            aria-label={t.common.language.label}
            className={`xl:hidden mx-auto w-fit max-w-full rounded-2xl bg-primary-900/40 border border-primary-500/25 backdrop-blur-md px-1.5 pt-1.5 pb-1.5 ${className}`}
        >
            <p className="flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-primary-300 font-body">
                <FiGlobe className="w-3.5 h-3.5" /> {t.common.language.label}
            </p>
            <div className="mt-1 grid grid-cols-4 min-[360px]:flex justify-center">
                {LANGUAGES.map((l) => {
                    const active = l.code === choice;
                    return (
                        <button
                            key={l.code}
                            type="button"
                            lang={l.code}
                            title={l.label}
                            aria-label={l.label}
                            aria-pressed={active}
                            onClick={() => setLang(l.code)}
                            className={`flex justify-center p-1 min-[400px]:p-1.5 rounded-lg transition-all duration-200 ${active
                                ? 'bg-primary-500/30 ring-2 ring-amber-300/80'
                                : 'opacity-90 hover:opacity-100 hover:bg-primary-800/40 active:scale-95'
                                }`}
                        >
                            <Flag code={l.code} className="w-7 h-[19px]" />
                        </button>
                    );
                })}
            </div>
        </nav>
    );
};

export default LanguageFlagBar;
