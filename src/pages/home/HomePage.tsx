// src/pages/home/HomePage.tsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    FiArrowRight,
    FiCheckCircle,
    FiXCircle,
    FiUsers,
    FiCheck,
    FiPlus,
    FiActivity
} from 'react-icons/fi';

import PageWrapper from '@components/layouts/PageWrapper';
import Header from '@components/layouts/Header';
import Section from '@components/ui/Section';
import { ANIMATION, ROUTES } from '../../constants';
import { VisitorService } from '@api/index';
import { useI18n } from '../../i18n/I18nProvider';
import { emph, fmt, rich } from '../../i18n/format';
import { portfolioImage } from '../../utils/portfolioImage';

// Module-level variable to guarantee the API is only called once per page load
let hasRecordedVisit = false;

interface HomePageProps {
    isLoginModalOpen: boolean;
    setIsLoginModalOpen: (open: boolean) => void;
}

// Mini portfolio items for track record section (brand names stay in English)
const featuredLogos = [
    { fileName: '1.Gems&Jewelry.jpg', title: 'She Shines' },
    { fileName: '2.Lottery Agent.jpg', title: 'Sky Moon' },
    { fileName: '3.Gems&Jewellery2.jpg', title: 'Her Precious' },
    { fileName: '4.Mini Mart3.png', title: 'Trust Royal' },
    { fileName: '6.Real Estate.png', title: 'Iron Gate' },
    { fileName: '9.Computer Training.png', title: 'Tech Nova' },
    { fileName: '8.Pre School2.jpg', title: 'Future Top' },
    { fileName: '10.Audit Firm2.png', title: 'Precision Partners' },
];

// The three teaser stories: brand + logo; text comes from translations (same order)
const teaserBrands = [
    { name: 'She Shines', logo: '1.Gems&Jewelry.jpg' },
    { name: 'Iron Gate', logo: '6.Real Estate.png' },
    { name: 'Tech Nova', logo: '9.Computer Training.png' },
];

