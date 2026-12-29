// src/pages/faq/FAQPage.tsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown, FiChevronUp, FiStar, FiShield, FiTrendingUp, FiUsers, FiPackage, FiClock, FiCheckCircle, FiInfo } from 'react-icons/fi';

import PageWrapper from '../../components/layouts/PageWrapper';
import Header from '../../components/layouts/Header';
import { useT } from '../../i18n/I18nProvider';

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (delay = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay, ease: "easeOut" as const },
    }),
};

interface FAQPageProps {
    isLoginModalOpen: boolean;
    setIsLoginModalOpen: (open: boolean) => void;
}

interface FAQItem {
    question: string;
    answer: string;
    icon?: React.ReactNode;
}

interface FAQCategory {
    title: string;
    icon: React.ReactNode;
    items: FAQItem[];
}

// Inline formatting for a translated answer line: **phrase** gets the gradient
// highlight, numbers with % get the amber highlight. No HTML injection.
const renderInline = (text: string): React.ReactNode =>
    text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 === 1 ? (
            <span key={i} className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-amber-400 font-semibold">{part}</span>
        ) : (
            <React.Fragment key={i}>
                {part.split(/(\d+(?:[.,]\d+)?\s?%)/g).map((seg, j) =>
                    j % 2 === 1 ? <span key={j} className="text-amber-400 font-bold">{seg}</span> : seg
                )}
            </React.Fragment>
        )
    );

// Answer formatting (see locales/en/faq.ts): "• " bullet, "> " note box, otherwise paragraph.
const AnswerContent: React.FC<{ content: string }> = ({ content }) => (
    <div className="space-y-2">
        {content.split('\n').map((line, index) => {
            if (line.trim() === '') return null;
            if (line.startsWith('• ')) {
                return (
                    <div key={index} className="flex items-start gap-3 mb-3 group">
                        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-r from-purple-500 to-amber-500 flex items-center justify-center mt-0.5 group-hover:scale-110 transition-transform">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                        <span className="text-primary-100 leading-relaxed flex-1">{renderInline(line.slice(2))}</span>
                    </div>
                );
            }
            if (line.startsWith('> ')) {
                return (
                    <div key={index} className="mt-4 p-4 bg-amber-900/20 border border-amber-700/30 rounded-xl">
                        <div className="flex items-start gap-2">
                            <FiInfo className="text-amber-400 mt-1 flex-shrink-0" />
                            <span className="text-amber-100 text-sm leading-relaxed">{renderInline(line.slice(2))}</span>
                        </div>
                    </div>
                );
            }
            return (
                <p key={index} className="text-primary-100 leading-relaxed mb-4 last:mb-0">{renderInline(line)}</p>
            );
        })}
    </div>
);

// Icons by position (category, then item) — text comes from translations.
const CATEGORY_ICONS = [
    <FiStar className="text-purple-400" />,
    <FiUsers className="text-purple-400" />,
    <FiTrendingUp className="text-purple-400" />,
    <FiPackage className="text-purple-400" />,
    <FiShield className="text-purple-400" />,
    <FiTrendingUp className="text-purple-400" />,
    <FiCheckCircle className="text-purple-400" />,
];
const ITEM_ICONS = [
    [<FiStar className="text-amber-400" />, <FiClock className="text-blue-400" />, <FiTrendingUp className="text-green-400" />],
    [<FiCheckCircle className="text-amber-400" />, <FiClock className="text-blue-400" />],
    [<FiTrendingUp className="text-green-400" />, <FiShield className="text-amber-400" />, <FiStar className="text-red-400" />],
    [<FiPackage className="text-blue-400" />, <FiUsers className="text-green-400" />, <FiClock className="text-amber-400" />],
    [<FiShield className="text-amber-400" />],
    [<FiStar className="text-purple-400" />],
    [<FiCheckCircle className="text-green-400" />],
];

