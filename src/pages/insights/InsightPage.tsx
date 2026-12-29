// src/pages/insights/InsightPage.tsx
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FiStar,
    FiTrendingUp,
    FiAward,
    FiTarget,
    FiZap,
    FiCompass,
    FiGlobe,
    FiHeart,
    FiAlertTriangle,
    FiShield,
    FiChevronDown,
    FiChevronUp,
    FiFilter,
    FiSearch,
    FiUser,
    FiBriefcase,
    FiActivity
} from 'react-icons/fi';

import PageWrapper from '@components/layouts/PageWrapper';
import Header from '@components/layouts/Header';
import Section from '@components/ui/Section';
import { useT } from '../../i18n/I18nProvider';
import { rich } from '../../i18n/format';

// Import images using dynamic imports
const elonMuskImage = '/elon_musk.jpg';
const jeffBezosImage = '/jeff_bezos.jpg';
const billGatesImage = '/bill_gates.jpg';
const taylorSwiftImage = '/taylor_swift.jpg';
const michaelJacksonImage = '/michael_jackson.jpg';
const steveJobsImage = '/steve_jobs.jpg';
const michaelDellImage = '/michael_dell.jpg';
const larryPageImage = '/larry_page.jpg';
const sergeyBrinImage = '/sergey_brin.jpg';
const markZuckerbergImage = '/mark_zukerberg.jpg';
const zhangYimingImage = '/zhang_yiming.jpg';
const timCookImage = '/tim_cook.jpg';
const maoZedongImage = '/mao_zedong.jpg';

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (delay = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] },
    }),
};

const slideInLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: (delay = 0) => ({
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, delay, ease: "easeOut" },
    }),
};

const slideInRight = {
    hidden: { opacity: 0, x: 50 },
    visible: (delay = 0) => ({
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, delay, ease: "easeOut" },
    }),
};

const scaleIn = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: (delay = 0) => ({
        opacity: 1,
        scale: 1,
        transition: { duration: 0.5, delay, ease: "easeOut" },
    }),
};

// Static data per person (same order as the "people" text in locales/<lang>/insight.ts).
// Names stay in English; all descriptive text comes from translations.
const billionaires = [
    { name: "Elon Musk", image: elonMuskImage, color: "from-blue-600 to-purple-700", category: "tech" },
    { name: "Jeff Bezos", image: jeffBezosImage, color: "from-orange-600 to-amber-700", category: "tech" },
    { name: "Bill Gates", image: billGatesImage, color: "from-cyan-600 to-blue-700", category: "tech" },
    { name: "Michael Dell", image: michaelDellImage, color: "from-green-600 to-teal-700", category: "tech" },
    { name: "Larry Page", image: larryPageImage, color: "from-blue-600 to-indigo-700", category: "tech" },
    { name: "Sergey Brin", image: sergeyBrinImage, color: "from-purple-600 to-blue-700", category: "tech" },
    { name: "Mark Zuckerberg", image: markZuckerbergImage, color: "from-blue-600 to-cyan-700", category: "tech" },
    { name: "Zhang Yiming", image: zhangYimingImage, color: "from-red-600 to-pink-700", category: "tech" },
    { name: "Taylor Swift", image: taylorSwiftImage, color: "from-purple-600 to-pink-700", category: "entertainment" },
    { name: "Michael Jackson", image: michaelJacksonImage, color: "from-gray-600 to-slate-700", category: "entertainment" },
    { name: "Steve Jobs", image: steveJobsImage, color: "from-slate-600 to-gray-800", category: "tech" },
    { name: "Tim Cook", image: timCookImage, color: "from-gray-700 to-slate-800", category: "tech" },
    { name: "Mao Zedong", image: maoZedongImage, color: "from-red-800 to-red-900", category: "politics" },
];

// Categories for filtering
const categories = [
    { id: 'all', icon: FiGlobe },
    { id: 'tech', icon: FiZap },
    { id: 'entertainment', icon: FiHeart },
    { id: 'politics', icon: FiShield },
] as const;

// Sort options
// const sortOptions = [
//     { id: 'netWorth', name: 'Net Worth (High to Low)' },
//     { id: 'name', name: 'Name (A-Z)' },
//     { id: 'grade', name: 'Grade (High to Low)' },
// ];

interface InsightPageProps {
    isLoginModalOpen: boolean;
    setIsLoginModalOpen: (open: boolean) => void;
}

