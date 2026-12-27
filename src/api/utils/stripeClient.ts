// The "pure" build: the normal one downloads Stripe on every page of the site.
import { loadStripe } from '@stripe/stripe-js/pure';
import type { Stripe } from '@stripe/stripe-js';

// Initialize Stripe with publishable key from environment variable.
// Shared by CheckoutModal (in-page confirmation) and PaymentCompletePage
// (the return_url landing page for wallet methods that redirect, e.g. Amazon Pay)
// so both use the same Stripe.js instance/config.
const stripeKey = (import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY) || "pk_live_51Sk10FFDgAPvX2A59J3M1cJaM4a1rij1ntQRNEkOvgkH5Vz08xyOJV7nw2tr780YFqYfusonrVdBMvw0edDS0ME700VyWrYVU1";

let stripePromise: Promise<Stripe | null> | null = null;

// Downloads Stripe the first time it's needed (checkout, or a payment return).
export const getStripe = () => {
  if (!stripePromise) {
    stripePromise = loadStripe(stripeKey);
    // After a failed download, the next checkout tries again.
    stripePromise.catch(() => { stripePromise = null; });
  }
  return stripePromise;
};

export const isStripeTestMode = stripeKey?.startsWith('pk_test_');
