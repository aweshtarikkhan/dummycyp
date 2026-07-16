// ─── Insurance categories ─────────────────────────────────────────────────────
export type InsuranceCategory = "health" | "car" | "term" | "investment";

// ─── Insurer ──────────────────────────────────────────────────────────────────
export interface Insurer {
  id: string;
  name: string;
  slug: string;
  logoPath: string;
  claimSettlementRatio: number; // percentage, e.g. 97.5
  establishedYear: number;
  tagline?: string;
}

// ─── Plan base ────────────────────────────────────────────────────────────────
interface PlanBase {
  id: string;
  slug: string;
  name: string;
  insurerId: string;
  category: InsuranceCategory;
  monthlyPremium: number; // in INR, sample at base profile
  annualPremium: number;
  rating: number; // out of 5
  reviewCount: number;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  isBestSeller?: boolean;
  isRecommended?: boolean;
}

// ─── Health plan ──────────────────────────────────────────────────────────────
export interface HealthPlan extends PlanBase {
  category: "health";
  sumInsured: number; // in INR lakhs
  roomRent: "single-ac" | "single-non-ac" | "any" | "no-capping";
  preExistingWaitingYears: number;
  cashlessHospitals: number;
  copayPercent: number;
  maternity: boolean;
  criticalIllness: boolean;
  dayCareProcs: number;
  restoreBenefit: boolean;
}

// ─── Car plan ─────────────────────────────────────────────────────────────────
export interface CarPlan extends PlanBase {
  category: "car";
  coverageType: "third-party" | "comprehensive" | "own-damage";
  idvMin: number;
  idvMax: number;
  ownDamagePremium: number;
  thirdPartyPremium: number;
  cashlessGarages: number;
  ncbProtection: boolean;
  addOns: string[];
  zeroDepreciation: boolean;
  roadSideAssistance: boolean;
}

// ─── Term plan ────────────────────────────────────────────────────────────────
export interface TermPlan extends PlanBase {
  category: "term";
  coverAmount: number; // in INR lakhs
  policyTermYears: number;
  claimRatio: number; // percentage
  riders: string[];
  payoutOptions: ("lump-sum" | "monthly-income" | "increasing-income")[];
  terminalIllnessCover: boolean;
  premiumWaiverOnDisability: boolean;
  returnOfPremium: boolean;
}

// ─── Investment plan ──────────────────────────────────────────────────────────
export interface InvestmentPlan extends PlanBase {
  category: "investment";
  type: "ULIP" | "endowment" | "guaranteed-return" | "pension" | "child";
  returnRangeMin: number; // percentage p.a.
  returnRangeMax: number;
  lockInYears: number;
  taxBenefits: ("80C" | "10-10D" | "80D")[];
  minPremiumMonthly: number;
  guaranteedReturn: boolean;
  partialWithdrawal: boolean;
}

// ─── Discriminated union ──────────────────────────────────────────────────────
export type InsurancePlan = HealthPlan | CarPlan | TermPlan | InvestmentPlan;

// ─── Quote inputs ─────────────────────────────────────────────────────────────
export interface HealthQuoteInput {
  category: "health";
  coverFor: "self" | "self+spouse" | "family" | "parents";
  ages: number[];
  city: string;
  pincode: string;
  preExisting: string[];
  phone: string;
}

export interface CarQuoteInput {
  category: "car";
  isNew: boolean;
  registrationNumber?: string;
  make?: string;
  model?: string;
  variant?: string;
  year?: number;
  rtoCity?: string;
  claimedLastYear: boolean;
  phone: string;
}

export interface TermQuoteInput {
  category: "term";
  dob: string;
  gender: "male" | "female";
  smoker: boolean;
  annualIncome: number;
  coverAmount: number;
  policyTerm: number;
  phone: string;
}

export interface InvestmentQuoteInput {
  category: "investment";
  goal: "wealth" | "child" | "retirement" | "tax-saving";
  investmentHorizonYears: number;
  mode: "monthly" | "lumpsum";
  amount: number;
  riskAppetite: "low" | "medium" | "high";
  phone: string;
}

export type QuoteInput =
  | HealthQuoteInput
  | CarQuoteInput
  | TermQuoteInput
  | InvestmentQuoteInput;

// ─── FAQs ─────────────────────────────────────────────────────────────────────
export interface Faq {
  id: string;
  question: string;
  answer: string;
  category: InsuranceCategory | "general";
}

// ─── Nav ──────────────────────────────────────────────────────────────────────
export interface NavItem {
  label: string;
  href: string;
  icon?: string;
}
