// src/pages/home/HomePage.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowDown, FiArrowRight, FiCheck, FiKey, FiX } from 'react-icons/fi';

import PageWrapper from '@components/layouts/PageWrapper';
import Header from '@components/layouts/Header';
import Section from '@components/ui/Section';
import { FREE_NAME_CHECK_LINK, ROUTES } from '../../constants';
import { emph, fmt } from '../../i18n/format';
import { useT } from '../../i18n/I18nProvider';
import { MariahDiagram, SelenaDiagram } from './NameGeometry';

interface HomePageProps {
    isLoginModalOpen: boolean;
    setIsLoginModalOpen: (open: boolean) => void;
}

// The lowest package prices (they live in the database: change them here too),
// and what Selena paid.
const PRICES = { start: '$35', business: '$150', paid: '$50' };

// Fortune, Finance, Career, Love, Social
const SCORES = [
    { before: 1, after: 5 },
    { before: 1, after: 5 },
    { before: 2, after: 5 },
    { before: 1, after: 4 },
    { before: 2, after: 5 },
];

const goldButton = 'inline-flex items-center justify-center gap-2 text-center bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-primary-950 font-bold rounded-full shadow-xl shadow-amber-500/10 transition-colors duration-300 font-body';
const heroSize = 'text-lg py-4 px-6 sm:px-8';
// Buttons further down the page: smaller on phones (about 50px tall).
const smallerOnPhones = 'min-h-12 text-base max-[359px]:text-sm py-3 px-5 max-[359px]:px-4 sm:text-lg sm:py-4 sm:px-8';
const heading = 'text-3xl md:text-5xl font-extrabold font-display lining-nums leading-tight text-balance';

const Stars: React.FC<{ count: number; label: string; className: string }> = ({ count, label, className }) => (
    <span role="img" aria-label={fmt(label, { count })} className="whitespace-nowrap text-lg sm:text-2xl md:text-3xl tracking-tight">
        <span className={className}>{'★'.repeat(count)}</span>
        <span className="text-gray-400">{'☆'.repeat(5 - count)}</span>
    </span>
);

