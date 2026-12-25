/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_STRIPE_PUBLISHABLE_KEY: string
  readonly VITE_API_HOST?: string
  // Google Analytics 4 id (G-...); analytics is off while empty
  readonly VITE_GA_MEASUREMENT_ID?: string
  // Add other env variables here
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

interface Window {
  fbq: any;
  gtag?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
}
