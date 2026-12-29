import React, { useEffect, useRef, useState } from 'react';
import { FiGlobe, FiChevronDown, FiCheck } from 'react-icons/fi';
import { useI18n } from '../../i18n/I18nProvider';
import { LANGUAGES } from '../../i18n/languages';
import Flag from './Flag';

interface LanguageSwitcherProps {
    // 'desktop' = flag + code with dropdown (desktop nav);
    // 'compact' = the same as a bordered, finger-sized pill (phone/tablet top bar);
    // 'mobile' = full-width list inside the mobile menu
    variant?: 'desktop' | 'compact' | 'mobile';
    onSelect?: () => void;
    onOpen?: () => void;
}

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ variant = 'desktop', onSelect, onOpen }) => {
    const { choice, setLang, t } = useI18n();
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const current = LANGUAGES.find((l) => l.code === choice) || LANGUAGES[0];

    useEffect(() => {
        if (!open) return;
        const close = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
        };
        const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
        document.addEventListener('mousedown', close);
        document.addEventListener('keydown', esc);
        return () => {
            document.removeEventListener('mousedown', close);
            document.removeEventListener('keydown', esc);
        };
    }, [open]);

    const choose = (code: typeof LANGUAGES[number]['code']) => {
        setLang(code);
        setOpen(false);
        onSelect?.();
    };

    if (variant === 'mobile') {
        return (
            <div className="border-t border-primary-600/30 mt-2 pt-3">
                <p className="px-4 pb-2 text-xs text-primary-300 font-medium tracking-wide uppercase flex items-center gap-2">
                    <FiGlobe className="w-4 h-4" /> {t.common.language.label}
                </p>
                <div className="grid grid-cols-2 gap-2 px-2">
                    {LANGUAGES.map((l) => (
                        <button
                            key={l.code}
                            type="button"
                            lang={l.code}
                            onClick={() => choose(l.code)}
                            className={`flex items-center gap-1.5 min-[360px]:gap-2 px-1.5 min-[360px]:px-2.5 py-2 rounded-lg text-left text-sm min-[360px]:text-[15px] whitespace-nowrap transition-colors duration-300 ${l.code === choice
                                ? 'text-primary-300 bg-primary-800/50 font-semibold'
                                : 'text-white hover:text-primary-300 hover:bg-primary-800/30'
                                }`}
                        >
                            <Flag code={l.code} className="w-[22px] h-[15px]" />
                            <span>{l.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="relative" ref={ref}>
            <button
                type="button"
                onClick={() => {
                    if (!open) onOpen?.();
                    setOpen((o) => !o);
                }}
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-label={`${t.common.language.label}: ${current.label}`}
                className={variant === 'compact'
                    ? 'flex items-center gap-1.5 h-10 px-3 rounded-full border border-primary-400/50 bg-primary-900/60 text-sm font-semibold text-white hover:border-primary-300 transition-colors duration-300'
                    : 'flex items-center gap-1.5 text-gray-300 hover:text-white transition-colors duration-300 normal-case'}
            >
                <Flag code={current.code} className="w-5 h-[14px]" />
                <span>{current.short}</span>
                <FiChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
            </button>
            {open && (
                <ul
                    role="listbox"
                    aria-label={t.common.language.label}
                    className="absolute right-0 mt-3 w-48 py-2 bg-primary-900/98 backdrop-blur-xl rounded-xl border border-primary-500/40 shadow-2xl normal-case tracking-normal z-50"
                >
                    {LANGUAGES.map((l) => (
                        <li key={l.code} role="option" aria-selected={l.code === choice}>
                            <button
                                type="button"
                                lang={l.code}
                                onClick={() => choose(l.code)}
                                className={`w-full flex items-center justify-between px-4 py-2 text-sm font-medium transition-colors ${l.code === choice
                                    ? 'text-primary-300 bg-primary-800/50'
                                    : 'text-white hover:bg-primary-800/40'
                                    }`}
                            >
                                <span className="flex items-center gap-3">
                                    <Flag code={l.code} className="w-6 h-4" />
                                    {l.label}
                                </span>
                                {l.code === choice && <FiCheck className="w-4 h-4" />}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default LanguageSwitcher;
