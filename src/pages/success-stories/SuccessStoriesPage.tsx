// src/pages/success-stories/SuccessStoriesPage.tsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import PageWrapper from '@components/layouts/PageWrapper';
import Header from '@components/layouts/Header';
import { useSearchParams } from 'react-router-dom';
import { FiStar, FiTrendingUp, FiAlertCircle, FiAward, FiBriefcase, FiUser, FiHeart, FiBookOpen, FiVideo, FiCoffee, FiSmile, FiShoppingBag, FiUsers, FiShield } from 'react-icons/fi';
import type { IconType } from 'react-icons';
import { useT } from '../../i18n/I18nProvider';
import { portfolioImage } from '../../utils/portfolioImage';
import { emph, fmt } from '../../i18n/format';

type StoryTab = 'business' | 'personal';

interface SuccessStoriesPageProps {
    isLoginModalOpen: boolean;
    setIsLoginModalOpen: (open: boolean) => void;
}

interface SuccessStory {
    id: number;
    title: string;
    logo: string;
    otherName?: string;
}

const successStories: SuccessStory[] = [
    {
        id: 1,
        title: 'She Shines',
        logo: '1.Gems&Jewelry.jpg',
    },
    {
        id: 2,
        title: 'Sky Moon & Noble Billion (Star Moe Yan Group)',
        logo: '2.Lottery Agent.jpg',
        otherName: 'Moe Yan Shwe Lamin & Myat Su Kadae'
    },
    {
        id: 3,
        title: 'Her Precious',
        logo: '3.Gems&Jewellery2.jpg',
    },
    {
        id: 4,
        title: 'Trust Royal',
        logo: '4.Mini Mart3.png',
    },
    {
        id: 5,
        title: 'Sway with Me',
        logo: '5.Global Dance.png',
    },
    {
        id: 6,
        title: 'Iron Gate',
        logo: '6.Real Estate.png',
    },
    {
        id: 7,
        title: 'Fit4U',
        logo: '7.Fit4U-Gym.jpg',
    },
    {
        id: 8,
        title: 'Future Top',
        logo: '8.Pre School2.jpg',
    },
    {
        id: 9,
        title: 'Tech Nova',
        logo: '9.Computer Training.png',
    },
    {
        id: 10,
        title: 'Precision Partners',
        logo: '10.Audit Firm2.png',
    }
];

interface SuccessStoryCardProps {
    story: SuccessStory;
    index: number;
    isEven: boolean;
}

