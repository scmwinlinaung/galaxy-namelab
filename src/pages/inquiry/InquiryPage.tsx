// src/pages/inquiry/InquiryPage.tsx
import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    FiMail, 
    FiUser, 
    FiPhone,
    FiSend, 
    FiTag,
    FiMessageSquare, 
    FiCompass, 
    FiGlobe,
    FiCheckCircle, 
    FiAlertCircle
} from 'react-icons/fi';

import PageWrapper from '@components/layouts/PageWrapper';
import Header from '@components/layouts/Header';
import { EmailService } from '@api/services/emailService';
import { useI18n } from '../../i18n/I18nProvider';
import { rich } from '../../i18n/format';
import { useReplyLanguage } from '../../i18n/useReplyLanguage';
import SelectMenu from '@components/ui/SelectMenu';
import ReplyLanguageSelect from '@components/ui/ReplyLanguageSelect';
import { trackInquirySent } from '../../utils/analytics';
import { FREE_NAME_CHECK_TOPIC } from '../../constants';

interface InquiryPageProps {
    isLoginModalOpen: boolean;
    setIsLoginModalOpen: (open: boolean) => void;
}

interface InquiryFormData {
    fullName: string;
    email: string;
    phone: string;
    topic: string;
    message: string;
}

const initialFormData: InquiryFormData = {
    fullName: '',
    email: '',
    phone: '',
    topic: '',
    message: ''
};

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (delay = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay, ease: "easeOut" as const },
    }),
};

