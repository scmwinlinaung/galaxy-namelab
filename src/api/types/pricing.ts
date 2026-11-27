export interface Package {
  _id: string;
  categoryCode: string;
  categoryName: string;
  path: {
    code: string;
    name: string;
    description: string;
  };
  plan: {
    code: string;
    name: string;
    isPopular: boolean;
  };
  price: {
    amount: number;
    currency: string;
    discountPercentage?: number;
    originalAmount?: number;
  };
  deliverables: {
    generatedNames: number;
  };
  submissionPolicy: {
    totalSubmissions?: number | string;
    maxNamesPerSubmission?: number | string;
    submissionFormat?: string;
    submissionWindowDays?: number;
  };
  expectedOutcome: string;
  description: string;
  // Optional per-language text, keyed by language code (th, zh-CN, zh-TW, vi, ko, ja).
  // Any field missing for a language falls back to the English value above.
  translations?: Record<string, PackageTranslation>;
  displayOrder: number;
  active: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface PackageTranslation {
  categoryName?: string;
  path?: { name?: string; description?: string };
  plan?: { name?: string };
  expectedOutcome?: string;
  description?: string;
}

export enum PackageCategory {
  BUSINESS_NAMING_SOLUTIONS = 'Business Naming Solutions',
  PERSONAL_NICKNAME_SOLUTIONS = 'Personal & Nickname Solutions'
}

export type PackagePath = 'The Signature Series' | 'The Cosmic Validator Series' | '';