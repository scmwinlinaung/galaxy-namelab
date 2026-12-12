// src/pages/success/SuccessPage.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiStar, FiAward } from 'react-icons/fi';

import PageWrapper from '@components/layouts/PageWrapper';
import Header from '@components/layouts/Header';
import { useT } from '../../i18n/I18nProvider';

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (delay = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, delay, ease: "easeOut" as const },
    }),
};

const richestPeople = [
    {
        name: "Elon Musk",
        photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Elon_Musk_2019.jpg",
        profession: "Entrepreneur",
        netWorth: "$200B",
        explanation: "Numerology: Life path 11 → visionary, innovative; Astrology: Aries → bold, pioneering."
    },
    {
        name: "Oprah Winfrey",
        photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Oprah_Winfrey.jpg",
        profession: "Media Mogul",
        netWorth: "$2.5B",
        explanation: "Numerology: Life path 8 → leadership and success in business; Astrology: Aquarius → visionary, humanitarian."
    },
    {
        name: "Jeff Bezos",
        photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Jeff_Bezos_2016.jpg",
        profession: "Entrepreneur",
        netWorth: "$150B",
        explanation: "Numerology: Life path 7 → analytical and strategic; Astrology: Capricorn → disciplined, ambitious."
    },
    {
        name: "Bill Gates",
        photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Bill_gates_portrait.jpg",
        profession: "Entrepreneur",
        netWorth: "$120B",
        explanation: "Numerology: Life path 4 → practical, disciplined; Astrology: Scorpio → focused, determined."
    },
    {
        name: "Mark Zuckerberg",
        photo: "https://commons.wikimedia.org/wiki/Special:FilePath/MarkZuckerberg.jpg",
        profession: "Entrepreneur",
        netWorth: "$90B",
        explanation: "Numerology: Life path 7 → analytical, strategic; Astrology: Taurus → persistent, practical."
    },
    {
        name: "Warren Buffett",
        photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Warren_Buffett_KU_Visit.jpg",
        profession: "Investor",
        netWorth: "$100B",
        explanation: "Numerology: Life path 6 → nurturing, responsible; Astrology: Virgo → analytical, reliable."
    },
    {
        name: "Larry Page",
        photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Larry_Page.jpg",
        profession: "Entrepreneur",
        netWorth: "$120B",
        explanation: "Numerology: Life path 3 → creative, innovative; Astrology: Aries → bold, pioneering."
    },
    {
        name: "Larry Ellison",
        photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Larry_Ellison_picture.png",
        profession: "Entrepreneur",
        netWorth: "$130B",
        explanation: "Numerology: Life path 8 → leadership, business success; Astrology: Leo → charismatic, ambitious."
    },
    {
        name: "Steve Jobs",
        photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Steve_Jobs.jpg",
        profession: "Entrepreneur",
        netWorth: "$10B",
        explanation: "Numerology: Life path 11 → visionary, innovative; Astrology: Pisces → creative, intuitive."
    }
];


interface SuccessPageProps {
    isLoginModalOpen: boolean;
    setIsLoginModalOpen: (open: boolean) => void;
}

// Image component with error handling and fallback
// Replace ONLY this component in your file

// Image component with error handling and fallback
const ImageWithErrorHandling: React.FC<{ src: string; alt: string }> = ({ src, alt }) => {
    const [imageError, setImageError] = React.useState(false);
    const [imageLoaded, setImageLoaded] = React.useState(false);
    const [currentSrc, setCurrentSrc] = React.useState<string | null>(null);

    React.useEffect(() => {
        // Reset state when src changes
        setImageError(false);
        setImageLoaded(false);
        setCurrentSrc(null);

        if (!src) {
            setImageError(true);
            return;
        }

        // Preload using Image() to avoid rendering issues in some environments
        const img = new window.Image();
        // try to allow cross-origin if remote server supports it (won't hurt if not)
        img.crossOrigin = 'anonymous';
        img.onload = () => {
            setCurrentSrc(src);
            setImageLoaded(true);
        };
        img.onerror = () => {
            setImageError(true);
        };
        img.src = src;

        // cleanup
        return () => {
            img.onload = null;
            img.onerror = null;
        };
    }, [src]);

    // Fallback to a placeholder with initials when the external image fails
    const getFallbackImage = (name: string) => {
        const initials = name
            .split(' ')
            .map(n => n[0] ?? '')
            .slice(0, 2)
            .join('')
            .toUpperCase() || '?';

        const colors = [
            'bg-indigo-500', 'bg-purple-500', 'bg-blue-500', 'bg-green-500',
            'bg-yellow-500', 'bg-red-500', 'bg-pink-500', 'bg-teal-500'
        ];
        const colorIndex = (name.charCodeAt(0) || 0) % colors.length;

        return (
            <div
                className={`w-full h-96 rounded-lg shadow-xl flex items-center justify-center ${colors[colorIndex]} text-white text-4xl font-bold`}
                aria-hidden="true"
            >
                {initials}
            </div>
        );
    };

    // While preloading, keep a stable skeleton to avoid layout shift
    if (!imageLoaded && !imageError) {
        return (
            <div className="relative">
                <div className="w-full h-96 rounded-lg shadow-xl bg-gray-200 animate-pulse flex items-center justify-center">
                    <div className="text-gray-500">Loading...</div>
                </div>
            </div>
        );
    }

    if (imageError || !currentSrc) {
        return getFallbackImage(alt);
    }

    return (
        <div className="relative">
            <img
                src={currentSrc}
                alt={alt}
                loading="lazy"
                className="rounded-lg shadow-xl object-cover w-full h-96 transition-opacity duration-300 opacity-100"
                // Keep handlers for extra safety (shouldn't be needed because we preload)
                onError={() => setImageError(true)}
                onLoad={() => setImageLoaded(true)}
            />
        </div>
    );
};


