import type { Faq } from "@/types";

export const faqs: Faq[] = [
  // General
  { id: "g-1", category: "general", question: "What is CheckYourPremium?", answer: "CheckYourPremium is an IRDAI-licensed insurance web aggregator that helps you compare plans from 20+ top insurers and find the best insurance at the lowest premium." },
  { id: "g-2", category: "general", question: "Is it free to use CheckYourPremium?", answer: "Yes, completely free. You compare, choose, and buy without any additional charge. We earn a commission from insurers, which does not affect your premium." },
  { id: "g-3", category: "general", question: "Are the premiums shown accurate?", answer: "The premiums shown are indicative based on a sample profile. Your actual premium depends on age, health, location, and insurer underwriting. Always check the final quote from the insurer before purchase." },
  { id: "g-4", category: "general", question: "Can I buy insurance directly here?", answer: "You can initiate a quote and will be connected with the insurer or our licensed advisors to complete the purchase securely." },
  { id: "g-5", category: "general", question: "Is my personal data safe?", answer: "Yes. We share data only with the insurer you choose and adhere to IRDAI regulations and our Privacy Policy." },
  { id: "g-6", category: "general", question: "How can I contact support?", answer: "Call us on our helpline or reach us via WhatsApp. Our advisors are available Mon-Sat 9am–8pm." },

  // Health
  { id: "h-1", category: "health", question: "What is a pre-existing disease waiting period?", answer: "It's the period after buying the policy during which claims for pre-existing conditions (like diabetes, hypertension) are not payable. It typically ranges from 1–4 years." },
  { id: "h-2", category: "health", question: "What is a cashless claim?", answer: "You get treated at an insurer's network hospital and the bill is settled directly between the hospital and insurer — you only pay non-covered items." },
  { id: "h-3", category: "health", question: "What does 'restore benefit' mean?", answer: "If your sum insured is exhausted during the policy year, restore benefit automatically reinstates it (often unlimited times) for unrelated illnesses or injuries." },
  { id: "h-4", category: "health", question: "Can I cover my parents under a family floater?", answer: "Yes, though many plans cap the eldest member's age. For senior parents, a separate dedicated senior plan is usually more cost-effective." },
  { id: "h-5", category: "health", question: "What is co-pay in health insurance?", answer: "Co-pay is a fixed percentage of the claim you pay from your pocket. A 10% co-pay on a ₹1 lakh claim means you pay ₹10,000 and the insurer pays ₹90,000." },
  { id: "h-6", category: "health", question: "Does health insurance cover OPD?", answer: "Standard plans cover in-patient (hospitalisation ≥24 hrs) and day care. Some premium plans offer OPD as an add-on." },
  { id: "h-7", category: "health", question: "What is a no-claim bonus?", answer: "If you don't make a claim in a policy year, insurers reward you with an increased sum insured (5–50% depending on plan) at renewal at no extra cost." },

  // Car
  { id: "c-1", category: "car", question: "Is car insurance mandatory in India?", answer: "Yes. A minimum third-party (TP) liability policy is mandatory under the Motor Vehicles Act. Comprehensive insurance is optional but strongly recommended." },
  { id: "c-2", category: "car", question: "What is IDV in car insurance?", answer: "Insured Declared Value (IDV) is the current market value of your car, which is the maximum your insurer will pay in case of total loss or theft." },
  { id: "c-3", category: "car", question: "What is a No Claim Bonus (NCB)?", answer: "NCB is a discount of 20–50% on the own-damage premium for every claim-free year. It can be accumulated up to 50% and is transferable to a new insurer." },
  { id: "c-4", category: "car", question: "What is zero depreciation cover?", answer: "Without it, the insurer deducts depreciation on parts replaced. Zero dep add-on removes this deduction so you get the full cost of parts reimbursed." },
  { id: "c-5", category: "car", question: "What is own-damage vs third-party insurance?", answer: "Third-party covers damage/injury to others. Own-damage covers your car. A comprehensive policy bundles both." },
  { id: "c-6", category: "car", question: "What is a cashless garage?", answer: "Authorised garages where your insurer has a tie-up. Repairs are settled directly with the garage — you only pay applicable deductibles." },

  // Term
  { id: "t-1", category: "term", question: "What is term insurance?", answer: "Pure protection life insurance that pays your nominee a lump sum if you pass away during the policy term. It has no maturity or investment component, keeping premiums very low." },
  { id: "t-2", category: "term", question: "How much cover should I take?", answer: "A general rule is 10–15× your annual income. Also factor in outstanding loans, children's education, and spouse's income needs." },
  { id: "t-3", category: "term", question: "What is the claim settlement ratio?", answer: "The percentage of claims an insurer paid vs total claims received in a year. Higher is better — opt for insurers with CSR above 97%." },
  { id: "t-4", category: "term", question: "Can I buy term insurance online?", answer: "Yes, and online plans are 30–40% cheaper than offline as they skip agent commissions and are digitally underwritten." },
  { id: "t-5", category: "term", question: "What is return-of-premium (ROP)?", answer: "An ROP rider returns all premiums at the end of the policy term if you survive. Premiums are higher (~2×) than plain term, but you get money back." },
  { id: "t-6", category: "term", question: "Are term insurance premiums tax-deductible?", answer: "Yes. Premiums up to ₹1.5 lakh/year qualify for deduction under Section 80C. The death benefit is fully tax-free under Section 10(10D)." },

  // Investment
  { id: "i-1", category: "investment", question: "What is a ULIP?", answer: "Unit Linked Insurance Plan — part of the premium buys life cover and the rest is invested in equity/debt funds of your choice. Returns are market-linked." },
  { id: "i-2", category: "investment", question: "How are investment plans different from mutual funds?", answer: "Investment plans (ULIPs, endowment) include a life cover component and offer tax benefits under 80C/10-10D. Mutual funds provide purer investment returns with no insurance." },
  { id: "i-3", category: "investment", question: "What is the lock-in period for ULIPs?", answer: "5 years as mandated by IRDAI. Partial withdrawals are allowed after the lock-in period." },
  { id: "i-4", category: "investment", question: "What is Section 80C benefit?", answer: "Premiums paid for life insurance plans up to ₹1.5 lakh/year qualify for deduction under Section 80C, reducing your taxable income." },
  { id: "i-5", category: "investment", question: "Are maturity proceeds tax-free?", answer: "For life insurance plans where the premium does not exceed 10% of the sum assured, maturity proceeds are tax-free under Section 10(10D)." },
  { id: "i-6", category: "investment", question: "What is a guaranteed return plan?", answer: "A plan where the insurer promises a fixed, pre-specified return regardless of market conditions. Lower upside than ULIPs but zero market risk." },
];
