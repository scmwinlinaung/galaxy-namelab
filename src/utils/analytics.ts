// Google Analytics 4 and Meta Pixel events, sent together so both report the
// same customer steps. Never pass personal data (name, email, birth details).
//
// Both are off in development. Google Analytics stays off until
// VITE_GA_MEASUREMENT_ID (.env) is set. The pixel itself loads in index.html.
const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;
const LIVE = import.meta.env.PROD;

interface PackageInfo {
  id: string;
  name?: string;
  category?: string;
  value: number;
  currency: string;
}

const gtag = (...args: unknown[]) => {
  if (!LIVE || !GA_ID) return;
  if (!window.gtag) {
    window.dataLayer = window.dataLayer || [];
    // gtag.js only understands the `arguments` object, not an array.
    window.gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag('js', new Date());
    // Page views are sent by trackPageView, with a cleaned address.
    window.gtag('config', GA_ID, { send_page_view: false, page_location: cleanUrl() });
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.appendChild(script);
  }
  window.gtag(...args);
};

const pixel = (event: string, params?: Record<string, unknown>) => {
  if (LIVE && window.fbq) window.fbq('track', event, params);
};

// The address with only the parameters that say where the visitor came from.
// Login and payment pages carry secrets (token, payment_intent_client_secret)
// in theirs, which must not reach Google.
const cleanUrl = () => {
  const { origin, pathname, search } = window.location;
  const kept = new URLSearchParams();
  new URLSearchParams(search).forEach((value, key) => {
    if (/^(utm_\w+|gclid|gbraid|wbraid|fbclid|lang)$/.test(key)) kept.append(key, value);
  });
  const query = kept.toString();
  return origin + pathname + (query ? `?${query}` : '');
};

const gaItem = (pkg: PackageInfo) => ({
  currency: pkg.currency,
  value: pkg.value,
  items: [{ item_id: pkg.id, item_name: pkg.name, item_category: pkg.category, price: pkg.value, quantity: 1 }],
});

const pixelItem = (pkg: PackageInfo) => ({
  value: pkg.value,
  currency: pkg.currency,
  content_name: pkg.name,
  content_category: pkg.category,
});

// The pixel follows page changes by itself.
export const trackPageView = () => {
  const page_location = cleanUrl();
  gtag('set', { page_location });
  gtag('event', 'page_view', { page_location });
};

export const trackPricingView = () => {
  gtag('event', 'view_pricing');
  pixel('ViewContent', { content_name: 'Pricing' });
};

export const trackCheckoutStart = (pkg: PackageInfo) => {
  gtag('event', 'begin_checkout', gaItem(pkg));
  pixel('InitiateCheckout', pixelItem(pkg));
};

export const trackInquirySent = (topic: string) => {
  gtag('event', 'generate_lead', { inquiry_topic: topic });
  pixel('Lead', { content_name: 'Inquiry', content_category: topic });
};

export const trackPurchase = (transactionId: string, pkg: PackageInfo) => {
  // After a wallet payment the address still holds the payment secret, and the
  // pixel sends the full address. The order is saved, so it isn't needed now.
  if (window.location.search.includes('payment_intent_client_secret')) {
    window.history.replaceState(window.history.state, '', cleanUrl());
  }
  gtag('event', 'purchase', { transaction_id: transactionId, ...gaItem(pkg) });
  pixel('Purchase', pixelItem(pkg));
};
