import React from 'react';
import { motion } from 'framer-motion';
import PageWrapper from '@components/layouts/PageWrapper';
import Header from '@components/layouts/Header';
import { FiStar, FiUsers, FiTrendingUp, FiAward, FiClock } from 'react-icons/fi';
import { useT } from '../../i18n/I18nProvider';
import { emph } from '../../i18n/format';


interface ContactInfoPageProps {
    isLoginModalOpen: boolean;
    setIsLoginModalOpen: (open: boolean) => void;
}

const ContactInfoPage: React.FC<ContactInfoPageProps> = ({ isLoginModalOpen, setIsLoginModalOpen }) => {
    const t = useT().about;
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: 'easeOut' },
        },
    };

    return (
        <PageWrapper>
            <Header isLoginModalOpen={isLoginModalOpen} setIsLoginModalOpen={setIsLoginModalOpen} />
            <main className="min-h-screen w-full bg-primary-950 text-primary-50 pt-[88px] sm:pt-24 xl:pt-32 pb-16 md:pb-24">
                {/* Background Overlay */}
                <div className="absolute inset-0 bg-primary-900/70"></div>

                <motion.div
                    className="relative z-10 container mx-auto px-6"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {/* Page Title */}
                    {/* @ts-ignore */}
                    <motion.div className="text-center mb-16" variants={itemVariants}>
                        <h1 className="text-3xl md:text-5xl lg:text-6xl leading-tight font-extrabold text-primary-50 mb-4 drop-shadow-lg">
                            {emph(t.title, 'text-primary-300')}
                        </h1>
                        <h2 className="text-2xl md:text-4xl font-bold text-primary-200 mb-4">{t.subtitle}</h2>
                    </motion.div>

                    {/* The Architect Section */}
                    {/* @ts-ignore */}
                    <motion.div className="max-w-4xl mx-auto mb-20" variants={itemVariants}>
                        <div className="bg-primary-900/50 border border-primary-800 p-8 rounded-3xl">
                            <h3 className="text-2xl font-bold text-primary-50 mb-4">{t.architect.title}</h3>
                            <p className="text-primary-100 leading-relaxed mb-4">
                                {emph(t.architect.p1, 'text-primary-300 font-bold')}
                            </p>
                            <p className="text-primary-100 leading-relaxed">
                                {emph(t.architect.p2, 'text-primary-300 font-bold')}
                            </p>
                        </div>
                    </motion.div>

                    {/* Impact Numbers */}
                    {/* @ts-ignore */}
                    <motion.div className="mb-20" variants={itemVariants}>
                        <h3 className="text-2xl md:text-3xl font-bold text-primary-50 text-center mb-12">{t.impact.title}</h3>
                        <p className="text-primary-100 text-center mb-12 max-w-3xl mx-auto text-lg">
                            {t.impact.intro}
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                            {/* @ts-ignore */}
                            <motion.div className="bg-primary-900/50 border border-primary-800 p-8 rounded-2xl text-center" variants={itemVariants}>
                                <FiUsers className="text-5xl text-primary-300 mx-auto mb-4" />
                                <h4 className="text-3xl lg:text-4xl font-bold text-primary-50 mb-2 whitespace-nowrap">{t.impact.stats[0].value}</h4>
                                <p className="text-primary-200">{t.impact.stats[0].label}</p>
                            </motion.div>
                            {/* @ts-ignore */}
                            <motion.div className="bg-primary-900/50 border border-primary-800 p-8 rounded-2xl text-center" variants={itemVariants}>
                                <FiTrendingUp className="text-5xl text-primary-300 mx-auto mb-4" />
                                <h4 className="text-3xl lg:text-4xl font-bold text-primary-50 mb-2 whitespace-nowrap">{t.impact.stats[1].value}</h4>
                                <p className="text-primary-200">{t.impact.stats[1].label}</p>
                            </motion.div>
                            {/* @ts-ignore */}
                            <motion.div className="bg-primary-900/50 border border-primary-800 p-8 rounded-2xl text-center" variants={itemVariants}>
                                <FiAward className="text-5xl text-primary-300 mx-auto mb-4" />
                                <h4 className="text-3xl lg:text-4xl font-bold text-primary-50 mb-2 whitespace-nowrap">{t.impact.stats[2].value}</h4>
                                <p className="text-primary-200">{t.impact.stats[2].label}</p>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Success Rate Section */}
                    {/* @ts-ignore */}
                    <motion.div className="mb-20" variants={itemVariants}>
                        <h3 className="text-2xl md:text-3xl font-bold text-primary-50 text-center mb-12">{t.successRate.title}</h3>
                        <div className="max-w-4xl mx-auto bg-primary-900/50 border border-primary-800 p-8 rounded-3xl">
                            <p className="text-primary-100 leading-relaxed mb-6">
                                {emph(t.successRate.intro, 'text-primary-300 font-bold')}
                            </p>
                            <div className="text-center mb-8">
                                <div className="inline-block">
                                    <h4 className="text-5xl font-bold text-primary-300 mb-2">{t.successRate.rate}</h4>
                                    <p className="text-primary-200 text-lg">{t.successRate.rateLabel}</p>
                                </div>
                            </div>
                            <div className="text-center">
                                <h4 className="text-2xl font-bold text-primary-300 mb-2">{t.successRate.tierTitle}</h4>
                                <p className="text-primary-200">{emph(t.successRate.tierBody, 'text-primary-300 font-bold')}</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Why Others Fail Section */}
                    {/* @ts-ignore */}
                    <motion.div className="mb-20" variants={itemVariants}>
                        <div className="max-w-4xl mx-auto bg-red-900/20 border border-red-800 p-8 rounded-3xl">
                            <h3 className="text-2xl font-bold text-primary-50 mb-4">{t.fail.title}</h3>
                            <p className="text-primary-100 leading-relaxed mb-4">
                                {t.fail.intro}
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-start space-x-3">
                                    <span className="bg-red-500/20 text-red-300 px-3 py-1 rounded-lg font-semibold">1</span>
                                    <div>
                                        <h4 className="text-primary-300 font-bold mb-1">{t.fail.reasons[0].title}</h4>
                                        <p className="text-primary-200">{t.fail.reasons[0].text}</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-3">
                                    <span className="bg-red-500/20 text-red-300 px-3 py-1 rounded-lg font-semibold">2</span>
                                    <div>
                                        <h4 className="text-primary-300 font-bold mb-1">{t.fail.reasons[1].title}</h4>
                                        <p className="text-primary-200">{t.fail.reasons[1].text}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-6 p-4 bg-primary-800/50 rounded-xl border border-primary-700">
                                <p className="text-primary-100 italic">
                                    <span className="text-primary-300 font-bold">{t.fail.noteLabel}</span> {t.fail.note}
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Methodology Section */}
                    {/* @ts-ignore */}
                    <motion.div className="mb-20" variants={itemVariants}>
                        <h3 className="text-2xl md:text-3xl font-bold text-primary-50 text-center mb-12">{t.method.title}</h3>
                        <div className="max-w-4xl mx-auto">
                            <div className="bg-primary-900/50 border border-primary-800 p-8 rounded-3xl mb-8">
                                <h4 className="text-xl font-bold text-primary-300 mb-4">{t.method.systemTitle}</h4>
                                <p className="text-primary-100 leading-relaxed">
                                    {emph(t.method.systemBody, 'text-primary-300 font-bold')}
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                {/* @ts-ignore */}
                                <motion.div className="bg-red-900/20 border border-red-800 p-6 rounded-2xl" variants={itemVariants}>
                                    <h4 className="text-lg font-bold text-red-300 mb-3">{t.method.notTitle}</h4>
                                    <ul className="text-primary-200 space-y-2">
                                        {t.method.notItems.map((item) => <li key={item}>• {item}</li>)}
                                    </ul>
                                </motion.div>
                                {/* @ts-ignore */}
                                <motion.div className="bg-green-900/20 border border-green-800 p-6 rounded-2xl" variants={itemVariants}>
                                    <h4 className="text-lg font-bold text-green-300 mb-3">{t.method.isTitle}</h4>
                                    <p className="text-primary-200 leading-relaxed">
                                        {t.method.isBody}
                                    </p>
                                </motion.div>
                            </div>

                            <div className="bg-primary-900/50 border border-primary-800 p-8 rounded-3xl">
                                <h4 className="text-xl font-bold text-primary-300 mb-4">{t.method.coreTitle}</h4>
                                <p className="text-primary-100 leading-relaxed mb-4">
                                    {emph(t.method.coreP1, 'text-primary-300 font-bold')}
                                </p>
                                <p className="text-primary-100 leading-relaxed">
                                    {emph(t.method.coreP2, 'text-primary-300 font-bold')}
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Critical Requirement */}
                    {/* @ts-ignore */}
                    <motion.div className="mb-20" variants={itemVariants}>
                        <div className="max-w-4xl mx-auto bg-yellow-900/20 border border-yellow-800 p-8 rounded-3xl">
                            <h3 className="text-2xl font-bold text-primary-50 mb-4 flex items-center">
                                <FiClock className="text-yellow-300 mr-3" />
                                {t.requirement.title}
                            </h3>
                            <p className="text-primary-100 leading-relaxed">
                                {emph(t.requirement.body, 'text-yellow-300 font-bold')}
                            </p>
                        </div>
                    </motion.div>

                    {/* Galaxy NameLab Footer */}
                    {/* @ts-ignore */}
                    <motion.div className="text-center" variants={itemVariants}>
                        <div className="inline-flex items-center space-x-2">
                            <FiStar className="text-2xl md:text-3xl text-primary-300" />
                            <h2 className="text-2xl md:text-4xl font-bold text-primary-50">Galaxy NameLab</h2>
                            <FiStar className="text-2xl md:text-3xl text-primary-300" />
                        </div>
                    </motion.div>

                </motion.div>
            </main>
        </PageWrapper>
    );
};

export default ContactInfoPage;