const InquiryPage: React.FC<InquiryPageProps> = ({ isLoginModalOpen, setIsLoginModalOpen }) => {
    const [searchParams] = useSearchParams();
    const [formData, setFormData] = useState<InquiryFormData>(() => ({
        ...initialFormData,
        topic: searchParams.get('topic') === 'free-name-check' ? FREE_NAME_CHECK_TOPIC : '',
    }));
    const isFreeCheck = formData.topic === FREE_NAME_CHECK_TOPIC;
    const { lang, t: allT } = useI18n();
    const t = allT.inquiry;
    const [replyLanguage, setReplyLanguage] = useReplyLanguage();
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);
    const formCardRef = useRef<HTMLDivElement>(null);
    const arrivedForFreeCheck = useRef(isFreeCheck);

    // "Check Your Name Free" goes straight to the form, which is far down the
    // page on phones (after the router has scrolled the new page to the top).
    useEffect(() => {
        if (!arrivedForFreeCheck.current) return;
        const timer = setTimeout(() => formCardRef.current?.scrollIntoView(), 50);
        return () => clearTimeout(timer);
    }, []);
    const [error, setError] = useState<string | null>(null);

    // The Send button is at the bottom of a long form: bring the thank-you or
    // error message, which shows at the top of the card, into view.
    useEffect(() => {
        if (!success && !error) return;
        const timer = setTimeout(() => formCardRef.current?.scrollIntoView({ behavior: 'smooth' }), success ? 400 : 50);
        return () => clearTimeout(timer);
    }, [success, error]);

    // The values go to the team, so they stay in English.
    const topicOptions = [
        { value: FREE_NAME_CHECK_TOPIC, label: t.topics.freeCheck },
        { value: 'General Question', label: t.topics.general },
        { value: 'Business Naming Consultation', label: t.topics.business },
        { value: 'Individual Fortune Naming', label: t.topics.individual },
        { value: 'Astrological Audit Service', label: t.topics.audit },
        { value: 'Billing & Support', label: t.topics.support },
    ];

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSubmitting(true);

        try {
            // The server sends the inquiry to the Galaxy NameLab team and a
            // confirmation receipt to the visitor, built from these fields.
            const response = await EmailService.sendInquiry({
                fullName: formData.fullName,
                email: formData.email,
                phone: formData.phone,
                topic: formData.topic,
                message: formData.message,
                language: lang,
                replyLanguage: replyLanguage || undefined,
            });

            if (!response.success) {
                throw new Error(response.error || t.submitFailed);
            }

            trackInquirySent(formData.topic);
            setSuccess(true);
            setFormData(initialFormData);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : t.unexpected;
            setError(errorMessage);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <PageWrapper>
            <Header isLoginModalOpen={isLoginModalOpen} setIsLoginModalOpen={setIsLoginModalOpen} />

            <section className="relative w-full min-h-screen flex flex-col items-center justify-start bg-primary-950 text-primary-50 overflow-hidden px-4 md:px-8 pt-[88px] sm:pt-24 xl:pt-32 pb-16 md:pb-24">
                {/* Decorative Background Blobs */}
                <motion.div
                    className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-600 rounded-full mix-blend-multiply blur-3xl opacity-20"
                    animate={{ y: [0, -20, 0], x: [0, 20, 0] }}
                    transition={{ repeat: Infinity, duration: 12, ease: 'easeInOut' }}
                />
                <motion.div
                    className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-amber-600 rounded-full mix-blend-multiply blur-3xl opacity-15"
                    animate={{ y: [0, 20, 0], x: [0,-20, 0] }}
                    transition={{ repeat: Infinity, duration: 15, ease: 'easeInOut' }}
                />

                <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col gap-12 xl:mt-10">
                    
                    {/* Header Intro Card */}
                    <motion.div 
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        className="text-center bg-primary-900/40 backdrop-blur-md rounded-3xl p-8 border border-primary-800 shadow-2xl max-w-4xl mx-auto"
                    >
                        <span className="text-amber-400 font-semibold tracking-wider uppercase text-sm mb-2 block font-display">{t.eyebrow}</span>
                        <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold mb-4 text-transparent bg-clip-text leading-tight pb-1 bg-gradient-to-r from-purple-400 via-amber-400 to-purple-400 font-display">
                            {t.title}
                        </h1>
                        <p className="text-base md:text-lg text-primary-200 font-body leading-relaxed max-w-2xl mx-auto">
                            {t.intro}
                        </p>
                    </motion.div>

                    {/* Main Layout Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        
                        {/* Left Column: Simplified Contact Details (Email Only) */}
                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            animate="visible"
                            custom={0.2}
                            className="lg:col-span-4"
                        >
                            {/* Contact Details Card */}
                            <div className="bg-primary-900/30 backdrop-blur-md border border-primary-800/60 p-5 sm:p-8 rounded-3xl shadow-xl space-y-6">
                                <h3 className="text-2xl font-bold font-display text-white border-b border-primary-800 pb-3 flex items-center gap-3">
                                    <FiCompass className="text-amber-400" /> {t.contactInfo}
                                </h3>
                                
                                <div className="space-y-6">
                                    <div className="flex items-center gap-3 sm:gap-4">
                                        <div className="shrink-0 p-3 bg-primary-800/40 border border-primary-700 rounded-2xl text-amber-400">
                                            <FiMail className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-primary-300 font-body font-medium">{t.inboxLabel}</p>
                                            <a href="mailto:consult@galaxynamelab.com" className="block py-1 text-[15px] min-[400px]:text-base sm:text-lg text-white font-semibold font-body hover:text-amber-300 transition-colors">consult@<wbr />galaxynamelab.com</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Column: Form Container */}
                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            animate="visible"
                            custom={0.4}
                            ref={formCardRef}
                            className="scroll-mt-24 lg:col-span-8 bg-primary-900/20 backdrop-blur-md border border-primary-800/60 p-8 rounded-3xl shadow-2xl relative"
                        >
                            <AnimatePresence mode="wait">
                                {!success ? (
                                    <motion.form
                                        key="inquiry-form"
                                        onSubmit={handleSubmit}
                                        className="space-y-6"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                    >
                                        <h3 className="text-2xl font-bold font-display text-white mb-6 border-b border-primary-800 pb-3">
                                            {t.formTitle}
                                        </h3>

                                        {error && (
                                            <div className="p-4 bg-red-900/30 border border-red-800 rounded-2xl flex items-start gap-3 text-red-200 text-sm font-body">
                                                <FiAlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                                                <span>{error}</span>
                                            </div>
                                        )}

                                        {/* Row 1: Full Name & Email */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label htmlFor="inquiry-fullName" className="block text-sm font-medium text-primary-300 mb-2 font-body flex items-center gap-1.5">
                                                    <FiUser className="text-purple-400" /> {t.fullName}
                                                </label>
                                                <input
                                                    type="text"
                                                    id="inquiry-fullName"
                                                    name="fullName"
                                                    autoComplete="name"
                                                    value={formData.fullName}
                                                    onChange={handleInputChange}
                                                    placeholder={t.fullNamePlaceholder}
                                                    required
                                                    disabled={submitting}
                                                    className="w-full px-4 py-3 bg-primary-800/40 border border-primary-700/60 rounded-xl text-white placeholder-primary-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all font-body text-base"
                                                />
                                            </div>

                                            <div>
                                                <label htmlFor="inquiry-email" className="block text-sm font-medium text-primary-300 mb-2 font-body flex items-center gap-1.5">
                                                    <FiMail className="text-purple-400" /> {t.email}
                                                </label>
                                                <input
                                                    type="email"
                                                    id="inquiry-email"
                                                    name="email"
                                                    autoComplete="email"
                                                    value={formData.email}
                                                    onChange={handleInputChange}
                                                    placeholder={t.emailPlaceholder}
                                                    required
                                                    disabled={submitting}
                                                    className="w-full px-4 py-3 bg-primary-800/40 border border-primary-700/60 rounded-xl text-white placeholder-primary-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all font-body text-base"
                                                />
                                            </div>
                                        </div>

                                        {/* Row 2: Phone & Subject Dropdown */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label htmlFor="inquiry-phone" className="block text-sm font-medium text-primary-300 mb-2 font-body flex items-center gap-1.5">
                                                    <FiPhone className="text-purple-400" /> {t.phone}
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="inquiry-phone"
                                                    name="phone"
                                                    autoComplete="tel"
                                                    value={formData.phone}
                                                    onChange={handleInputChange}
                                                    placeholder={t.phonePlaceholder}
                                                    disabled={submitting}
                                                    className="w-full px-4 py-3 bg-primary-800/40 border border-primary-700/60 rounded-xl text-white placeholder-primary-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all font-body text-base"
                                                />
                                            </div>

                                            <div>
                                                <label id="inquiry-topic-label" htmlFor="inquiry-topic" className="block text-sm font-medium text-primary-300 mb-2 font-body flex items-center gap-1.5">
                                                    <FiTag className="text-purple-400" /> {t.topic}
                                                </label>
                                                <SelectMenu
                                                    id="inquiry-topic"
                                                    name="topic"
                                                    value={formData.topic}
                                                    options={topicOptions}
                                                    placeholder={t.topics.placeholder}
                                                    onChange={(topic) => setFormData(prev => ({ ...prev, topic }))}
                                                    disabled={submitting}
                                                    className="w-full px-4 py-3 bg-primary-800/40 border border-primary-700/60 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all font-body text-base cursor-pointer"
                                                />
                                            </div>
                                        </div>

                                        {/* Reply language */}
                                        <div>
                                            <label id="inquiry-replyLanguage-label" htmlFor="inquiry-replyLanguage" className="block text-sm font-medium text-primary-300 mb-2 font-body flex items-center gap-1.5">
                                                <FiGlobe className="text-purple-400" /> {allT.common.language.yours} *
                                            </label>
                                            <ReplyLanguageSelect
                                                id="inquiry-replyLanguage"
                                                value={replyLanguage}
                                                onChange={setReplyLanguage}
                                                disabled={submitting}
                                                className="w-full px-4 py-3 bg-primary-800/40 border border-primary-700/60 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all font-body text-base cursor-pointer"
                                            />
                                        </div>

                                        {/* Message Textarea */}
                                        <div>
                                            <label htmlFor="inquiry-message" className="block text-sm font-medium text-primary-300 mb-2 font-body flex items-center gap-1.5">
                                                <FiMessageSquare className="text-purple-400" /> {t.message}
                                            </label>
                                            {isFreeCheck && (
                                                <p id="inquiry-freeCheckHint" className="mb-3 p-4 bg-amber-400/10 border border-amber-400/50 rounded-xl text-white text-sm md:text-base leading-relaxed font-body">
                                                    {t.freeCheckHint}
                                                </p>
                                            )}
                                            <textarea
                                                aria-describedby={isFreeCheck ? 'inquiry-freeCheckHint' : undefined}
                                                id="inquiry-message"
                                                name="message"
                                                value={formData.message}
                                                onChange={handleInputChange}
                                                rows={6}
                                                placeholder={t.messagePlaceholder}
                                                required
                                                disabled={submitting}
                                                className="w-full px-4 py-3 bg-primary-800/40 border border-primary-700/60 rounded-xl text-white placeholder-primary-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all font-body text-base resize-y"
                                            />
                                        </div>

                                        {/* Submit Button */}
                                        <button
                                            type="submit"
                                            disabled={submitting}
                                            className="w-full py-4 px-6 bg-gradient-to-r from-purple-600 to-amber-600 hover:from-purple-700 hover:to-amber-700 text-white font-bold rounded-xl shadow-lg hover:shadow-purple-500/20 disabled:from-primary-800 disabled:to-primary-800 disabled:text-primary-300 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2 font-body text-sm md:text-base cursor-pointer"
                                        >
                                            {submitting ? (
                                                <>
                                                    <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white mr-2" />
                                                    {t.sending}
                                                </>
                                            ) : (
                                                <>
                                                    <FiSend className="w-5 h-5" />
                                                    {t.submit}
                                                </>
                                            )}
                                        </button>
                                    </motion.form>
                                ) : (
                                    <motion.div
                                        key="success-container"
                                        initial={{ scale: 0.9, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ type: 'spring', damping: 25, stiffness: 120 }}
                                        className="text-center py-6 sm:py-12 sm:px-4 space-y-6"
                                    >
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ delay: 0.2, type: 'spring', damping: 12 }}
                                            className="inline-block p-4 bg-green-500/20 border border-green-500/30 text-green-400 rounded-full mb-2"
                                        >
                                            <FiCheckCircle className="w-16 h-16" />
                                        </motion.div>

                                        <h3 className="text-3xl font-extrabold font-display text-white">
                                            {t.successTitle}
                                        </h3>
                                        
                                        <p className="text-primary-100 font-body text-base max-w-lg mx-auto leading-relaxed">
                                            {rich(t.successBody, { email: <span className="text-amber-400 font-semibold">consult@<wbr />galaxynamelab.com</span> })}
                                        </p>

                                        <div className="p-5 bg-primary-950/60 border border-primary-800 rounded-2xl max-w-md mx-auto text-sm text-left font-body space-y-2 text-primary-200">
                                            <p className="font-semibold text-amber-400 border-b border-primary-800 pb-1.5 mb-2">{t.nextTitle}</p>
                                            <p>{t.next1}</p>
                                            <p>{t.next2}</p>
                                            <p>{rich(t.next3, { hours: <span className="text-white font-medium">{t.hours}</span> })}</p>
                                        </div>

                                        <div className="pt-4">
                                            <button
                                                onClick={() => setSuccess(false)}
                                                className="px-6 py-3 bg-primary-800/60 hover:bg-primary-700/60 border border-primary-700 text-white rounded-xl font-display font-semibold transition-colors duration-200 cursor-pointer"
                                            >
                                                {t.sendAnother}
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>

                    </div>
                </div>
            </section>
        </PageWrapper>
    );
};

export default InquiryPage;
