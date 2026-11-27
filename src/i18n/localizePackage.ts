import type { Package } from '@api/types/pricing';
import type { LanguageCode } from './languages';

// Returns a copy of the package with its customer-facing text in `lang`,
// using Package.translations from the API. Missing fields stay English.
// Codes, prices and policies are never translated. Use the ORIGINAL package
// for analytics/checkout so tracking names stay consistent.
export const localizePackage = (pkg: Package, lang: LanguageCode): Package => {
  if (lang === 'en') return pkg;
  const tr = pkg.translations?.[lang];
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
