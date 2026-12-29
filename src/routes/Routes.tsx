// src/routes.tsx
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { ROUTES } from '../constants';
import { completeOAuthLogin } from '../utils/oauthCallback';
import { trackPageView } from '../utils/analytics';
import { getPrivateParam } from '../utils/privateParams';
import HomePage from '../pages/home/HomePage';
import AboutPage from '../pages/about/AboutPage';
import SuccessPage from '../pages/success/SuccessPage';
import PricingPage from '../pages/pricing/PricingPage';
import InsightPage from '../pages/insights/InsightPage';
import FAQPage from '../pages/faq/FAQPage';
import OrdersPage from '../pages/orders/OrdersPage';
import PortfoliosPage from '../pages/portfolios/PortfoliosPage';
import SuccessStoriesPage from '../pages/success-stories/SuccessStoriesPage';
import InquiryPage from '../pages/inquiry/InquiryPage';
import PrivacyPage from '../pages/privacy/PrivacyPage';
import GoogleCallbackPage from '../pages/auth/GoogleCallbackPage';
import FacebookCallbackPage from '../pages/auth/FacebookCallbackPage';
import PaymentCompletePage from '../pages/payment-complete/PaymentCompletePage';
import NotFoundPage from '../pages/not-found/NotFoundPage';

interface AppRoutesProps {
    isLoginModalOpen: boolean;
    setIsLoginModalOpen: (open: boolean) => void;
}

/**
 * Safety net for OAuth logins: the backend has been observed redirecting to
 * `/` with `token`/`userId` query params instead of the dedicated callback
 * routes, which left the app with no session ever stored. This catches those
 * params (moved out of the address by index.html) on any route and finishes
 * the login the same way the callback pages do.
 */
const OAuthQueryParamFallback: React.FC = () => {
    const navigate = useNavigate();

    useEffect(() => {
        if (
            window.location.pathname === ROUTES.GOOGLE_CALLBACK ||
            window.location.pathname === ROUTES.FACEBOOK_CALLBACK
        ) {
            return;
        }

        const token = getPrivateParam('token');
        const userId = getPrivateParam('userId');

        if (token && userId) {
            completeOAuthLogin(token, userId).finally(() => {
                navigate(window.location.pathname, { replace: true });
            });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return null;
};

const PageViewTracker: React.FC = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        trackPageView();
    }, [pathname]);

    return null;
};

const AppRoutes: React.FC<AppRoutesProps> = ({ isLoginModalOpen, setIsLoginModalOpen }) => {
    return (
        <Router>
            <PageViewTracker />
            <OAuthQueryParamFallback />
            <Routes>
                <Route path={ROUTES.HOME} element={<HomePage isLoginModalOpen={isLoginModalOpen} setIsLoginModalOpen={setIsLoginModalOpen} />} />
                <Route path={ROUTES.INSIGHT} element={<InsightPage isLoginModalOpen={isLoginModalOpen} setIsLoginModalOpen={setIsLoginModalOpen} />} />
                <Route path={ROUTES.SUCCESS} element={<SuccessPage isLoginModalOpen={isLoginModalOpen} setIsLoginModalOpen={setIsLoginModalOpen} />} />
                <Route path={ROUTES.PRICING} element={<PricingPage isLoginModalOpen={isLoginModalOpen} setIsLoginModalOpen={setIsLoginModalOpen} />} />
                <Route path={ROUTES.FAQ} element={<FAQPage isLoginModalOpen={isLoginModalOpen} setIsLoginModalOpen={setIsLoginModalOpen} />} />
                <Route path={ROUTES.ABOUT} element={<AboutPage isLoginModalOpen={isLoginModalOpen} setIsLoginModalOpen={setIsLoginModalOpen} />} />
                <Route path={ROUTES.ORDERS} element={<OrdersPage isLoginModalOpen={isLoginModalOpen} setIsLoginModalOpen={setIsLoginModalOpen} />} />
                <Route path={ROUTES.PORTFOLIOS} element={<PortfoliosPage isLoginModalOpen={isLoginModalOpen} setIsLoginModalOpen={setIsLoginModalOpen} />} />
                <Route path={ROUTES.SUCCESS_STORIES} element={<SuccessStoriesPage isLoginModalOpen={isLoginModalOpen} setIsLoginModalOpen={setIsLoginModalOpen} />} />
                <Route path={ROUTES.INQUIRY} element={<InquiryPage isLoginModalOpen={isLoginModalOpen} setIsLoginModalOpen={setIsLoginModalOpen} />} />
                <Route path={ROUTES.PRIVACY} element={<PrivacyPage isLoginModalOpen={isLoginModalOpen} setIsLoginModalOpen={setIsLoginModalOpen} />} />
                <Route path={ROUTES.GOOGLE_CALLBACK} element={<GoogleCallbackPage />} />
                <Route path={ROUTES.FACEBOOK_CALLBACK} element={<FacebookCallbackPage />} />
                <Route path={ROUTES.PAYMENT_COMPLETE} element={<PaymentCompletePage />} />
                <Route path="*" element={<NotFoundPage isLoginModalOpen={isLoginModalOpen} setIsLoginModalOpen={setIsLoginModalOpen} />} />
            </Routes>
        </Router>
    );
};

export default AppRoutes;