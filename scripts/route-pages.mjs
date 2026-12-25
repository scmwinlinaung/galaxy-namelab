// After `vite build`: write one HTML file per page (dist/pricing.html, ...).
//
// The site is hosted on GitHub Pages, which knows nothing about the app's
// routes. Without these files every page except "/" is answered by 404.html
// with HTTP status 404, so Google won't index them and Facebook link
// previews fail. GitHub Pages serves dist/pricing.html at /pricing with
// status 200, and each copy carries that page's own title and preview text.
import { readFileSync, writeFileSync } from 'node:fs';

const SITE = 'https://galaxynamelab.com';
const NAME = 'Galaxy NameLab';

const pages = {
  insight: {
    title: 'Insight',
    description: 'How the names of history\'s most successful people align with their birth geometry.',
  },
  portfolios: {
    title: 'Portfolios',
    description: 'Business names and logos created by Galaxy NameLab across retail, food, beauty, real estate and more.',
  },
  'success-stories': {
    title: 'Success Stories',
    description: 'Businesses and people who grew after choosing a name aligned with their birth geometry.',
  },
  success: {
    title: 'Success',
    description: 'How a name aligned with birth geometry shapes success.',
  },
  pricing: {
    title: 'Pricing',
    description: 'Personal and business naming packages from Galaxy NameLab, with expert-crafted names and validation of your own ideas.',
  },
  faq: {
    title: 'FAQ',
    description: 'Answers about the Stellar Fortune Naming System, birth time, delivery and how to use your new name.',
  },
  about: {
    title: 'About',
    description: 'Galaxy NameLab: 28 years of naming, 300,000+ personal names and 7,000+ business names.',
  },
  inquiry: {
    title: 'Inquiry',
    description: 'Ask Galaxy NameLab about our method or which package suits you.',
  },
  privacy: {
    title: 'Privacy Policy',
    description: 'What information Galaxy NameLab collects, why, and who receives it.',
  },
  orders: {
    title: 'My Orders',
    description: 'Your Galaxy NameLab orders.',
  },
  'payment-complete': {
    title: 'Payment',
    description: 'Confirming your Galaxy NameLab payment.',
  },
};

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const base = readFileSync('dist/index.html', 'utf8');

// Replace one tag's content attribute, failing loudly if index.html changed shape.
const setMeta = (html, attr, key, value) => {
  const re = new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`route-pages: <meta ${attr}="${key}"> not found in dist/index.html`);
  return html.replace(re, `$1${escapeAttr(value)}$2`);
};

for (const [path, { title, description }] of Object.entries(pages)) {
  const fullTitle = `${title} | ${NAME}`;
  const url = `${SITE}/${path}`;
  let html = base.replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(fullTitle)}</title>`);
  html = setMeta(html, 'name', 'description', description);
  html = setMeta(html, 'property', 'og:url', url);
  html = setMeta(html, 'property', 'og:title', fullTitle);
  html = setMeta(html, 'property', 'og:description', description);
  html = setMeta(html, 'property', 'twitter:url', url);
  html = setMeta(html, 'property', 'twitter:title', fullTitle);
  html = setMeta(html, 'property', 'twitter:description', description);
  writeFileSync(`dist/${path}.html`, html);
}

console.log(`route-pages: wrote ${Object.keys(pages).length} page files`);
