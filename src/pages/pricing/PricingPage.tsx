// src/pages/pricing/PricingPage.tsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiStar, FiPackage, FiGift, FiShield, FiAlertTriangle } from 'react-icons/fi';
import { MdWorkspacePremium } from 'react-icons/md';

import PageWrapper from '@components/layouts/PageWrapper';
import Header from '@components/layouts/Header';
import Button from '@components/ui/Button';
import CheckoutModal from '@components/payment/CheckoutModal';
import { PricingService } from '@api/services/pricingService';
import { Package } from '@api/types/pricing';
import { useI18n } from '../../i18n/I18nProvider';
import { fmt, rich } from '../../i18n/format';
import { localizePackage } from '../../i18n/localizePackage';
import { trackCheckoutStart, trackPricingView } from '../../utils/analytics';

// Client requirement: a clearly visible note, right under the pricing cards,
// that every name (Nicknames and Business Names) is delivered in English only.
const EnglishOnlyNote: React.FC<{ label: string; headline: string; body: string }> = ({ label, headline, body }) => (
    <div
        role="note"
        className="max-w-6xl mx-auto mt-2 flex items-start gap-4 text-left bg-amber-500/10 border-2 border-amber-400/70 rounded-2xl p-5 md:p-6 shadow-lg shadow-amber-900/20"
    >
        <FiAlertTriangle className="text-amber-400 flex-shrink-0 mt-0.5" size={26} aria-hidden="true" />
        <div>
            <p className="text-amber-300 font-bold text-lg md:text-xl">
                {label} – {headline}
            </p>
            <p className="text-white/90 text-sm md:text-base leading-relaxed mt-2">{body}</p>
        </div>
    </div>
);

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (delay = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay, ease: "easeOut" as const },
    }),
};

interface PricingPageProps {
    isLoginModalOpen: boolean;
    setIsLoginModalOpen: (open: boolean) => void;
}