const HomePage: React.FC<HomePageProps> = ({ isLoginModalOpen, setIsLoginModalOpen }) => {
    const [visitorCount, setVisitorCount] = useState<number | null>(null);
    const { lang, t: allT } = useI18n();
    const t = allT.home;

    useEffect(() => {
        if (!hasRecordedVisit) {
            hasRecordedVisit = true;
            VisitorService.recordVisit();
        }

        const fetchCount = async () => {
            const response = await VisitorService.getVisitorCount();
            if (response.success && response.data !== undefined) {
                setVisitorCount(response.data);
            }
        };

        fetchCount();
        const interval = setInterval(fetchCount, 30000);
        return () => clearInterval(interval);
    }, []);

    return (
        <PageWrapper>
            <Header isLoginModalOpen={isLoginModalOpen} setIsLoginModalOpen={setIsLoginModalOpen} />

            {/* SECTION 1: HERO (The Cosmic Hook) */}
            <section className="relative bg-gradient-to-br from-indigo-950 via-primary-950 to-purple-950 text-white pt-[88px] sm:pt-24 xl:pt-40 pb-24 px-6 md:px-12 overflow-hidden">
                {/* Space background elements */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500 rounded-full mix-blend-screen filter blur-3xl opacity-10 pointer-events-none" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 pointer-events-none" />

                <div className="max-w-6xl mx-auto text-center relative z-10">
                    <motion.div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-xs font-semibold uppercase tracking-widest mb-6 font-body"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                    >
                        <FiActivity className="animate-pulse" />
                        <span>{t.hero.badge}</span>
                    </motion.div>

                    <motion.h1
                        className="text-3xl md:text-5xl lg:text-7xl font-extrabold mb-6 leading-tight max-w-5xl mx-auto font-display drop-shadow-2xl"
                        variants={ANIMATION.VARIANTS.FADE_UP}
                        initial="hidden"
                        animate="visible"
                    >
                        {t.hero.titleLine1} <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-300 via-purple-300 to-amber-300">
                            {t.hero.titleLine2}
                        </span>
                    </motion.h1>

                    <motion.h2
                        className="text-xl md:text-2xl lg:text-3xl font-bold mb-10 text-primary-200 max-w-3xl mx-auto font-display"
                        variants={ANIMATION.VARIANTS.FADE_UP}
                        initial="hidden"
                        animate="visible"
                        custom={0.1}
                    >
                        {t.hero.subtitle}
                    </motion.h2>

                    <motion.p
                        className="text-base md:text-lg lg:text-xl mb-12 text-primary-100 max-w-4xl mx-auto leading-relaxed font-body font-light"
                        variants={ANIMATION.VARIANTS.FADE_UP}
                        initial="hidden"
                        animate="visible"
                        custom={0.2}
                    >
                        {rich(t.hero.body, { sextile: <span className="font-bold text-amber-300">{t.hero.sextile}</span> })}
                    </motion.p>

                    {/* Match & Clash Interactive Dashboard Panel */}
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12 bg-primary-900/30 backdrop-blur-md rounded-3xl p-6 md:p-8 border border-primary-800 shadow-2xl relative overflow-hidden"
                        variants={ANIMATION.VARIANTS.FADE_UP}
                        initial="hidden"
                        animate="visible"
                        custom={0.3}
                    >
                        {/* Name Matched Panel */}
                        <div className="bg-emerald-950/10 border border-emerald-500/20 rounded-2xl p-6 text-left space-y-4">
                            <span className="inline-block bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider font-body">
                                {t.hero.matched}
                            </span>
                            <div className="grid grid-cols-2 gap-3 text-emerald-100 font-display font-bold text-base md:text-lg">
                                {t.hero.matchedItems.map((item) => (
                                    <div key={item} className="flex items-center gap-2">
                                        <FiCheckCircle className="text-emerald-400 flex-shrink-0" />
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Name Clashes Panel */}
                        <div className="bg-rose-950/10 border border-rose-500/20 rounded-2xl p-6 text-left space-y-4">
                            <span className="inline-block bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider font-body">
                                {t.hero.clashes}
                            </span>
                            <div className="grid grid-cols-2 gap-3 text-rose-100 font-display font-bold text-base md:text-lg">
                                {t.hero.clashItems.map((item) => (
                                    <div key={item} className="flex items-center gap-2">
                                        <FiXCircle className="text-rose-400 flex-shrink-0" />
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* CTA Button */}
                    <motion.div
                        variants={ANIMATION.VARIANTS.FADE_UP}
                        initial="hidden"
                        animate="visible"
                        custom={0.4}
                        className="space-y-4"
                    >
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link
                                to={ROUTES.PRICING}
                                className="inline-flex items-center justify-center gap-2 bg-amber-400/10 border-2 border-amber-400/70 hover:bg-amber-400/20 hover:border-amber-300 text-amber-200 hover:text-amber-100 font-bold text-lg py-4 px-10 rounded-full transition-all duration-300 transform hover:-translate-y-1 font-body w-full sm:w-auto"
                            >
                                {t.hero.ctaPricing}
                                <FiArrowRight aria-hidden="true" />
                            </Link>
                            <button
                                onClick={() => {
                                    document.getElementById('why-alignment-matters')?.scrollIntoView({ behavior: 'smooth' });
                                }}
                                className="inline-flex items-center justify-center bg-transparent border-2 border-primary-300/40 hover:border-amber-400 hover:text-amber-400 text-primary-200 font-bold text-lg py-4 px-10 rounded-full transition-all duration-300 transform hover:-translate-y-1 font-body w-full sm:w-auto cursor-pointer"
                            >
                                {t.hero.ctaSecondary}
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Visitor Counter Section */}
            <Section variant="dark" py="py-12" className="border-y border-white/10 bg-primary-950">
                <motion.div
                    className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto"
                    variants={ANIMATION.VARIANTS.FADE_UP}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-primary-400 rounded-full text-primary-950">
                            <FiUsers className="text-2xl md:text-3xl" />
                        </div>
                        <h2 className="text-3xl md:text-5xl font-black text-white tabular-nums font-display">
                            {visitorCount !== null ? visitorCount.toLocaleString(lang) : '...'}
                        </h2>
                    </div>
                    <p className="text-lg md:text-xl text-primary-200 font-medium font-body">
                        {t.visitors.caption}
                    </p>
                    <div className="mt-4 flex items-center gap-2">
                        <span className="flex h-3 w-3 relative">
                            <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                        </span>
                        <span className="text-sm text-green-400 font-semibold tracking-wide uppercase font-body">{t.visitors.live}</span>
                    </div>
                </motion.div>
            </Section>


            {/* SECTION 2: WHY ALIGNMENT MATTERS (Dual Destinies) */}
            <div id="why-alignment-matters" />
            <Section variant="light" py="py-24" className="bg-slate-50">
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        className="text-center mb-16"
                        variants={ANIMATION.VARIANTS.FADE_UP}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <span className="text-primary-600 text-xs font-bold tracking-widest uppercase mb-3 block font-body">{t.why.eyebrow}</span>
                        <h2 className="text-3xl md:text-5xl font-extrabold mb-6 text-gray-900 leading-tight font-display">
                            {t.why.titleLine1} <br />
                            <span className="text-primary-600">{t.why.titleLine2}</span>
                        </h2>
                        <div className="w-24 h-1 bg-primary-500 mx-auto mb-8"></div>
                        <p className="text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed max-w-4xl mx-auto font-body font-light">
                            {rich(t.why.body, { science: <span className="font-semibold text-primary-900">{t.why.science}</span> })}
                        </p>
                    </motion.div>

                    {/* Aligned vs Misaligned Contrast Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {/* Aligned Card */}
                        <motion.div
                            className="bg-emerald-50 border border-emerald-200 rounded-3xl p-8 shadow-lg relative overflow-hidden group hover:border-emerald-400 transition-colors"
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
                            <h3 className="text-lg md:text-xl font-extrabold text-emerald-900 mb-6 flex items-center gap-3 font-display">
                                <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-600">
                                    <FiCheck />
                                </div>
                                <span>{t.why.alignedTitle}</span>
                            </h3>
                            <ul className="space-y-4 text-emerald-850 font-body font-medium text-sm md:text-base">
                                {t.why.alignedItems.map((item) => (
                                    <li key={item} className="flex items-center gap-3">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        {/* Misaligned Card */}
                        <motion.div
                            className="bg-rose-50 border border-rose-200 rounded-3xl p-8 shadow-lg relative overflow-hidden group hover:border-rose-400 transition-colors"
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full blur-2xl pointer-events-none" />
                            <h3 className="text-lg md:text-xl font-extrabold text-rose-900 mb-6 flex items-center gap-3 font-display">
                                <div className="w-8 h-8 rounded-full bg-rose-500/10 flex items-center justify-center text-rose-600">
                                    <FiPlus className="rotate-45" />
                                </div>
                                <span>{t.why.misalignedTitle}</span>
                            </h3>
                            <ul className="space-y-4 text-rose-850 font-body font-medium text-sm md:text-base">
                                {t.why.misalignedItems.map((item) => (
                                    <li key={item} className="flex items-center gap-3">
                                        <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </Section>


            {/* SECTION 3: THE BLUEPRINT (What You Receive) */}
            <Section variant="dark" py="py-24" className="bg-primary-950">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        className="text-center mb-16"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-primary-300 text-xs font-bold tracking-widest uppercase mb-3 block font-body">{t.blueprint.eyebrow}</span>
                        <h2 className="text-3xl md:text-5xl font-extrabold mb-6 text-white font-display">{t.blueprint.title}</h2>
                        <div className="w-24 h-1 bg-primary-400 mx-auto mb-8"></div>
                        <p className="text-base md:text-lg lg:text-xl text-primary-200 max-w-3xl mx-auto leading-relaxed font-body font-light">
                            {t.blueprint.body}
                        </p>
                    </motion.div>

                    {/* 8 Value Pillars Grid */}
                    {/* What the report covers (not a sequence, so checkmarks rather than numbers) */}
                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
                        {t.blueprint.pillars.map((pillar, index) => (
                            <motion.li
                                key={index}
                                className="bg-primary-900/20 border border-primary-800/60 rounded-2xl px-4 py-4 md:p-6 flex items-start gap-3 md:flex-col md:gap-4 shadow-xl"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <FiCheck className="shrink-0 mt-0.5 w-5 h-5 md:w-6 md:h-6 text-primary-300" aria-hidden="true" />
                                <p className="text-white text-base font-bold font-display leading-snug">
                                    {pillar}
                                </p>
                            </motion.li>
                        ))}
                    </ul>
                </div>
            </Section>


            {/* SECTION 4: WHO THIS IS FOR (A Selection Protocol) */}
            <Section variant="light" py="py-24" className="bg-white">
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        className="text-center mb-16"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-primary-600 text-xs font-bold tracking-widest uppercase mb-3 block font-body">{t.whoFor.eyebrow}</span>
                        <h2 className="text-3xl md:text-5xl font-extrabold mb-6 text-gray-900 font-display">{t.whoFor.title}</h2>
                        <div className="w-24 h-1 bg-primary-500 mx-auto mb-8"></div>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
                        {/* Ready list */}
                        <div className="space-y-6">
                            <h3 className="text-base md:text-lg font-bold text-gray-900 uppercase tracking-wider font-body mb-4">{t.whoFor.readyTitle}</h3>
                            <ul className="space-y-4">
                                {t.whoFor.readyItems.map((item, index) => (
                                    <li key={index} className="flex items-start gap-3 text-gray-700 font-body text-sm md:text-base">
                                        <FiCheckCircle className="text-emerald-500 mt-1 flex-shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Not ready list */}
                        <div className="space-y-6 bg-slate-50 border border-gray-100 rounded-3xl p-8">
                            <h3 className="text-base md:text-lg font-bold text-gray-500 uppercase tracking-wider font-body mb-4">{t.whoFor.notTitle}</h3>
                            <ul className="space-y-4">
                                {t.whoFor.notItems.map((item, index) => (
                                    <li key={index} className="flex items-start gap-3 text-gray-500 font-body text-sm md:text-base">
                                        <FiXCircle className="text-rose-400 mt-1 flex-shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </Section>


            {/* SECTION 5: TRACK RECORD & VISUAL PROOF */}
            <Section variant="dark" py="py-24" className="bg-primary-950 border-t border-b border-primary-900/60 relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-900/10 rounded-full blur-3xl pointer-events-none" />

                <div className="max-w-6xl mx-auto relative z-10">
                    <motion.div
                        className="text-center mb-16"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-primary-300 text-xs font-bold tracking-widest uppercase mb-3 block font-body">{t.track.eyebrow}</span>
                        <h2 className="text-3xl md:text-5xl font-extrabold mb-6 text-white font-display">{t.track.title}</h2>
                        <div className="w-24 h-1 bg-primary-400 mx-auto mb-8"></div>
                    </motion.div>

                    {/* Stats Dashboard */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-16 text-center">
                        {t.track.stats.map((stat) => (
                            <div key={stat.value} className="bg-primary-900/30 border border-primary-800/40 rounded-3xl p-8 backdrop-blur-sm">
                                <div className="text-4xl md:text-4xl lg:text-6xl font-black text-primary-300 mb-2 font-display whitespace-nowrap">{stat.value}</div>
                                <p className="text-primary-100 text-base font-medium font-body">{stat.label}</p>
                            </div>
                        ))}
                    </div>

                    {/* Visual Proof Logo Tiles Grid (Placement Guide - Final Decision Requirement!) */}
                    <div className="space-y-8">
                        <h3 className="text-lg md:text-xl font-extrabold text-white text-center font-display mb-6">
                            {t.track.logosTitle}
                        </h3>

                        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 max-w-6xl mx-auto">
                            {featuredLogos.map((logo) => (
                                <div
                                    key={logo.fileName}
                                    className="aspect-square bg-white rounded-2xl p-2 shadow-xl border border-primary-800 flex items-center justify-center relative overflow-hidden group hover:scale-105 hover:border-primary-400 transition-all duration-300"
                                >
                                    <img
                                        src={portfolioImage(logo.fileName)}
                                        alt={logo.title}
                                        loading="lazy"
                                        className="max-w-full max-h-full object-contain"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/150?text=Logo';
                                        }}
                                    />
                                </div>
                            ))}
                        </div>

                        <div className="text-center pt-4">
                            <Link
                                to="/portfolios"
                                className="inline-flex items-center py-3 px-2 text-primary-300 hover:text-primary-100 font-bold tracking-wide text-sm uppercase transition-colors font-body"
                            >
                                <span>{t.track.viewPortfolios}</span>
                                <FiArrowRight className="ml-2" />
                            </Link>
                        </div>
                    </div>
                </div>
            </Section>


            {/* SECTION 6: THREE MOST DOCUMENTED TRANSFORMATIONS (Teaser) */}
            <Section variant="light" py="py-24" className="bg-slate-50">
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        className="text-center mb-16"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-primary-600 text-xs font-bold tracking-widest uppercase mb-3 block font-body">{t.proven.eyebrow}</span>
                        <h2 className="text-3xl md:text-5xl font-extrabold mb-6 text-gray-900 font-display">{t.proven.title}</h2>
                        <div className="w-24 h-1 bg-primary-500 mx-auto mb-8"></div>
                    </motion.div>

                    {/* Top 3 Teasers */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                        {teaserBrands.map((brand, i) => {
                            const story = t.proven.stories[i];
                            return (
                                <div key={brand.name} className="bg-white border border-gray-200 rounded-3xl p-8 shadow-md hover:shadow-xl hover:border-primary-400/50 transition-all duration-300 flex flex-col justify-between">
                                    <div>
                                        <span className="text-primary-600 text-xs font-semibold block mb-2 font-body">{story.industry}</span>
                                        <h4 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-4 font-display">{brand.name}</h4>
                                        <p className="text-gray-700 text-sm md:text-base leading-relaxed font-body font-light mb-6">
                                            {rich(story.before, { result: <span className="font-bold text-emerald-600">{story.result}</span> })}
                                        </p>
                                    </div>
                                    <div className="aspect-square w-24 bg-white border border-gray-100 p-2 rounded-xl flex items-center justify-center">
                                        <img src={portfolioImage(brand.logo)} loading="lazy" alt={fmt(t.proven.logoAlt, { name: brand.name })} className="max-w-full max-h-full object-contain" />
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="text-center">
                        <Link
                            to="/success-stories"
                            className="inline-flex items-center py-3 px-2 text-primary-600 hover:text-primary-800 font-bold tracking-wide text-sm uppercase transition-colors font-body"
                        >
                            <span>{t.proven.viewAll}</span>
                            <FiArrowRight className="ml-2" />
                        </Link>
                    </div>
                </div>
            </Section>


            {/* SECTION 7: FINAL CALL TO ACTION (Ready to Align?) */}
            <Section variant="dark" py="py-24" className="bg-gradient-to-br from-indigo-950 via-primary-950 to-purple-950 text-center border-t border-primary-900/60 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-primary-500/5 to-transparent pointer-events-none" />

                <motion.div
                    variants={ANIMATION.VARIANTS.FADE_UP}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto relative z-10"
                >
                    <span className="text-primary-300 text-xs font-bold tracking-widest uppercase mb-3 block font-body">{t.finalCta.eyebrow}</span>
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold mb-8 text-white font-display leading-tight">
                        {t.finalCta.titleLine1} <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-300 to-purple-300">{t.finalCta.titleLine2}</span>
                    </h2>

                    <p className="text-base md:text-lg lg:text-xl text-primary-100 mb-8 max-w-3xl mx-auto leading-relaxed font-body font-light">
                        {t.finalCta.body}
                    </p>

                    <div className="bg-primary-900/40 border border-primary-800/80 rounded-2xl p-6 inline-block shadow-2xl backdrop-blur-sm">
                        <p className="text-lg md:text-xl text-primary-200 font-semibold italic font-display">
                            {t.finalCta.quote}
                        </p>
                    </div>

                    <div className="relative mt-14 mb-12 max-w-3xl mx-auto rounded-3xl p-px bg-gradient-to-b from-amber-300 via-amber-400/30 to-primary-500/30 shadow-2xl shadow-primary-950/60">
                        {/* Sextile symbol, set into the top edge like a seal */}
                        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-primary-950 border border-amber-300 flex items-center justify-center">
                            <svg viewBox="0 0 24 24" className="w-7 h-7 text-amber-300" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
                                <path d="M12 2.5v19M3.8 7.25l16.4 9.5M20.2 7.25l-16.4 9.5" />
                            </svg>
                        </div>
                        <div className="rounded-[calc(1.5rem-1px)] bg-gradient-to-b from-primary-900 to-primary-950 px-5 pt-12 pb-8 md:px-12 md:pt-14 md:pb-10">
                            <h3 className="font-display font-bold leading-snug mb-5 text-balance break-keep">
                                <span className="block text-base md:text-lg text-amber-300 mb-1">{t.finalCta.noteLabel}</span>{' '}
                                <span className="block text-2xl md:text-3xl text-white">{t.finalCta.noteTitle}</span>
                            </h3>
                            <p className="text-base md:text-lg text-primary-100 leading-relaxed font-body text-left">
                                {emph(t.finalCta.noteBody, 'font-semibold text-white')}
                            </p>
                            <p className="mt-6 text-xl md:text-2xl font-bold text-amber-300 font-display text-balance">
                                {t.finalCta.noteClosing}
                            </p>
                        </div>
                    </div>

                    <div>
                        <Link
                            to="/pricing"
                            className="inline-flex items-center justify-center bg-gradient-to-r from-amber-400 to-orange-500 text-primary-950 font-extrabold text-base md:text-lg py-4 px-10 rounded-full hover:from-amber-300 hover:to-orange-400 transition-all duration-300 shadow-xl shadow-amber-500/10 hover:shadow-amber-500/30 transform hover:-translate-y-1 font-body"
                        >
                            {t.finalCta.cta} <FiArrowRight className="ml-2 font-extrabold" />
                        </Link>
                    </div>
                </motion.div>
            </Section>
        </PageWrapper>
    );
};

export default HomePage;
