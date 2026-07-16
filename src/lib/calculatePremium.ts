// All figures are illustrative. Real premiums depend on insurer underwriting.

export function calcHealthPremium(age: number, sumInsuredLakh: number, hasPreExisting: boolean): number {
  const base = 200 + age * 18 + sumInsuredLakh * 60;
  return Math.round((hasPreExisting ? base * 1.3 : base) / 12) * 12;
}

export function calcCarPremium(idv: number, age: number, noClaim: boolean): number {
  const rate = age <= 1 ? 0.035 : age <= 3 ? 0.028 : 0.023;
  const base = idv * rate + 2400; // TP premium
  return Math.round(noClaim ? base * 0.8 : base);
}

export function calcTermPremium(ageYears: number, coverLakh: number, termYears: number, smoker: boolean): number {
  const base = (ageYears * 0.8 + termYears * 0.3 + coverLakh * 0.05) * 80;
  return Math.round((smoker ? base * 1.5 : base) / 12) * 12;
}

export function calcInvestmentPremium(monthlyPremium: number, horizonYears: number, rate: number): number {
  // FV of annuity
  const r = rate / 12 / 100;
  const n = horizonYears * 12;
  return Math.round(monthlyPremium * ((Math.pow(1 + r, n) - 1) / r) * (1 + r));
}