const FAQPage: React.FC<FAQPageProps> = ({ isLoginModalOpen, setIsLoginModalOpen }) => {
    const [openItems, setOpenItems] = useState<{ [key: string]: boolean }>({});
    const t = useT().faq;

    const toggleItem = (categoryTitle: string, itemIndex: number) => {
        const key = `${categoryTitle}-${itemIndex}`;
        setOpenItems(prev => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    const faqCategories: FAQCategory[] = t.categories.map((cat, ci) => ({
        title: cat.title,
        icon: CATEGORY_ICONS[ci] || <FiStar className="text-purple-400" />,
        items: cat.items.map((item, ii) => ({ question: item.q, answer: item.a, icon: ITEM_ICONS[ci]?.[ii] })),
    }));

    return (
        <PageWrapper>
            <Header isLoginModalOpen={isLoginModalOpen} setIsLoginModalOpen={setIsLoginModalOpen} />

            {/* Hero Section */}
            <section className="relative w-full min-h-screen flex flex-col items-center justify-start text-center bg-primary-950 text-primary-50 overflow-hidden px-4 pt-[88px] sm:pt-24 xl:pt-32 pb-16 md:pb-24">
                {/* Background Blobs */}
                <motion.div
                    className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-600 rounded-full mix-blend-multiply blur-3xl opacity-20"
                    animate={{ y: [0, -20, 0], x: [0, 20, 0] }}
                    transition={{ repeat: Infinity, duration: 12, ease: 'easeInOut' }}
                />
                <motion.div
                    className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-amber-600 rounded-full mix-blend-multiply blur-3xl opacity-15"
                    animate={{ y: [0, 20, 0], x: [0, -20, 0] }}
                    transition={{ repeat: Infinity, duration: 15, ease: 'easeInOut' }}
                />

                {/* Page Title */}
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    custom={0.1}
                    className="w-full max-w-5xl mb-12 xl:mt-10 bg-primary-900/50 backdrop-blur-md rounded-3xl p-8 border border-primary-800 shadow-2xl"
                >
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold mb-4 text-transparent bg-clip-text leading-tight pb-1 bg-gradient-to-r from-purple-400 via-amber-400 to-purple-400 font-display">
                        {t.title}
                    </h1>
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-6 text-white font-display">
                        {t.subtitle}
                    </h2>
                    <p className="text-base md:text-lg lg:text-xl text-white leading-relaxed max-w-4xl mx-auto font-body">
                        {t.intro}
                    </p>
                </motion.div>

                {/* FAQ Content */}
                <div className="w-full max-w-6xl mx-auto space-y-8">
                    {faqCategories.map((category, categoryIndex) => (
                        <motion.div
                            key={categoryIndex}
                            variants={fadeUp}
                            initial="hidden"
                            animate="visible"
                            custom={0.2 + categoryIndex * 0.1}
                            className="bg-primary-900/30 backdrop-blur-md rounded-3xl p-4 sm:p-8 border border-primary-700/50 shadow-xl"
                        >
                            {/* Category Header */}
                            <div className="flex items-center gap-3 mb-4 sm:mb-6">
                                <div className="p-3 bg-purple-900/50 rounded-2xl border border-purple-700/50">
                                    {category.icon}
                                </div>
                                <h3 className="text-2xl sm:text-3xl font-bold text-left text-transparent bg-clip-text leading-tight pb-1 bg-gradient-to-r from-purple-400 to-amber-400">
                                    {category.title}
                                </h3>
                            </div>

                            {/* FAQ Items */}
                            <div className="space-y-4">
                                {category.items.map((item, itemIndex) => {
                                    const itemKey = `${categoryIndex}-${itemIndex}`;
                                    const isOpen = openItems[itemKey] || false;

                                    return (
                                        <motion.div
                                            key={itemIndex}
                                            className="bg-primary-800/30 rounded-2xl border border-primary-700/50 overflow-hidden"
                                            initial={false}
                                            animate={{
                                                borderColor: isOpen ? 'rgb(251 191 36 / 0.5)' : 'rgb(147 51 234 / 0.3)'
                                            }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <button
                                                onClick={() => toggleItem(String(categoryIndex), itemIndex)}
                                                className="w-full p-4 sm:p-6 flex items-start gap-3 sm:gap-4 text-left hover:bg-primary-800/50 transition-colors duration-300"
                                            >
                                                <div className="flex-shrink-0 mt-1">
                                                    {item.icon || <FiStar className="text-purple-400" />}
                                                </div>
                                                <div className="flex-grow">
                                                    <h4 className="text-base sm:text-xl font-semibold text-white sm:mb-2 leading-snug">
                                                        {item.question}
                                                    </h4>
                                                </div>
                                                <div className="flex-shrink-0 mt-1">
                                                    {isOpen ? (
                                                        <FiChevronUp className="text-amber-400 text-xl" />
                                                    ) : (
                                                        <FiChevronDown className="text-purple-400 text-xl" />
                                                    )}
                                                </div>
                                            </button>

                                            <AnimatePresence>
                                                {isOpen && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: "auto", opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                                        className="overflow-hidden"
                                                    >
                                                        <div className="px-4 pb-5 sm:px-6 sm:pb-6 sm:pl-[4.5rem] text-left">
                                                            <AnswerContent content={item.answer} />
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA Section */}
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    custom={1.0}
                    className="w-full max-w-4xl mx-auto mt-16"
                >
                    <div className="bg-gradient-to-r from-purple-900/50 to-amber-900/50 backdrop-blur-md rounded-3xl p-8 border border-purple-700/50 shadow-xl text-center">
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                            {t.ctaTitle}
                        </h3>
                        <p className="text-xl text-primary-200 mb-6">
                            {t.ctaBody}
                        </p>
                        <p className="text-base sm:text-xl text-primary-200 mb-6 text-white font-bold break-all">
                            consult@galaxynamelab.com
                        </p>
                    </div>
                </motion.div>
            </section>
        </PageWrapper>
    );
};

export default FAQPage;