const SuccessStoryCard: React.FC<SuccessStoryCardProps> = ({ story, index, isEven }) => {
    const [hasError, setHasError] = useState(false);
    const t = useT().successStories;
    const text = t.stories[index];

    return (
        <motion.div 
            className="bg-primary-900/10 border border-primary-800/50 rounded-3xl p-5 sm:p-8 md:p-12 shadow-2xl backdrop-blur-sm relative overflow-hidden group hover:border-primary-600 transition-colors duration-500"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
        >
            {/* Accent line on left */}
            <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-primary-400 to-purple-500" />

            <div className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-6 md:gap-10 items-center`}>
                {/* Logo Section */}
                <div className="w-full lg:w-1/3 flex flex-col items-center justify-center">
                    <div className="aspect-square w-56 sm:w-64 bg-white rounded-2xl p-4 shadow-xl border border-primary-800 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
                        {!hasError ? (
                            <img 
                                src={portfolioImage(story.logo)}
                                loading="lazy"
                                alt={fmt(t.logoAlt, { name: story.title })} 
                                className="max-w-full max-h-full object-contain"
                                onError={() => setHasError(true)}
                            />
                        ) : (
                            <div className="w-full h-full bg-gradient-to-br from-indigo-950 to-purple-950 border border-primary-700/30 rounded-xl flex flex-col items-center justify-center p-4">
                                <FiStar className="text-primary-300 text-4xl mb-2 animate-pulse" />
                                <span className="text-2xl font-extrabold text-primary-200 text-center">
                                    {story.title.split(' ').map(w => w[0]).join('').slice(0, 3).toUpperCase()}
                                </span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Content Section */}
                <div className="w-full lg:w-2/3 space-y-6">
                    <div>
                        <div className="flex flex-wrap gap-2 items-center mb-2">
                            <span className="bg-primary-500/10 border border-primary-400/30 text-primary-300 text-xs font-semibold px-3 py-1 rounded-full font-body">
                                {text?.industry}
                            </span>
                            {story.otherName && (
                                <span className="bg-purple-500/10 border border-purple-400/30 text-purple-300 text-xs font-semibold px-3 py-1 rounded-full italic tracking-wide font-body">
                                    {fmt(t.nameProfile, { name: story.otherName })}
                                </span>
                            )}
                        </div>
                        <h3 className="text-xl md:text-2xl lg:text-3xl font-extrabold text-white group-hover:text-primary-300 transition-colors font-display">
                            {story.title}
                        </h3>
                    </div>

                    {/* Challenge Block */}
                    <div className="bg-red-950/10 border border-red-900/30 rounded-2xl p-5 space-y-2">
                        <h4 className="text-red-400 font-bold text-xs md:text-sm uppercase tracking-wider flex items-center gap-2 font-body">
                            <FiAlertCircle className="text-red-400 flex-shrink-0" />
                            <span>{t.challenge}</span>
                        </h4>
                        <p className="text-primary-100/90 text-sm md:text-base leading-relaxed font-body">
                            {text?.challenge}
                        </p>
                    </div>

                    {/* Blueprint & Result Block */}
                    <div className="bg-green-950/10 border border-green-900/30 rounded-2xl p-5 space-y-2">
                        <h4 className="text-green-400 font-bold text-xs md:text-sm uppercase tracking-wider flex items-center gap-2 font-body">
                            <FiTrendingUp className="text-green-400 flex-shrink-0" />
                            <span>{t.blueprint}</span>
                        </h4>
                        <p className="text-primary-100/90 text-sm md:text-base leading-relaxed font-body">
                            {text?.result}
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

// Personal name stories. Names and ages are not translated; the text for each
// story is in t.successStories.personal.stories (same order).
interface PersonalStory {
    name: string;
    age: number;
    icon: IconType;
    accent: string; // gradient for the icon tile
}

const personalStories: PersonalStory[] = [
    { name: 'Mrs. Clara V.', age: 63, icon: FiHeart, accent: 'from-rose-400 to-pink-600' },
    { name: 'Daniel K.', age: 42, icon: FiBriefcase, accent: 'from-sky-400 to-indigo-600' },
    { name: 'Leo T.', age: 7, icon: FiBookOpen, accent: 'from-amber-300 to-orange-500' },
    { name: 'Marcus R. ("KaelVortex")', age: 24, icon: FiVideo, accent: 'from-fuchsia-400 to-purple-600' },
    { name: 'Nadia S.', age: 35, icon: FiCoffee, accent: 'from-emerald-400 to-teal-600' },
    { name: 'Noah M.', age: 3, icon: FiSmile, accent: 'from-cyan-300 to-blue-500' },
    { name: 'Dr. Ethan L.', age: 31, icon: FiAward, accent: 'from-violet-400 to-indigo-600' },
    { name: 'Jason P.', age: 34, icon: FiShoppingBag, accent: 'from-orange-400 to-red-600' },
    { name: 'Sophia M.', age: 30, icon: FiUsers, accent: 'from-pink-400 to-rose-600' },
    { name: 'Victor H.', age: 38, icon: FiShield, accent: 'from-lime-400 to-green-600' },
];

const PersonalStoryCard: React.FC<{ story: PersonalStory; index: number }> = ({ story, index }) => {
    const t = useT().successStories;
    const text = t.personal.stories[index];
    const Icon = story.icon;

    return (
        <motion.article
            className="bg-primary-900/10 border border-primary-800/50 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl backdrop-blur-sm relative overflow-hidden group hover:border-primary-600 transition-colors duration-500"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
        >
            <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-primary-400 to-purple-500" />

            {/* Header: icon, number, title, client */}
            <div className="flex flex-col sm:flex-row sm:items-start gap-5 mb-6">
                <div className={`shrink-0 w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br ${story.accent} flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-500`}>
                    <Icon className="text-white text-2xl md:text-3xl" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                    <p className="text-primary-400 font-bold text-xs md:text-sm tracking-widest font-body mb-1">
                        {String(index + 1).padStart(2, '0')}
                    </p>
                    <h3 className="text-xl md:text-2xl lg:text-[1.7rem] font-extrabold text-white leading-snug group-hover:text-primary-300 transition-colors font-display mb-3">
                        {text?.title}
                    </h3>
                    <div className="flex flex-wrap gap-2 items-center">
                        <span className="inline-flex items-center gap-1.5 bg-primary-500/10 border border-primary-400/30 text-primary-200 text-xs md:text-sm font-semibold px-3 py-1 rounded-full font-body">
                            <FiUser className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            {story.name}
                            <span className="text-primary-400/80">·</span>
                            <span className="whitespace-nowrap">{fmt(t.personal.age, { age: story.age })}</span>
                        </span>
                        <span className="bg-purple-500/10 border border-purple-400/30 text-purple-200 text-xs md:text-sm font-medium px-3 py-1 rounded-full font-body">
                            {text?.role}
                        </span>
                    </div>
                </div>
            </div>

            {/* Challenge and transformation side by side on wide screens */}
            <div className="grid md:grid-cols-2 gap-4 md:gap-5">
                <div className="bg-red-950/10 border border-red-900/30 rounded-2xl p-5 space-y-2">
                    <h4 className="text-red-400 font-bold text-xs md:text-sm uppercase tracking-wider flex items-center gap-2 font-body">
                        <FiAlertCircle className="flex-shrink-0" aria-hidden="true" />
                        <span>{t.challenge}</span>
                    </h4>
                    <p className="text-primary-100/90 text-sm md:text-base leading-relaxed font-body">{text?.challenge}</p>
                </div>
                <div className="bg-green-950/10 border border-green-900/30 rounded-2xl p-5 space-y-2">
                    <h4 className="text-green-400 font-bold text-xs md:text-sm uppercase tracking-wider flex items-center gap-2 font-body">
                        <FiTrendingUp className="flex-shrink-0" aria-hidden="true" />
                        <span>{t.personal.transformation}</span>
                    </h4>
                    <p className="text-primary-100/90 text-sm md:text-base leading-relaxed font-body">{text?.result}</p>
                </div>
            </div>
        </motion.article>
    );
};

const SuccessStoriesPage: React.FC<SuccessStoriesPageProps> = ({ isLoginModalOpen, setIsLoginModalOpen }) => {
    const t = useT().successStories;
    // The active tab lives in the URL (?tab=personal) so each tab can be linked to directly.
    const [searchParams, setSearchParams] = useSearchParams();
    const tab: StoryTab = searchParams.get('tab') === 'personal' ? 'personal' : 'business';
    const selectTab = (next: StoryTab) => {
        const params = new URLSearchParams(searchParams);
        if (next === 'personal') params.set('tab', 'personal');
        else params.delete('tab');
        setSearchParams(params, { replace: true });
    };
    const onTabKey = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault();
            const next: StoryTab = tab === 'business' ? 'personal' : 'business';
            selectTab(next);
            document.getElementById(`tab-${next}`)?.focus();
        }
    };
    const tabs: { id: StoryTab; label: string; short: string; icon: IconType }[] = [
        { id: 'business', label: t.tabs.business, short: t.tabs.businessShort, icon: FiBriefcase },
        { id: 'personal', label: t.tabs.personal, short: t.tabs.personalShort, icon: FiUser },
    ];
    return (
        <PageWrapper>
            <Header isLoginModalOpen={isLoginModalOpen} setIsLoginModalOpen={setIsLoginModalOpen} />
            <main className="min-h-screen w-full bg-primary-950 text-primary-50 pt-[88px] sm:pt-24 xl:pt-32 pb-32 relative overflow-hidden">
                {/* Space Dust / Stars effect */}
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-950/40 via-primary-950 to-primary-950 pointer-events-none" />

                <div className="relative z-10 container mx-auto px-6 max-w-6xl">
                    {/* Header Section */}
                    <motion.div
                        className="text-center mb-10 md:mb-12"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center justify-center p-3 bg-primary-500/10 border border-primary-500/20 rounded-2xl mb-4 text-primary-300">
                            <FiAward className="text-3xl" />
                        </div>
                        <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-primary-50 drop-shadow-lg font-display">
                            {emph(t.title, 'text-primary-300')}
                        </h1>
                    </motion.div>

                    {/* Category tabs */}
                    <div className="flex justify-center mb-12 md:mb-16">
                        <div
                            role="tablist"
                            aria-label={t.tabs.label}
                            className="grid grid-cols-2 w-full max-w-3xl p-1.5 bg-primary-900/40 border border-primary-700/50 rounded-2xl backdrop-blur-sm shadow-xl"
                        >
                            {tabs.map(({ id, label, short, icon: Icon }) => {
                                const active = tab === id;
                                return (
                                    <button
                                        key={id}
                                        id={`tab-${id}`}
                                        type="button"
                                        role="tab"
                                        aria-selected={active}
                                        aria-controls={`panel-${id}`}
                                        tabIndex={active ? 0 : -1}
                                        onClick={() => selectTab(id)}
                                        onKeyDown={onTabKey}
                                        className={`relative flex items-center justify-center gap-2 rounded-xl px-3 sm:px-5 py-3 text-sm md:text-base font-bold font-body transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-300 ${active ? 'text-primary-950' : 'text-primary-200 hover:text-white'}`}
                                    >
                                        {active && (
                                            <motion.span
                                                layoutId="story-tab-pill"
                                                className="absolute inset-0 rounded-xl bg-primary-400 shadow-lg shadow-primary-500/20"
                                                transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                                            />
                                        )}
                                        <Icon className="relative w-4 h-4 shrink-0 hidden sm:block" aria-hidden="true" />
                                        <span className="relative sm:hidden">{short}</span>
                                        <span className="relative hidden sm:inline text-center leading-snug">{label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {tab === 'business' ? (
                        <section id="panel-business" role="tabpanel" aria-labelledby="tab-business">
                            <div className="text-center mb-16 md:mb-20">
                                <h2 className="text-lg md:text-xl lg:text-2xl font-semibold text-primary-200 mb-6 font-display">
                                    {t.subtitle}
                                </h2>
                                <div className="w-24 h-1 bg-primary-400 mx-auto mb-8"></div>
                                <p className="text-base md:text-lg text-primary-100 max-w-3xl mx-auto leading-relaxed font-body">
                                    {emph(t.intro, 'font-semibold text-primary-300')}
                                </p>
                            </div>
                            <div className="space-y-16">
                                {successStories.map((story, index) => (
                                    <SuccessStoryCard
                                        key={story.id}
                                        story={story}
                                        index={index}
                                        isEven={index % 2 === 0}
                                    />
                                ))}
                            </div>
                        </section>
                    ) : (
                        <section id="panel-personal" role="tabpanel" aria-labelledby="tab-personal">
                            <div className="text-center mb-12 md:mb-16">
                                <h2 className="text-lg md:text-xl lg:text-2xl font-semibold text-primary-200 mb-6 font-display max-w-3xl mx-auto">
                                    {t.personal.heading}
                                </h2>
                                <div className="w-24 h-1 bg-primary-400 mx-auto mb-8"></div>
                                <p className="text-base md:text-lg text-primary-100 max-w-3xl mx-auto leading-relaxed font-body">
                                    {t.personal.intro}
                                </p>
                            </div>
                            <div className="space-y-8 md:space-y-10">
                                {personalStories.map((story, index) => (
                                    <PersonalStoryCard key={story.name} story={story} index={index} />
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Bottom Section */}
                    <motion.div 
                        className="text-center mt-24 bg-gradient-to-br from-indigo-950/60 to-purple-950/60 border border-primary-800/80 rounded-3xl p-8 md:p-12 max-w-4xl mx-auto shadow-2xl relative overflow-hidden"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 pointer-events-none"></div>
                        <div className="relative z-10">
                            <FiStar className="text-4xl text-primary-300 mx-auto mb-4 animate-pulse" />
                            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 font-display">{t.ctaTitle}</h2>
                            <p className="text-sm md:text-base text-primary-200 mb-8 max-w-2xl mx-auto font-body leading-relaxed">
                                {tab === 'personal' ? t.personal.ctaBody : t.ctaBody}
                            </p>
                            <a 
                                href="/pricing"
                                className="inline-flex items-center justify-center bg-primary-400 text-primary-950 font-bold text-sm md:text-base py-3 px-10 rounded-full hover:bg-primary-300 transition-all shadow-lg hover:shadow-primary-500/20 transform hover:-translate-y-0.5 duration-300 font-body"
                            >
                                {t.ctaButton}
                            </a>
                        </div>
                    </motion.div>
                </div>
            </main>
        </PageWrapper>
    );
};

export default SuccessStoriesPage;