// Layout of the 9 sections (unchanged from the original page)
const SECTION_DARK = [false, true, false, true, false, true, false, true, true];
const IMAGE_LEFT = [true, false, true, false, true, false, true, false, false];

const SuccessPage: React.FC<SuccessPageProps> = ({ isLoginModalOpen, setIsLoginModalOpen }) => {
    const t = useT().success;
    // Reusable component for the alternating content sections (matching HomePage)
    const ContentBlock = ({
        imageSrc,
        imageAlt,
        title,
        date,
        category,
        author,
        excerpt,
        buttonText,
        onButtonClick,
        imageLeft = true,
        theme = 'light',
    }: {
        imageSrc: string;
        imageAlt: string;
        title: string;
        date: string;
        category: string;
        author: string;
        excerpt: string;
        buttonText: string;
        onButtonClick: () => void;
        imageLeft?: boolean;
        theme?: 'light' | 'dark';
    }) => {
        const isDark = theme === 'dark';

        return (
            <motion.div
                className={`flex flex-col md:flex-row items-center gap-6 md:gap-12 w-full mx-auto ${!imageLeft ? 'md:flex-row-reverse' : ''}`}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
            >
                <div className="w-full md:w-1/2">
                    <img
                        src={imageSrc}
                        alt={imageAlt}
                        loading="lazy"
                        className="w-full h-auto max-h-[28rem] object-cover object-top rounded-2xl shadow-xl"
                    />
                    {/* <ImageWithErrorHandling src={imageSrc} alt={imageAlt} /> */}
                </div>
                <div className="w-full md:w-1/2">
                    <h2 className={`text-2xl sm:text-3xl md:text-4xl leading-tight font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-800'}`}>{title}</h2>
                    <div className={`w-20 h-0.5 mb-4 ${isDark ? 'bg-primary-400' : 'bg-indigo-500'}`}></div>
                    <p className={`text-[15px] md:text-base leading-relaxed md:mb-6 ${isDark ? 'text-primary-100' : 'text-gray-600'}`}>{excerpt}</p>
                </div>
            </motion.div>
        );
    };

    return (
        <PageWrapper>
            <Header isLoginModalOpen={isLoginModalOpen} setIsLoginModalOpen={setIsLoginModalOpen} />

            {/* Hero Section - Dark background */}
            <section className="bg-gradient-to-b from-primary-700 via-primary-800 to-primary-950 text-white pt-[88px] sm:pt-24 xl:pt-20 pb-12 md:pb-20 px-4 md:px-8">
                <div className="max-w-6xl mx-auto text-center mb-4 md:mb-12 xl:mt-20">
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={0.1}
                    >
                        <div className="flex items-center justify-center gap-3 md:gap-4 mb-6">
                            <FiTrendingUp className="shrink-0 text-3xl md:text-5xl text-yellow-400" />
                            <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-primary-100">
                                {t.title}
                            </h1>
                            <FiAward className="shrink-0 text-3xl md:text-5xl text-yellow-400" />
                        </div>
                        <p className="text-base md:text-lg text-primary-200 leading-relaxed max-w-3xl mx-auto">
                            {t.intro}
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Alternating person sections; text comes from translations (same order as richestPeople) */}
            {richestPeople.map((person, i) => {
                const dark = SECTION_DARK[i];
                const text = t.people[i];
                return (
                    <section
                        key={person.name}
                        className={dark
                            ? 'bg-gradient-to-b from-primary-700 via-primary-800 to-primary-950 text-white py-12 md:py-20 px-4 md:px-8'
                            : 'bg-gray-50 text-gray-800 py-12 md:py-20 px-4 md:px-8'}
                    >
                        <div className="max-w-6xl mx-auto space-y-24">
                            <ContentBlock
                                imageSrc={person.photo}
                                imageAlt={person.name}
                                title={text?.title || person.name}
                                date="NOV 09, 2025"
                                category="SUCCESS STORY"
                                author="GALAXY NAMELAB"
                                excerpt={text?.excerpt || ''}
                                buttonText=""
                                onButtonClick={() => { }}
                                imageLeft={IMAGE_LEFT[i]}
                                theme={dark ? 'dark' : 'light'}
                            />
                        </div>
                    </section>
                );
            })}

          </PageWrapper>
    );
};

export default SuccessPage;