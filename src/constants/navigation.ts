/**
 * Navigation and routing constants
 */

export const ROUTES = {
  HOME: '/',
  INSIGHT: '/insight',
  SUCCESS: '/success',
  PRICING: '/pricing',
  ABOUT: '/about',
  FAQ: '/faq',
  ORDERS: '/orders',
  PORTFOLIOS: '/portfolios',
  SUCCESS_STORIES: '/success-stories',
  INQUIRY: '/inquiry',
  PRIVACY: '/privacy',
  GOOGLE_CALLBACK: '/auth/google/callback',
  FACEBOOK_CALLBACK: '/auth/facebook/callback',
  PAYMENT_COMPLETE: '/payment-complete'
} as const;

// The inquiry topic for a free name check, as sent to the team, and a link to
// the inquiry form with it already chosen.
export const FREE_NAME_CHECK_TOPIC = 'Free Name Check';
export const FREE_NAME_CHECK_LINK = `${ROUTES.INQUIRY}?topic=free-name-check`;

export const NAVIGATION = {
  ITEMS: [
    { to: ROUTES.HOME, label: 'Home', key: 'home' },
    { to: ROUTES.INSIGHT, label: 'Insight', key: 'insight' },
    { to: ROUTES.PORTFOLIOS, label: 'Portfolios', key: 'portfolios' },
    { to: ROUTES.SUCCESS_STORIES, label: 'Success Stories', key: 'successStories' },
    { to: ROUTES.PRICING, label: 'Pricing', key: 'pricing' },
    { to: ROUTES.FAQ, label: 'FAQ', key: 'faq' },
    { to: ROUTES.ABOUT, label: 'About', key: 'about' },
    { to: ROUTES.INQUIRY, label: 'Inquiry', key: 'inquiry' },
    { to: ROUTES.ORDERS, label: 'My Orders', key: 'myOrders' },
  ],
  LOGIN_BUTTON: 'Login',
  LOGOUT_BUTTON: 'Logout',
  MENU_TOGGLE_ARIA_LABEL: 'Toggle menu',
} as const;

export const ROUTE_COMPONENTS = {
  [ROUTES.HOME]: 'HomePage',
  [ROUTES.INSIGHT]: 'InsightPage',
  [ROUTES.SUCCESS]: 'SuccessPage',
  [ROUTES.PRICING]: 'PricingPage',
  [ROUTES.FAQ]: 'FAQPage',
  [ROUTES.ABOUT]: 'ContactInfoPage',
  [ROUTES.INQUIRY]: 'InquiryPage',
  [ROUTES.PRIVACY]: 'PrivacyPage',
  [ROUTES.ORDERS]: 'OrdersPage',
  [ROUTES.PORTFOLIOS]: 'PortfoliosPage',
  [ROUTES.SUCCESS_STORIES]: 'SuccessStoriesPage',
  [ROUTES.PAYMENT_COMPLETE]: 'PaymentCompletePage',
} as const;