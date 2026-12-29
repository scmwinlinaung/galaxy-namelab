import React from 'react';
import PageWrapper from '@components/layouts/PageWrapper';
import Header from '@components/layouts/Header';
import { useI18n } from '../../i18n/I18nProvider';
import { fmt, rich } from '../../i18n/format';

interface PrivacyPageProps {
    isLoginModalOpen: boolean;
    setIsLoginModalOpen: (open: boolean) => void;
}

// Change this whenever the policy text changes.
const UPDATED = new Date(2026, 11, 25);
const CONTACT_EMAIL = 'consult@galaxynamelab.com';
const linkClass = 'text-amber-300 underline underline-offset-2 hover:text-amber-200 break-words';

const PrivacyPage: React.FC<PrivacyPageProps> = ({ isLoginModalOpen, setIsLoginModalOpen }) => {
    const { lang, t: allT } = useI18n();
    const t = allT.privacy;

    const external = (href: string, label: string) => (
        <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>{label}</a>
    );
    const links = {
        google: external('https://policies.google.com/technologies/partner-sites', t.links.google),
        meta: external('https://www.facebook.com/privacy/policy/', t.links.meta),
        optout: external('https://tools.google.com/dlpage/gaoptout', t.links.optout),
        email: <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>{CONTACT_EMAIL}</a>,
    };

    return (
        <PageWrapper>
            <Header isLoginModalOpen={isLoginModalOpen} setIsLoginModalOpen={setIsLoginModalOpen} />
            <main className="min-h-screen w-full bg-primary-950 text-primary-100 px-6 pt-[88px] sm:pt-24 xl:pt-40 pb-16 md:pb-24">
                <div className="max-w-3xl mx-auto font-body text-base leading-relaxed">
                    <h1 className="text-3xl md:text-5xl font-extrabold text-white font-display">{t.title}</h1>
                    <p className="mt-3 text-sm text-primary-300">
                        {fmt(t.updated, { date: UPDATED.toLocaleDateString(lang, { dateStyle: 'long' }) })}
                    </p>
                    <p className="mt-6">{t.intro}</p>

                    {t.sections.map((section) => (
                        <section key={section.title} className="mt-10">
                            <h2 className="text-xl md:text-2xl font-bold text-white font-display">{section.title}</h2>
                            {section.items.length === 1 ? (
                                <p className="mt-3">{rich(section.items[0], links)}</p>
                            ) : (
                                <ul className="mt-3 space-y-2 list-disc pl-5 marker:text-primary-400">
                                    {section.items.map((item) => <li key={item}>{rich(item, links)}</li>)}
                                </ul>
                            )}
                        </section>
                    ))}
                </div>
            </main>
        </PageWrapper>
    );
};

export default PrivacyPage;
