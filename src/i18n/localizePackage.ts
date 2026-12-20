import type { Package } from '@api/types/pricing';
import type { LanguageCode } from './languages';

// The database has no Hong Kong package text: use the Taiwan text with the few
// words Hong Kong writes differently swapped.
const toHongKong = <T,>(tr: T): T =>
  JSON.parse(JSON.stringify(tr).replace(/菁英/g, '精英').replace(/清單/g, '名單'));

// Returns a copy of the package with its customer-facing text in `lang`,
// using Package.translations from the API. Missing fields stay English.
// Codes, prices and policies are never translated. Use the ORIGINAL package
// for analytics/checkout so tracking names stay consistent.
export const localizePackage = (pkg: Package, lang: LanguageCode): Package => {
  if (lang === 'en') return pkg;
  const taiwan = pkg.translations?.['zh-TW'];
  const tr = pkg.translations?.[lang] ?? (lang === 'zh-HK' && taiwan ? toHongKong(taiwan) : undefined);
  if (!tr) return pkg;
  return {
    ...pkg,
    categoryName: tr.categoryName || pkg.categoryName,
    path: {
      ...pkg.path,
      name: tr.path?.name || pkg.path?.name,
      description: tr.path?.description || pkg.path?.description,
    },
    plan: { ...pkg.plan, name: tr.plan?.name || pkg.plan?.name },
    expectedOutcome: tr.expectedOutcome || pkg.expectedOutcome,
    description: tr.description || pkg.description,
  };
};