const PricingPage: React.FC<PricingPageProps> = ({ isLoginModalOpen, setIsLoginModalOpen }) => {
    const [packages, setPackages] = useState<Package[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
    const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
    const { lang, t } = useI18n();
    const tp = t.pricing;

    useEffect(() => {
        trackPricingView();
    }, []);


    useEffect(() => {
        const fetchPackages = async () => {
            try {
                setLoading(true);
                const response = await PricingService.getPackages();
                if (response.success && response.data) {
                    setPackages(response.data);
                } else {
                    setError(response.error || tp.loadFailed);
                }
            } catch (err) {
                setError(tp.unexpectedError);
            } finally {
                setLoading(false);
            }
        };

        fetchPackages();
    }, []);

    const handleGetStarted = (pkg: Package) => {
        setSelectedPackage(pkg);
        setIsCheckoutModalOpen(true);
        trackCheckoutStart({
            id: pkg._id,
            name: pkg.plan?.name,
            category: pkg.path?.name,
            value: pkg.price?.amount || 0,
            currency: pkg.price?.currency || 'USD',
        });
    };

    const handleCloseCheckoutModal = () => {
        setIsCheckoutModalOpen(false);
        setSelectedPackage(null);
    };

    // Placeholder outcomes stored in the database mean "no outcome".
    const hasOutcome = (outcome?: string) =>
        !!outcome && !/^There is no Expected Outcome/i.test(outcome.trim());

    // "1 submission", "Unlimited submissions · 90 days", ...
    const submissionSummary = (policy: Package['submissionPolicy']) => {
        const parts: string[] = [];
        const total = policy.totalSubmissions;
        if (total === 'UNLIMITED') parts.push(tp.unlimitedSubmissions);
        else if (total !== undefined && Number(total) > 0) {
            parts.push(fmt(Number(total) > 1 ? tp.submissionMany : tp.submissionOne, { count: total }));
        }
        if ((policy.submissionWindowDays ?? 0) > 0) parts.push(fmt(tp.days, { count: policy.submissionWindowDays ?? 0 }));
        return parts.join(' · ');
    };

    // Sort packages by displayOrder
    const sortedPackages = [...packages].sort((a, b) => a.displayOrder - b.displayOrder);

    // Group by categoryCode (stable across languages); the heading shows the
    // translated categoryName. `original` is kept for checkout/analytics.
    const packagesByCategory = sortedPackages.reduce((acc, original) => {
        const code = original.categoryCode || 'OTHER';
        if (!acc[code]) {
            acc[code] = { name: '', items: [] };
        }
        const pkg = localizePackage(original, lang);
        acc[code].name = acc[code].name || pkg.categoryName || code;
        acc[code].items.push({ pkg, original });
        return acc;
    }, {} as Record<string, { name: string; items: { pkg: Package; original: Package }[] }>);

    // Category display order: Personal above, Business below
    const categoryDisplayOrder = ['PERSONAL', 'BUSINESS'];
    const sortedCategoryEntries = Object.entries(packagesByCategory).sort(([a], [b]) => {
        const indexA = categoryDisplayOrder.indexOf(a);
        const indexB = categoryDisplayOrder.indexOf(b);
        if (indexA === -1 && indexB === -1) return 0;
        if (indexA === -1) return 1;
        if (indexB === -1) return -1;
        return indexA - indexB;
    });

    return (
        <PageWrapper>
            <Header isLoginModalOpen={isLoginModalOpen} setIsLoginModalOpen={setIsLoginModalOpen} />

            {/* Hero Section - Beautiful Dark Cosmic Design */}
            <section className="relative w-full min-h-screen flex flex-col items-center justify-start text-center bg-primary-950 text-primary-50 overflow-hidden px-4 pt-[88px] sm:pt-24 xl:pt-32 pb-16 md:pb-24">
                {/* Background Blobs - Updated for dark theme */}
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
                    className="w-full max-w-5xl mb-12 xl:mt-10 bg-primary-900/50 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-primary-800 shadow-2xl"
                >
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold mb-4 text-transparent bg-clip-text leading-tight pb-1 bg-gradient-to-r from-purple-400 via-amber-400 to-purple-400 font-display">
                        {tp.title}
                    </h1>
                    <p className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-6 text-white font-display">
                        {tp.subtitle}
                    </p>
                    <p className="text-base md:text-lg lg:text-xl text-white leading-relaxed max-w-4xl mx-auto font-body">
                        {tp.intro}
                    </p>
                </motion.div>

                {/* Main Content - Still in hero section for cosmic styling */}
                <div className="w-full max-w-7xl mx-auto">
                    {/* Loading State */}
                    {loading && (
                        <div className="text-center py-12">
                            <div className="text-2xl text-primary-300 font-medium animate-pulse">{tp.loading}</div>
                        </div>
                    )}

                    {/* Error State */}
                    {error && (
                        <div className="text-center py-12">
                            <div className="text-2xl text-red-400 font-medium bg-red-900/20 backdrop-blur-sm rounded-2xl p-6 border border-red-800 max-w-2xl mx-auto">{fmt(tp.error, { message: error || '' })}</div>
                        </div>
                    )}

                    {/* Content State */}
                    {!loading && !error && packages.length > 0 && (
                        <>
                            {/* How It Works: first, so visitors know the process before choosing */}
                            <section aria-labelledby="how-it-works" className="max-w-6xl mx-auto mb-12 text-left">
                                <h2 id="how-it-works" className="text-2xl md:text-3xl font-bold text-center text-primary-50 mb-6">
                                    {tp.howItWorks.title}
                                </h2>
                                <ol className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6">
                                    {tp.howItWorks.steps.map((step, i) => (
                                        <li key={i} className="flex gap-4 bg-purple-900/30 rounded-2xl p-4 md:p-6 border border-purple-700/50">
                                            <span className="shrink-0 w-9 h-9 rounded-full bg-amber-500/15 border border-amber-500/50 text-amber-400 font-bold flex items-center justify-center" aria-hidden="true">
                                                {i + 1}
                                            </span>
                                            <div>
                                                <h3 className="text-lg font-bold text-primary-50 mb-1">{step.title}</h3>
                                                <p className="text-primary-100 text-sm leading-relaxed">{step.text}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ol>
                            </section>

                            {/* Jump between plan groups (the page is long on phones) */}
                            {sortedCategoryEntries.length > 1 && (
                                <nav aria-label={tp.title} className="sticky top-2 z-20 flex justify-center gap-2 mb-10">
                                    {sortedCategoryEntries.map(([category, { name }]) => (
                                        <a
                                            key={category}
                                            href={`#plans-${category.toLowerCase()}`}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                document.getElementById(`plans-${category.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' });
                                            }}
                                            className="[word-break:normal]! [:lang(ko)_&]:[word-break:keep-all]! text-center px-4 py-2.5 rounded-full text-sm font-semibold bg-primary-900/90 backdrop-blur border border-primary-600/60 text-primary-100 hover:text-white hover:border-amber-400/70 transition-colors"
                                        >
                                            {name}
                                        </a>
                                    ))}
                                </nav>
                            )}

                            {/* Dynamic Category Rendering */}
                            {sortedCategoryEntries.map(([category, { name: categoryName, items: categoryPackages }], categoryIndex) => (
                                <motion.div
                                    key={category}
                                    variants={fadeUp}
                                    initial="hidden"
                                    animate="visible"
                                    custom={0.2 + categoryIndex * 0.3}
                                    id={`plans-${category.toLowerCase()}`}
                                    className="mb-14 md:mb-20 last:mb-0 scroll-mt-20"
                                >
                                    <div className="text-center mb-8 md:mb-12">
                                        <h2 className="text-2xl md:text-4xl font-bold text-transparent bg-clip-text leading-tight pb-1 bg-gradient-to-r from-purple-400 to-amber-400 mb-6 md:mb-10">
                                            {categoryName}
                                        </h2>
                                        <p className="text-lg md:text-xl text-white max-w-4xl mx-auto leading-relaxed font-light">
                                            {category === 'BUSINESS'
                                                ? tp.categoryIntro.BUSINESS
                                                : category === 'PERSONAL'
                                                    ? tp.categoryIntro.PERSONAL
                                                    : tp.categoryIntro.OTHER
                                            }
                                        </p>
                                    </div>

                                    {/* Phones show one card at a time: compare the plans here first */}
                                    <table className="md:hidden w-full mb-8 text-left border-collapse bg-primary-900/50 border border-primary-700/60 rounded-2xl overflow-hidden">
                                        <thead>
                                            <tr className="text-xs text-primary-200 align-bottom">
                                                <th scope="col" className="p-3 max-[359px]:px-2 font-semibold">{tp.packageFallback}</th>
                                                <th scope="col" className="py-3 px-1 font-semibold">{tp.fromGalaxy}</th>
                                                <th scope="col" className="py-3 px-1 font-semibold">{tp.fromYou}</th>
                                                <th scope="col" className="p-3 max-[359px]:px-2 font-semibold text-right">{t.common.nav.pricing}</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {categoryPackages.map(({ pkg, original }) => {
                                                const max = pkg.submissionPolicy?.maxNamesPerSubmission;
                                                return (
                                                    <tr key={original._id} className={`border-t border-primary-700/50 text-sm max-[359px]:text-xs text-white ${pkg.plan?.isPopular ? 'bg-amber-400/10' : ''}`}>
                                                        <th scope="row" className="p-3 max-[359px]:px-2 font-semibold">
                                                            <a href={`#plan-${original._id}`} className="text-amber-300 underline underline-offset-4 decoration-amber-300/50">{pkg.plan?.name || tp.packageFallback}</a>
                                                        </th>
                                                        <td className="py-3 px-1">{fmt(tp.namesCount, { count: pkg.deliverables?.generatedNames ?? 0 })}</td>
                                                        <td className="py-3 px-1">{typeof max === 'number' && max > 0 ? fmt(tp.namesCount, { count: max }) : tp.unlimitedNames}</td>
                                                        <td className="p-3 max-[359px]:px-2 text-right text-base max-[359px]:text-sm font-bold">${pkg.price?.amount || 0}</td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>

                                    {/* Package Grid */}
                                    {/* Top padding leaves room for the "Most Popular" badge, which sits
                                        above its card (and the card is enlarged on desktop). */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto pt-4 lg:pt-12">
                                        {categoryPackages.map(({ pkg, original }, pkgIndex) => (
                                            <motion.div
                                                // @ts-ignore
                                                key={pkg._id || pkg.id}
                                                id={`plan-${original._id}`}
                                                variants={fadeUp}
                                                initial="hidden"
                                                animate="visible"
                                                custom={0.3 + categoryIndex * 0.3 + pkgIndex * 0.1}
                                                className={`relative ${pkg.plan?.isPopular ? 'lg:scale-105' : ''
                                                    } transition-all duration-300 hover:-translate-y-1 flex flex-col mb-2 md:mb-10 scroll-mt-24`}
                                            >
                                                {pkg.plan?.isPopular && (
                                                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                                                        <span className="bg-gradient-to-r from-amber-400 to-orange-400 text-slate-900 px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                                                            {tp.mostPopular}
                                                        </span>
                                                    </div>
                                                )}

                                                <div className={`h-full relative overflow-hidden group ${pkg.plan?.isPopular
                                                    ? 'bg-gradient-to-br from-amber-900/30 via-purple-900/30 to-primary-900/50 hover:from-amber-900/20 hover:via-purple-900/20 hover:to-primary-900/30'
                                                    : 'bg-gradient-to-br from-purple-900/30 via-amber-900/30 to-primary-900/50 hover:from-purple-900/20 hover:via-amber-900/20 hover:to-primary-900/30'
                                                    } rounded-3xl p-5 sm:p-8 border-2 ${pkg.plan?.isPopular ? 'border-amber-600/50' : 'border-primary-700/50'} shadow-xl hover:shadow-2xl backdrop-blur-sm lg:hover:scale-105 transition-all duration-500 flex flex-col`}>

                                                    {/* Enhanced background effects */}
                                                    <div className="absolute inset-0 bg-gradient-to-t from-purple-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                                    {pkg.plan?.isPopular && (
                                                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-600/20 to-transparent rounded-full blur-2xl"></div>
                                                    )}

                                                    {/* Header with improved styling */}
                                                    <div className="relative text-center mb-4 md:mb-6">
                                                        {pkg.plan?.isPopular && (
                                                            <div className="hidden md:flex justify-center mb-4">
                                                                <MdWorkspacePremium className="text-amber-500 text-3xl drop-shadow-lg" aria-hidden="true" />
                                                            </div>
                                                        )}
                                                        <h3 className="font-bold text-primary-50 mb-1 md:mb-3 text-2xl">{pkg.plan?.name || tp.packageFallback}</h3>
                                                        {(pkg.path?.description || pkg.path?.name) && (
                                                            <div className="hidden md:block text-amber-400 font-medium text-sm mb-2">
                                                                {pkg.path.description || pkg.path.name}
                                                            </div>
                                                        )}
                                                        {(pkg.price?.discountPercentage ?? 0) > 0 && (pkg.price?.originalAmount ?? 0) > 0 && (
                                                            <div className="flex items-center justify-center gap-2 mb-1">
                                                                <span className="text-base text-primary-300 line-through opacity-70">
                                                                    ${pkg.price.originalAmount}
                                                                </span>
                                                                <span className="bg-red-500/90 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                                                    {fmt(tp.off, { percent: pkg.price.discountPercentage ?? 0 })}
                                                                </span>
                                                            </div>
                                                        )}
                                                        <div className="text-3xl font-bold text-white mb-1">
                                                            ${pkg.price?.amount || 0}
                                                        </div>
                                                        <div className="text-sm text-primary-200">
                                                            {pkg.price?.currency || 'USD'}
                                                        </div>
                                                    </div>

                                                    {pkg.description && (
                                                        <p className="relative text-primary-100 text-sm leading-relaxed text-center mb-4 md:mb-6">
                                                            {pkg.description}
                                                        </p>
                                                    )}

                                                    {/* What the plan includes: one list, each fact once */}
                                                    <dl className="relative flex-grow text-left divide-y divide-primary-700/40 border-y border-primary-700/40">
                                                        {pkg.deliverables?.generatedNames > 0 && (
                                                            <div className="flex gap-3 py-3">
                                                                <FiGift className="mt-0.5 shrink-0 text-green-400" aria-hidden="true" />
                                                                <div>
                                                                    <dt className="text-xs font-semibold text-primary-300">{tp.fromGalaxy}</dt>
                                                                    <dd className="text-white text-sm mt-0.5">
                                                                        {rich(tp.receiveExpertCrafted, { count: <span className="text-green-400 font-semibold">{pkg.deliverables.generatedNames}</span> })}
                                                                    </dd>
                                                                </div>
                                                            </div>
                                                        )}
                                                        {pkg.submissionPolicy && (
                                                            <div className="flex gap-3 py-3">
                                                                <FiPackage className="mt-0.5 shrink-0 text-blue-400" aria-hidden="true" />
                                                                <div>
                                                                    <dt className="text-xs font-semibold text-primary-300">{tp.fromYou}</dt>
                                                                    <dd className="text-white text-sm mt-0.5">
                                                                        {typeof pkg.submissionPolicy.maxNamesPerSubmission === 'number' && pkg.submissionPolicy.maxNamesPerSubmission > 0
                                                                            ? fmt(tp.submitIdeas, { count: pkg.submissionPolicy.maxNamesPerSubmission })
                                                                            : tp.submitUnlimitedIdeas}
                                                                        {submissionSummary(pkg.submissionPolicy) && (
                                                                            <span className="block text-primary-300 mt-0.5">{submissionSummary(pkg.submissionPolicy)}</span>
                                                                        )}
                                                                    </dd>
                                                                </div>
                                                            </div>
                                                        )}
                                                        {hasOutcome(pkg.expectedOutcome) && (
                                                            <div className="flex gap-3 py-3">
                                                                <FiStar className="mt-0.5 shrink-0 text-amber-400" aria-hidden="true" />
                                                                <div>
                                                                    <dt className="text-xs font-semibold text-primary-300">{tp.totalResult}</dt>
                                                                    <dd className="text-white text-sm mt-0.5">{pkg.expectedOutcome}</dd>
                                                                </div>
                                                            </div>
                                                        )}
                                                        {category === 'BUSINESS' && (
                                                            <div className="flex gap-3 py-3">
                                                                <FiShield className="mt-0.5 shrink-0 text-amber-400" aria-hidden="true" />
                                                                <dd className="text-white text-sm">{tp.validatedPrinciples}</dd>
                                                            </div>
                                                        )}
                                                    </dl>

                                                    {/* Enhanced Button Container - Always at bottom */}
                                                    <div className="mt-5 md:mt-8 relative z-10">
                                                        <Button
                                                            className={`w-full relative overflow-hidden group ${pkg.plan?.isPopular
                                                                ? 'bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-900 font-bold shadow-lg hover:shadow-amber-400/50 text-lg py-4'
                                                                : 'bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-400 hover:to-purple-500 text-white font-semibold shadow-lg hover:shadow-purple-500/50 text-base py-3'
                                                                } font-semibold px-6 rounded-full transition-all duration-500 transform hover:scale-105 hover:-translate-y-1`}
                                                            onClick={() => handleGetStarted(original)}
                                                        >
                                                            <span className="relative z-10">{tp.getStarted}</span>
                                                            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                                        </Button>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>

                                    <EnglishOnlyNote
                                        label={tp.englishNote.label}
                                        headline={tp.englishNote.headline}
                                        body={tp.englishNote.body}
                                    />
                                </motion.div>
                            ))}

                        </>
                    )}
                </div>
            </section>

            {/* Checkout Modal */}
            <CheckoutModal
                isOpen={isCheckoutModalOpen}
                onClose={handleCloseCheckoutModal}
                selectedPackage={selectedPackage}
            />
        </PageWrapper>
    );
};

export default PricingPage;