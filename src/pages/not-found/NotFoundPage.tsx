import React from 'react';
import { Link } from 'react-router-dom';
import PageWrapper from '@components/layouts/PageWrapper';
import Header from '@components/layouts/Header';
import { FREE_NAME_CHECK_LINK, ROUTES } from '@constants/navigation';
import { useT } from '../../i18n/I18nProvider';

interface NotFoundPageProps {
    isLoginModalOpen: boolean;
    setIsLoginModalOpen: (open: boolean) => void;
}

// Shown for any address the site doesn't have (old or mistyped links).
const NotFoundPage: React.FC<NotFoundPageProps> = (props) => {
    const t = useT();
    return (
        <PageWrapper>
            <Header {...props} />
            <main className="min-h-[75vh] bg-primary-950 px-6 pt-28 pb-16 flex flex-col items-center justify-center text-center font-body">
                <h1 className="text-3xl md:text-5xl font-extrabold text-white font-display text-balance">{t.common.notFound.title}</h1>
                <p className="mt-4 max-w-md text-primary-100 text-base md:text-lg leading-relaxed text-balance">{t.common.notFound.body}</p>
                <Link to={ROUTES.HOME} className="mt-8 inline-flex items-center justify-center min-h-12 px-8 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-primary-950 font-bold transition-colors duration-300">
                    {t.common.notFound.home}
                </Link>
                <Link to={FREE_NAME_CHECK_LINK} className="mt-3 inline-block py-2.5 font-semibold text-amber-300 underline underline-offset-4 hover:text-amber-200">
                    {t.landing.hero.ctaCheck}
                </Link>
            </main>
        </PageWrapper>
    );
};

export default NotFoundPage;