const InsightPage: React.FC<InsightPageProps> = ({ isLoginModalOpen, setIsLoginModalOpen }) => {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('netWorth');
    const [expandedCard, setExpandedCard] = useState<string | null>(null);
    const t = useT().insight;

    // Merge static data with the translated text for the current language
    const people = useMemo(
        () => billionaires.map((p, i) => ({ ...p, ...t.people[i] })),
        [t]
    );

    // Filter and sort billionaires
    const filteredAndSortedBillionaires = useMemo(() => {
        let filtered = people.filter(person => {
            const matchesCategory = selectedCategory === 'all' || person.category === selectedCategory;
            const matchesSearch = person.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                person.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                person.entities.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesCategory && matchesSearch;
        });

        // Sort
        // filtered.sort((a, b) => {
        //     switch (sortBy) {
        //         case 'netWorth':
        //             const aWorth = parseFloat(a.netWorth.replace(/[^0-9.]/g, ''));
        //             const bWorth = parseFloat(b.netWorth.replace(/[^0-9.]/g, ''));
        //             return bWorth - aWorth;
        //         case 'name':
        //             return a.name.localeCompare(b.name);
        //         case 'grade':
        //             const aGrade = a.grade.includes('⭐⭐⭐⭐⭐') ? 5 : a.grade.includes('⭐⭐⭐⭐') ? 4 : a.grade.includes('⭐⭐⭐') ? 3 : 1;
        //             const bGrade = b.grade.includes('⭐⭐⭐⭐⭐') ? 5 : b.grade.includes('⭐⭐⭐⭐') ? 4 : b.grade.includes('⭐⭐⭐') ? 3 : 1;
        //             return bGrade - aGrade;
        //         default:
        //             return 0;
        //     }
        // });

        return filtered;
    }, [people, selectedCategory, searchTerm, sortBy]);

    const toggleCardExpansion = (name: string) => {
        setExpandedCard(expandedCard === name ? null : name);
    };

    return (
        <PageWrapper>
            <Header isLoginModalOpen={isLoginModalOpen} setIsLoginModalOpen={setIsLoginModalOpen} />

            {/* Main Content Section */}
            <main className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 text-white relative overflow-hidden pt-[88px] sm:pt-24 xl:pt-20 pb-12 md:pb-16">
                {/* Background Elements */}
                <div className="absolute inset-0">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full filter blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-slate-900/90"></div>
                </div>

                <div className="relative z-10 container mx-auto px-6 max-w-6xl">
                    <motion.div
                        // @ts-ignore
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        custom={0.2}
                        className="mb-12 xl:mt-12"
                    >
                        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 text-transparent bg-clip-text leading-tight pb-1 bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 text-center">
                            {t.title}
                        </h1>
                        <div className="w-24 h-2 bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 mx-auto mb-8 rounded-full"></div>
                        <p className="text-xl text-gray-300 max-w-4xl mx-auto text-center mb-16 leading-relaxed">
                            {t.intro}
                        </p>

                        {/* Filters */}
                        <div className="max-w-3xl mx-auto space-y-6">
                            {/* Category Filters */}
                            <div className="flex flex-wrap gap-3 justify-center">
                                {categories.map((category) => {
                                    const Icon = category.icon;
                                    return (
                                        <motion.button
                                            key={category.id}
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => setSelectedCategory(category.id)}
                                            className={`flex items-center gap-2 px-5 py-3 sm:px-8 sm:py-4 text-sm sm:text-base rounded-full font-semibold transition-all duration-300 ${selectedCategory === category.id
                                                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-xl shadow-purple-500/25 scale-105'
                                                : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 border border-gray-700/50 backdrop-blur-sm'
                                                }`}
                                        >
                                            <Icon className="w-4 h-4" />
                                            {t.categories[category.id]}
                                        </motion.button>
                                    );
                                })}
                            </div>


                        </div>
                    </motion.div>
                </div>
                {/* Results Count */}
                <motion.div
                    // @ts-ignore
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={0.2}
                    className="text-center mb-8"
                >
                    <p className="text-xl md:text-xl font-bold mb-6 text-white text-center">
                        {rich(t.showing, { count: <span className="font-bold text-yellow-400">{filteredAndSortedBillionaires.length}</span> })}
                    </p>
                </motion.div>

                {/* Billionaires Grid */}
                <div className="space-y-16 px-4 sm:px-6">
                    <div className="max-w-6xl mx-auto">
                        <AnimatePresence>
                            {filteredAndSortedBillionaires.map((person, index) => (
                                <motion.div
                                    key={person.name}
                                    // @ts-ignore
                                    variants={scaleIn}
                                    initial="hidden"
                                    animate="visible"
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    viewport={{ once: true }}
                                    custom={0.5 + index * 0.1}
                                    className="group mb-10 md:mb-16 last:mb-0"
                                >
                                    <div className="bg-gray-900/60 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-gray-800/50 hover:shadow-3xl hover:shadow-purple-900/20 transition-all duration-500 hover:-translate-y-1">
                                        {/* Header Section */}
                                        <div className={`relative bg-gradient-to-r ${person.color} p-4 sm:p-8 md:p-12 text-white overflow-hidden`}>
                                            {/* Background Pattern */}
                                            <div className="absolute inset-0 opacity-20">
                                                <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full filter blur-3xl"></div>
                                                <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/10 rounded-full filter blur-3xl"></div>
                                                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/20"></div>
                                            </div>

                                            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8">
                                                {/* Photo shown whole (3:2, same as the image files) and large
                                                    enough to read the name and chart printed on it. */}
                                                <div className="relative w-full max-w-md lg:w-[380px] lg:max-w-none shrink-0">
                                                    <div className="aspect-[3/2] rounded-2xl overflow-hidden border-4 border-white/30 shadow-2xl ring-4 ring-white/10 bg-black/20">
                                                        <img
                                                            src={person.image}
                                                            alt={person.name}
                                                            width={1200}
                                                            height={800}
                                                            loading={index < 2 ? 'eager' : 'lazy'}
                                                            decoding="async"
                                                            className="w-full h-full object-cover"
                                                        />
                                                    </div>
                                                </div>

                                                <div className="flex-1 w-full min-w-0 text-center lg:text-left">
                                                    <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black mb-3 sm:mb-4 text-white">{person.name}</h3>
                                                    <p className="text-xl md:text-2xl text-white/90 mb-3 font-medium tracking-wide">{person.title}</p>
                                                    <p className="text-lg md:text-xl text-white/80 mb-6 font-light">{person.entities}</p>
                                                    <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 mb-8">
                                                        <p className="text-xl sm:text-2xl md:text-3xl lg:text-2xl font-black text-yellow-400 leading-tight">{person.netWorth}</p>
                                                        <div className="flex items-center gap-2 sm:gap-3 bg-white/10 px-3 sm:px-4 py-2 rounded-3xl max-w-full backdrop-blur-sm">
                                                            <FiStar className="w-4 h-4 sm:w-6 sm:h-6 shrink-0 text-yellow-400" />
                                                            <span className="text-[13px] sm:text-base font-bold text-white text-left">{person.grade}</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* View More / View Less Button - Show on all screen sizes */}
                                                <motion.button
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                    onClick={() => toggleCardExpansion(person.name)}
                                                    className="shrink-0 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full hover:bg-white/30 transition-all font-semibold text-white whitespace-nowrap border-2 border-white/30 shadow-lg hover:shadow-xl"
                                                >
                                                    {expandedCard === person.name ? (
                                                        <span className="flex items-center gap-2">
                                                            {t.viewLess}
                                                            <FiChevronUp className="w-5 h-5" />
                                                        </span>
                                                    ) : (
                                                        <span className="flex items-center gap-2">
                                                            {t.viewMore}
                                                            <FiChevronDown className="w-5 h-5" />
                                                        </span>
                                                    )}
                                                </motion.button>
                                            </div>
                                        </div>

                                        {/* Analysis Section */}
                                        <AnimatePresence>
                                            {expandedCard === person.name && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.3 }}
                                                    className="overflow-hidden"
                                                >
                                                    <div className="p-3 sm:p-8 md:p-12 space-y-5 sm:space-y-8">
                                                        {/* Cosmic Blueprint */}
                                                        <motion.div
                                                            // @ts-ignore
                                                            variants={slideInLeft}
                                                            initial="hidden"
                                                            animate="visible"
                                                            custom={0.1}
                                                            className="bg-gradient-to-br from-blue-900/40 to-indigo-900/40 rounded-3xl p-5 sm:p-8 md:p-12 border-2 border-blue-700/30 shadow-xl hover:shadow-2xl hover:shadow-blue-900/20 transition-all duration-300 backdrop-blur-sm hover:-translate-y-1"
                                                        >
                                                            <div className="flex items-center gap-4 mb-6">
                                                                <div className="w-12 h-12 sm:w-16 sm:h-16 flex-shrink-0 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center shadow-xl ring-4 ring-blue-500/20">
                                                                    <FiTarget className="w-7 h-7 text-white" />
                                                                </div>
                                                                <div>
                                                                    <h4 className="text-lg sm:text-2xl font-bold text-white leading-snug">{person.analysis.blueprint.title}</h4>
                                                                    <p className="text-gray-300 mt-1 text-sm sm:text-lg">{person.analysis.blueprint.content}</p>
                                                                </div>
                                                            </div>
                                                            <div className="space-y-4">
                                                                {person.analysis.blueprint.details.map((detail, idx) => (
                                                                    <div key={idx} className="bg-gray-800/60 rounded-xl p-4 sm:p-6 text-sm sm:text-base leading-relaxed text-gray-200 backdrop-blur-sm border border-gray-700/30 hover:bg-gray-800/70 transition-colors">
                                                                        {detail}
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </motion.div>

                                                        {/* Name Analysis */}
                                                        <motion.div
                                                            // @ts-ignore
                                                            variants={slideInRight}
                                                            initial="hidden"
                                                            animate="visible"
                                                            custom={0.2}
                                                            className="bg-gradient-to-br from-yellow-900/40 to-amber-900/40 rounded-3xl p-5 sm:p-8 md:p-12 border-2 border-yellow-700/30 shadow-xl hover:shadow-2xl hover:shadow-yellow-900/20 transition-all duration-300 backdrop-blur-sm hover:-translate-y-1"
                                                        >
                                                            <div className="flex items-center gap-4 mb-6">
                                                                <div className="w-12 h-12 sm:w-16 sm:h-16 flex-shrink-0 bg-gradient-to-r from-yellow-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-xl ring-4 ring-yellow-500/20">
                                                                    <FiAward className="w-7 h-7 text-white" />
                                                                </div>
                                                                <div>
                                                                    <h4 className="text-lg sm:text-2xl font-bold text-white leading-snug">{person.analysis.name.title}</h4>
                                                                    <p className="text-gray-300 mt-1 text-sm sm:text-lg">{person.analysis.name.content}</p>
                                                                </div>
                                                            </div>
                                                            <div className="space-y-4">
                                                                {person.analysis.name.details.map((detail, idx) => (
                                                                    <div key={idx} className="bg-gray-800/60 rounded-xl p-4 sm:p-6 text-sm sm:text-base leading-relaxed text-gray-200 backdrop-blur-sm border border-gray-700/30 hover:bg-gray-800/70 transition-colors">
                                                                        {detail}
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </motion.div>

                                                        {/* Company Analysis */}
                                                        <motion.div
                                                            // @ts-ignore
                                                            variants={slideInLeft}
                                                            initial="hidden"
                                                            animate="visible"
                                                            custom={0.3}
                                                            className="bg-gradient-to-br from-green-900/40 to-emerald-900/40 rounded-3xl p-5 sm:p-8 md:p-12 border-2 border-green-700/30 shadow-xl hover:shadow-2xl hover:shadow-green-900/20 transition-all duration-300 backdrop-blur-sm hover:-translate-y-1"
                                                        >
                                                            <div className="flex items-center gap-4 mb-6">
                                                                <div className="w-12 h-12 sm:w-16 sm:h-16 flex-shrink-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-xl ring-4 ring-green-500/20">
                                                                    <FiTrendingUp className="w-7 h-7 text-white" />
                                                                </div>
                                                                <div>
                                                                    <h4 className="text-lg sm:text-2xl font-bold text-white leading-snug">{person.analysis.companies.title}</h4>
                                                                    <p className="text-gray-300 mt-1 text-sm sm:text-lg">{person.analysis.companies.subtitle}</p>
                                                                </div>
                                                            </div>
                                                            <div className="space-y-4">
                                                                {person.analysis.companies.details.map((company, idx) => (
                                                                    <div key={idx} className="bg-gray-800/60 rounded-xl p-4 sm:p-8 border border-gray-700/30 hover:bg-gray-800/70 transition-colors backdrop-blur-sm">
                                                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 sm:mb-4">
                                                                            <h5 className="font-bold text-white text-base sm:text-xl">{company.name}</h5>
                                                                            <span className="self-start sm:self-auto text-xs sm:text-sm font-bold text-emerald-400 bg-emerald-900/50 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-emerald-700/50">
                                                                                {company.vibration}
                                                                            </span>
                                                                        </div>
                                                                        <p className="text-gray-200 leading-relaxed text-sm sm:text-lg">{company.analysis}</p>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </motion.div>

                                                        {/* Conclusion */}
                                                        {person.analysis.conclusion && (
                                                            <motion.div
                                                                // @ts-ignore
                                                                variants={fadeUp}
                                                                initial="hidden"
                                                                animate="visible"
                                                                custom={0.4}
                                                                className="bg-gradient-to-br from-purple-900/40 to-gray-900/40 rounded-3xl p-5 sm:p-8 md:p-12 text-white border border-purple-700/30 backdrop-blur-sm hover:shadow-2xl hover:shadow-purple-900/20 transition-all duration-300"
                                                            >
                                                                <h4 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 flex items-center gap-3 sm:gap-4">
                                                                    <FiZap className="w-8 h-8 text-yellow-400" />
                                                                    {t.conclusion}
                                                                </h4>
                                                                <p className="text-gray-200 leading-relaxed text-base sm:text-xl">{person.analysis.conclusion}</p>
                                                            </motion.div>
                                                        )}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </main>

            {/* Conclusion Section */}
            <Section variant="dark" py="pt-12 md:pt-16 pb-16 md:pb-24">
                <motion.div
                    // @ts-ignore
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={0.1}
                    className="bg-gradient-to-br from-indigo-900/60 to-blue-900/60 backdrop-blur-xl rounded-3xl p-6 sm:p-12 md:p-16 border border-indigo-600/30 shadow-2xl"
                >
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black mb-8 text-transparent bg-clip-text leading-tight pb-1 bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 text-center">
                        {t.law.title}
                    </h2>
                    <div className="w-24 h-2 bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 mx-auto mb-12 rounded-full"></div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                        <motion.div
                            whileHover={{ scale: 1.03, y: -5 }}
                            className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 sm:p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:shadow-2xl hover:shadow-white/10 hover:-translate-y-2"
                        >
                            <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center mb-6 shadow-xl ring-4 ring-blue-400/20">
                                <FiStar className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">{t.law.cards[0].title}</h3>
                            <p className="text-gray-300 leading-relaxed text-base sm:text-lg">
                                {t.law.cards[0].text}
                            </p>
                        </motion.div>

                        <motion.div
                            whileHover={{ scale: 1.03, y: -5 }}
                            className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 sm:p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:shadow-2xl hover:shadow-white/10 hover:-translate-y-2"
                        >
                            <div className="w-16 h-16 bg-gradient-to-r from-indigo-400 to-blue-500 rounded-2xl flex items-center justify-center mb-6 shadow-xl ring-4 ring-indigo-400/20">
                                <FiCompass className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">{t.law.cards[1].title}</h3>
                            <p className="text-gray-300 leading-relaxed text-base sm:text-lg">
                                {t.law.cards[1].text}
                            </p>
                        </motion.div>

                        <motion.div
                            whileHover={{ scale: 1.03, y: -5 }}
                            className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 sm:p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:shadow-2xl hover:shadow-white/10 hover:-translate-y-2"
                        >
                            <div className="w-16 h-16 bg-gradient-to-r from-teal-400 to-green-500 rounded-2xl flex items-center justify-center mb-6 shadow-xl ring-4 ring-teal-400/20">
                                <FiShield className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">{t.law.cards[2].title}</h3>
                            <p className="text-gray-300 leading-relaxed text-base sm:text-lg">
                                {t.law.cards[2].text}
                            </p>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                        className="text-center"
                    >
                        <p className="text-lg sm:text-2xl text-gray-200 leading-relaxed max-w-4xl mx-auto mb-12 font-light">
                            {t.law.quote}
                        </p>
                        <motion.button
                            whileHover={{ scale: 1.05, boxShadow: "0 25px 50px -12px rgba(59, 130, 246, 0.5)" }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 text-white px-6 py-4 sm:px-12 sm:py-6 rounded-full font-black text-base sm:text-xl leading-snug shadow-2xl hover:shadow-blue-400/50 transition-all duration-300 ring-4 ring-blue-400/20 hover:ring-blue-400/40"
                        >
                            {t.law.cta}
                        </motion.button>
                    </motion.div>
                </motion.div>
            </Section>
        </PageWrapper>
    );
};

export default InsightPage;