const AngleCard: React.FC<{ good: boolean; title: string; angles: string[]; items: string[] }> = ({ good, title, angles, items }) => {
    const Icon = good ? FiCheck : FiX;
    return (
        <div className={`rounded-3xl border p-6 md:p-8 ${good ? 'bg-emerald-50 border-emerald-300' : 'bg-rose-50 border-rose-300'}`}>
            <h3 className={`text-xl md:text-2xl font-extrabold font-display mb-4 ${good ? 'text-emerald-900' : 'text-rose-900'}`}>{title}</h3>
            <ul className="flex flex-wrap gap-2 mb-6">
                {angles.map((angle) => (
                    <li key={angle} className={`rounded-full px-3 py-1 text-sm md:text-base font-bold font-body ${good ? 'bg-emerald-200/70 text-emerald-900' : 'bg-rose-200/70 text-rose-900'}`}>{angle}</li>
                ))}
            </ul>
            <ul className="space-y-3">
                {items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-base md:text-lg text-gray-800 font-body">
                        <Icon className={`shrink-0 mt-1 w-5 h-5 ${good ? 'text-emerald-600' : 'text-rose-600'}`} aria-hidden="true" />
                        <span>{item}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

const DiagramCard: React.FC<{ good: boolean; label: string; name: string; angles: string; result: string; children: React.ReactNode }> = ({ good, label, name, angles, result, children }) => (
    <figure className={`rounded-3xl border p-5 md:p-8 text-center bg-primary-900/40 ${good ? 'border-amber-400/60' : 'border-rose-400/50'}`}>
        <h3 className="font-display leading-snug mb-4">
            <span className="block text-base text-primary-100 font-body mb-1">{label}</span>
            <span className={`block text-3xl md:text-4xl font-extrabold ${good ? 'text-amber-300' : 'text-rose-300'}`}>{name}</span>
            <span className="block text-base font-semibold text-white font-body mt-2">{angles}</span>
        </h3>
        {children}
        <figcaption className={`mt-4 text-lg font-semibold font-body ${good ? 'text-emerald-300' : 'text-rose-200'}`}>{result}</figcaption>
    </figure>
);

const PriceCard: React.FC<{ title: string; startingAt: string; price: string; body: string; cta: string; primary?: boolean }> = ({ title, startingAt, price, body, cta, primary }) => (
    <div className={`flex flex-col rounded-3xl bg-white border p-6 md:p-8 text-center shadow-lg ${primary ? 'border-amber-400' : 'border-gray-200'}`}>
        <h3 className="text-xl md:text-2xl font-extrabold text-gray-900 font-display mb-4">{title}</h3>
        <p className="text-gray-600 font-body">{startingAt}</p>
        <p className="text-5xl md:text-6xl font-black text-primary-600 font-display lining-nums mb-4">{price}</p>
        <p className="text-base md:text-lg text-gray-700 font-body mb-6">{body}</p>
        <Link
            to={ROUTES.PRICING}
            className={`mt-auto ${primary ? `${goldButton} ${smallerOnPhones}` : 'inline-flex items-center justify-center gap-2 text-center border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white font-bold min-h-12 text-base max-[359px]:text-sm py-2.5 px-5 max-[359px]:px-4 sm:text-lg sm:py-3.5 sm:px-8 rounded-full transition-colors duration-300 font-body'}`}
        >
            {cta} <FiArrowRight className="shrink-0" aria-hidden="true" />
        </Link>
    </div>
);

const HomePage: React.FC<HomePageProps> = ({ isLoginModalOpen, setIsLoginModalOpen }) => {
    const t = useT().landing;
    return (
    <PageWrapper>
        <Header isLoginModalOpen={isLoginModalOpen} setIsLoginModalOpen={setIsLoginModalOpen} />

        {/* 1. Hero */}
        <section className="relative bg-gradient-to-br from-indigo-950 via-primary-950 to-purple-950 text-white pt-[88px] sm:pt-24 xl:pt-40 pb-16 md:pb-24 px-5 md:px-12 overflow-hidden">
            {/* Birth-chart wheel with a trine and a sextile, behind the text */}
            <svg viewBox="0 0 600 600" fill="none" stroke="currentColor" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] md:w-[900px] max-w-none text-amber-200 opacity-[0.12] pointer-events-none" aria-hidden="true">
                <circle cx="300" cy="300" r="290" />
                <circle cx="300" cy="300" r="240" />
                <path d="M300 60 507.8 420H92.2Z" />
                <path d="M300 60 507.8 180V420L300 540 92.2 420V180Z" />
                {Array.from({ length: 12 }, (_, i) => (
                    <line key={i} x1="300" y1="10" x2="300" y2="60" transform={`rotate(${i * 30} 300 300)`} />
                ))}
            </svg>

            <div className="max-w-5xl mx-auto text-center relative">
                <p className="text-amber-300 text-xs sm:text-sm font-semibold uppercase tracking-wider mb-5 font-body text-balance">✦ {t.hero.badge} ✦</p>
                <h1 className="text-4xl md:text-6xl xl:text-7xl font-extrabold mb-6 leading-tight font-display text-white text-balance">
                    <span className="block">{t.hero.titleLine1}</span>{' '}
                    <span className="block text-amber-300">{t.hero.titleLine2}</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed font-body mb-9">
                    {emph(t.hero.hook, 'font-bold text-white')}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link to={FREE_NAME_CHECK_LINK} className={`${goldButton} ${heroSize} w-full sm:w-auto`}>{t.hero.ctaCheck}</Link>
                    <button
                        type="button"
                        onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                        className="inline-flex items-center justify-center gap-2 border-2 border-white/60 hover:border-white hover:bg-white/10 text-white font-bold text-lg py-3.5 px-8 rounded-full transition-colors duration-300 font-body w-full sm:w-auto cursor-pointer"
                    >
                        {t.hero.ctaHow} <FiArrowDown aria-hidden="true" />
                    </button>
                </div>
            </div>
        </section>

        {/* 2. How it works */}
        <div id="how-it-works" className="scroll-mt-14" />
        <Section variant="light" py="py-16 md:py-24">
            <div className="max-w-5xl mx-auto">
                <h2 className={`${heading} text-gray-900 text-center mb-6`}>{t.system.title}</h2>
                <p className="text-base md:text-xl text-gray-700 leading-relaxed text-center max-w-3xl mx-auto mb-10 md:mb-12 font-body">
                    {emph(t.system.body, 'font-semibold text-gray-900')}
                </p>
                <div className="grid md:grid-cols-2 gap-5 md:gap-8">
                    <AngleCard good title={t.system.goodTitle} angles={t.system.goodAngles} items={t.system.goodItems} />
                    <AngleCard good={false} title={t.system.badTitle} angles={t.system.badAngles} items={t.system.badItems} />
                </div>
            </div>
        </Section>

        {/* 3. Case study */}
        <Section variant="dark" py="py-16 md:py-24">
            <div className="max-w-5xl mx-auto">
                <h2 className={`${heading} text-white text-center mb-8`}>{t.story.title}</h2>
                <div className="max-w-3xl mx-auto space-y-5 mb-10 md:mb-14">
                    {t.story.paragraphs.map((paragraph) => (
                        <p key={paragraph} className="text-base md:text-lg text-gray-200 leading-relaxed font-body">{emph(paragraph, 'font-bold text-white')}</p>
                    ))}
                </div>
                <div className="grid md:grid-cols-2 gap-5 md:gap-8">
                    <DiagramCard good={false} label={t.story.oldLabel} name="Mariah" angles={t.story.oldAngles} result={t.story.oldResult}>
                        <MariahDiagram description={t.story.oldDiagram} />
                    </DiagramCard>
                    <DiagramCard good label={t.story.newLabel} name="Selena" angles={t.story.newAngles} result={t.story.newResult}>
                        <SelenaDiagram description={t.story.newDiagram} />
                    </DiagramCard>
                </div>
            </div>
        </Section>

        {/* 4. Power comparison */}
        <Section variant="light" py="py-16 md:py-24">
            <div className="max-w-4xl mx-auto">
                <h2 className={`${heading} text-gray-900 text-center mb-8 md:mb-12`}>{t.power.title}</h2>
                <table className="w-full border-collapse font-body text-center">
                    <thead>
                        <tr className="border-b-2 border-gray-300 align-bottom">
                            <th scope="col" className="py-3 pr-2 text-left text-sm md:text-lg font-semibold text-gray-600">{t.power.area}</th>
                            <th scope="col" className="py-3 px-1 text-gray-600">
                                <span className="block text-xs md:text-base font-medium">{t.power.oldLabel}</span>
                                <span className="block text-lg md:text-2xl font-bold text-rose-700">Mariah</span>
                                <span className="block text-xs md:text-base font-medium">90° / 180°</span>
                            </th>
                            <th scope="col" className="py-3 px-1 text-gray-600 bg-amber-50 rounded-t-2xl">
                                <span className="block text-xs md:text-base font-medium">{t.power.newLabel}</span>
                                <span className="block text-lg md:text-2xl font-bold text-emerald-700">Selena</span>
                                <span className="block text-xs md:text-base font-medium">60° / 120°</span>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {t.power.areas.map((area, i) => (
                            <tr key={area} className="border-b border-gray-200">
                                <th scope="row" className="py-3 md:py-4 pr-2 text-left text-base md:text-xl font-bold text-gray-900">{area}</th>
                                <td className="py-3 md:py-4 px-1"><Stars count={SCORES[i].before} label={t.power.stars} className="text-amber-600" /></td>
                                <td className="py-3 md:py-4 px-1 bg-amber-50"><Stars count={SCORES[i].after} label={t.power.stars} className="text-amber-600" /></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <p className="mt-10 text-center text-xl md:text-3xl font-bold italic leading-snug text-primary-700 font-display max-w-3xl mx-auto text-balance">{t.power.caption}</p>
            </div>
        </Section>

        {/* 5. Pricing */}
        <Section variant="light" py="py-16 md:py-24" className="!bg-slate-100">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className={`${heading} text-gray-900 mb-6`}>{t.pricing.title}</h2>
                <p className="text-lg md:text-2xl text-gray-800 leading-relaxed font-body mb-4">{emph(fmt(t.pricing.lead, PRICES), 'font-bold text-primary-600')}</p>
                <p className="text-base md:text-lg text-gray-700 leading-relaxed font-body max-w-3xl mx-auto mb-10">{t.pricing.body}</p>
                <div className="grid md:grid-cols-2 gap-5 md:gap-8">
                    <PriceCard primary title={t.pricing.personalTitle} startingAt={t.pricing.startingAt} price={PRICES.start} body={t.pricing.personalBody} cta={fmt(t.pricing.personalCta, PRICES)} />
                    <PriceCard title={t.pricing.businessTitle} startingAt={t.pricing.startingAt} price={PRICES.business} body={t.pricing.businessBody} cta={t.pricing.businessCta} />
                </div>
                <p className="mt-8 text-base md:text-lg text-gray-700 font-body">
                    {t.pricing.checkFirst}{' '}
                    <Link to={FREE_NAME_CHECK_LINK} className="inline-block py-2 font-bold text-primary-600 underline underline-offset-4 hover:text-primary-800">{t.hero.ctaCheck}</Link>
                </p>
            </div>
        </Section>

        {/* 6. Rewrite your story + notes */}
        <Section variant="dark" py="py-16 md:py-24">
            <div className="max-w-3xl mx-auto text-center">
                <h2 className={`${heading} text-white mb-6`}>
                    <span className="block">{t.rewrite.titleLine1}</span>{' '}
                    <span className="block text-amber-300">{t.rewrite.titleLine2}</span>
                </h2>
                <p className="text-base md:text-xl text-gray-200 leading-relaxed font-body mb-8">{t.rewrite.body}</p>
                <p className="text-xl md:text-3xl font-bold italic text-white font-display text-balance mb-12">{t.rewrite.quote}</p>

                <div className="rounded-3xl border border-primary-300/50 bg-primary-900/50 p-6 md:p-10 text-left mb-6 md:mb-8">
                    <h3 className="font-display font-bold leading-snug mb-4 text-balance">
                        <span className="block text-base md:text-lg text-primary-100 mb-1">{t.rewrite.note1Label}</span>{' '}
                        <span className="block text-2xl md:text-3xl text-white">{t.rewrite.note1Title}</span>
                    </h3>
                    <p className="text-base md:text-lg text-gray-200 leading-relaxed font-body">{emph(t.rewrite.note1Body, 'font-bold text-white')}</p>
                    <p className="mt-5 text-xl md:text-2xl font-bold text-white font-display">{t.rewrite.note1Closing}</p>
                </div>

                <div className="rounded-3xl border-2 border-amber-400/80 bg-amber-400/10 p-6 md:p-10 text-left">
                    <FiKey className="w-9 h-9 text-amber-300 mb-4" aria-hidden="true" />
                    <h3 className="font-display font-bold leading-snug mb-4 text-balance">
                        <span className="block text-base md:text-lg text-amber-300 mb-1">{t.rewrite.note2Label}</span>{' '}
                        <span className="block text-2xl md:text-3xl text-white">{t.rewrite.note2Title}</span>
                    </h3>
                    <p className="text-base md:text-lg text-gray-100 leading-relaxed font-body">{emph(t.rewrite.note2Body, 'font-bold text-amber-300')}</p>
                </div>
            </div>
        </Section>

        {/* 7. Mission */}
        <section className="relative bg-gradient-to-br from-indigo-950 via-primary-900 to-purple-950 border-t border-primary-800 px-4 md:px-8 py-16 md:py-24 overflow-hidden">
            <div
                className="absolute inset-0 opacity-50 pointer-events-none"
                style={{
                    backgroundImage: 'radial-gradient(1px 1px at 30px 40px, #fff, transparent), radial-gradient(1.5px 1.5px at 130px 90px, #fde68a, transparent), radial-gradient(1px 1px at 90px 170px, #fff, transparent), radial-gradient(1px 1px at 190px 210px, #c5b6e0, transparent)',
                    backgroundSize: '230px 250px',
                }}
                aria-hidden="true"
            />
            <div className="relative max-w-3xl mx-auto text-center">
                <h2 className={`${heading} text-white mb-8`}>{t.mission.title}</h2>
                <div className="space-y-5 mb-10">
                    {t.mission.paragraphs.map((paragraph) => (
                        <p key={paragraph} className="text-base md:text-xl text-gray-200 leading-relaxed font-body">{emph(paragraph, 'font-bold text-white')}</p>
                    ))}
                </div>
                <p className="text-2xl md:text-3xl font-bold text-amber-300 font-display leading-snug text-balance mb-10">{t.mission.closing}</p>
                <Link to={ROUTES.PRICING} className={`${goldButton} ${smallerOnPhones}`}>
                    {t.mission.cta} <FiArrowRight className="shrink-0" aria-hidden="true" />
                </Link>
            </div>
        </section>
    </PageWrapper>
    );
};

export default HomePage;
