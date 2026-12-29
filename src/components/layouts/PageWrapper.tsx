import React, { ReactNode, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUp } from 'react-icons/fi';
import Footer from './Footer';
import { useT } from '../../i18n/I18nProvider';
import { ROUTES } from '../../constants';

const SITE_TITLE = 'Galaxy NameLab';
const HOME_TITLE = 'Galaxy NameLab | Professional Business Naming Service & Numerology';

interface PageWrapperProps {
    children: ReactNode;
}

const PageWrapper: React.FC<PageWrapperProps> = ({ children }) => {
    const { pathname } = useLocation();
    const t = useT();
    const [isVisible, setIsVisible] = useState(false);

    // Browser-tab title for each page, in the visitor's language.
    useEffect(() => {
        const n = t.common.nav;
        const titles: Record<string, string> = {
            [ROUTES.INSIGHT]: n.insight,
            [ROUTES.PORTFOLIOS]: n.portfolios,
            [ROUTES.SUCCESS_STORIES]: n.successStories,
            [ROUTES.PRICING]: n.pricing,
            [ROUTES.FAQ]: n.faq,
            [ROUTES.ABOUT]: n.about,
            [ROUTES.INQUIRY]: n.inquiry,
            [ROUTES.ORDERS]: n.myOrders,
            [ROUTES.PRIVACY]: t.privacy.title,
        };
        const page = titles[pathname.replace(/\/+$/, '')];
        document.title = page ? `${page} | ${SITE_TITLE}` : HOME_TITLE;
    }, [pathname, t]);

    // Scroll back to top instantly whenever the route/pathname changes
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    // Floating scroll-to-top button. On phones it would cover the text, so there
    // it only shows while the visitor scrolls up, and leaves shortly after.
    useEffect(() => {
        const phone = window.matchMedia('(max-width: 767px)');
        let lastY = window.scrollY;
        let hideTimer = 0;
        const toggleVisibility = () => {
            const y = window.scrollY;
            const goingUp = y < lastY;
            lastY = y;
            window.clearTimeout(hideTimer);
            setIsVisible(y > 300 && (!phone.matches || goingUp));
            if (phone.matches) hideTimer = window.setTimeout(() => setIsVisible(false), 2000);
        };

        window.addEventListener('scroll', toggleVisibility, { passive: true });
        return () => {
            window.clearTimeout(hideTimer);
            window.removeEventListener('scroll', toggleVisibility);
        };
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <div className="antialiased text-slate-700 relative min-h-screen overflow-x-clip">
            {children}
            <Footer />

            {/* Scroll To Top Button */}
            <AnimatePresence>
                {isVisible && (
                    <motion.button
                        type="button"
                        onClick={scrollToTop}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        whileHover={{ scale: 1.1, translateY: -4 }}
                        whileTap={{ scale: 0.9 }}
                        className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-40 p-3 md:p-4 bg-gradient-to-r from-primary-500 to-purple-600 hover:from-primary-400 hover:to-purple-500 text-white rounded-full shadow-2xl border border-primary-400/40 hover:shadow-primary-500/30 transition-all duration-300 cursor-pointer flex items-center justify-center group"
                        aria-label={t.common.scrollToTop}
                    >
                        <FiArrowUp className="w-5 h-5 group-hover:animate-bounce" />
                    </motion.button>
                )}
            </AnimatePresence>
        </div>
    );
};

export default PageWrapper;