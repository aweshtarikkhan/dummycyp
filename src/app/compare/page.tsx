import type { Metadata } from "next";
import Link from "next/link";
import { healthPlans } from "@/data/healthPlans";
import { carPlans } from "@/data/carPlans";
import { termPlans } from "@/data/termPlans";
import { investmentPlans } from "@/data/investmentPlans";
import { getInsurer } from "@/data/insurers";
import { formatINR } from "@/lib/formatCurrency";
import type { InsurancePlan } from "@/types";

export const metadata: Metadata = {
  title: "Compare Insurance Plans Side-by-Side",
  description: "Compare up to 3 insurance plans side-by-side — health, car, term & investment. Find the best plan for your needs.",
};

function findPlan(slug: string): InsurancePlan | undefined {
  return (
    healthPlans.find((p) => p.slug === slug) ??
    carPlans.find((p) => p.slug === slug) ??
    termPlans.find((p) => p.slug === slug) ??
    investmentPlans.find((p) => p.slug === slug)
  );
}

function getCategoryBase(category: string): string {
  if (category === "health") return "health-insurance";
  if (category === "car") return "car-insurance";
  if (category === "term") return "term-insurance";
  return "investment";
}

function PlanColumn({ plan }: { plan: InsurancePlan }) {
  const insurer = getInsurer(plan.insurerId);
  const base = getCategoryBase(plan.category);
  const rows: { label: string; value: string }[] = [];

  if (plan.category === "health") {
    rows.push(
      { label: "Sum Insured", value: `₹${plan.sumInsured}L` },
      { label: "Room Rent", value: plan.roomRent.replace(/-/g, " ") },
      { label: "PED Waiting", value: `${plan.preExistingWaitingYears} year(s)` },
      { label: "Cashless Hospitals", value: plan.cashlessHospitals.toLocaleString("en-IN") },
      { label: "Co-pay", value: plan.copayPercent === 0 ? "None" : `${plan.copayPercent}%` },
      { label: "Restore Benefit", value: plan.restoreBenefit ? "Yes ✓" : "No" },
      { label: "Maternity", value: plan.maternity ? "Covered ✓" : "Not covered" },
    );
  } else if (plan.category === "car") {
    rows.push(
      { label: "Coverage Type", value: plan.coverageType.replace(/-/g, " ") },
      { label: "Cashless Garages", value: plan.cashlessGarages.toLocaleString("en-IN") },
      { label: "Zero Dep", value: plan.zeroDepreciation ? "Included ✓" : "Add-on" },
      { label: "NCB Protection", value: plan.ncbProtection ? "Available ✓" : "Not available" },
      { label: "Roadside Assist", value: plan.roadSideAssistance ? "Yes ✓" : "No" },
    );
  } else if (plan.category === "term") {
    rows.push(
      { label: "Cover Amount", value: `₹${plan.coverAmount}L` },
      { label: "Policy Term", value: `${plan.policyTermYears} years` },
      { label: "Claim Ratio", value: `${plan.claimRatio}%` },
      { label: "Terminal Illness", value: plan.terminalIllnessCover ? "Covered ✓" : "Not covered" },
      { label: "Disability Waiver", value: plan.premiumWaiverOnDisability ? "Yes ✓" : "No" },
      { label: "Return of Premium", value: plan.returnOfPremium ? "Yes ✓" : "No" },
    );
  } else if (plan.category === "investment") {
    rows.push(
      { label: "Plan Type", value: plan.type },
      { label: "Returns", value: `${plan.returnRangeMin}–${plan.returnRangeMax}%` },
      { label: "Lock-in", value: `${plan.lockInYears} years` },
      { label: "Tax Benefits", value: plan.taxBenefits.join(", ") },
      { label: "Guaranteed", value: plan.guaranteedReturn ? "Yes ✓" : "Market-linked" },
    );
  }

  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="bg-brand-50 border border-brand-100 rounded-t-xl p-4 text-center mb-px">
        <div className="w-12 h-12 rounded-lg bg-white border border-brand-200 flex items-center justify-center mx-auto mb-2">
          <span className="text-xs font-bold text-brand-700">{insurer?.name.slice(0, 4).toUpperCase()}</span>
        </div>
        <p className="text-xs text-neutral-500">{insurer?.name}</p>
        <p className="font-semibold text-neutral-900 text-sm">{plan.name}</p>
        <div className="mt-2">
          <p className="text-lg font-bold text-brand-700">{formatINR(plan.monthlyPremium || plan.annualPremium)}</p>
          <p className="text-xs text-neutral-500">{plan.monthlyPremium ? "/month" : "/year"}</p>
        </div>
      </div>

      {/* Rows */}
      {rows.map((row) => (
        <div key={row.label} className="border border-t-0 border-neutral-200 px-4 py-3">
          <p className="text-xs text-neutral-500 mb-0.5">{row.label}</p>
          <p className="text-sm font-medium text-neutral-900">{row.value}</p>
        </div>
      ))}

      {/* CTA */}
      <div className="border border-t-0 border-neutral-200 rounded-b-xl p-4">
        <Link href={`/${base}/${plan.slug}`}
          className="block w-full rounded-lg bg-brand-700 py-2.5 text-center text-sm font-semibold text-white hover:bg-brand-800 transition-colors">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default async function ComparePage({ searchParams }: { searchParams: Promise<{ compare?: string }> }) {
  const { compare } = await searchParams;
  const slugs = (compare ?? "").split(",").filter(Boolean).slice(0, 3);
  const plans = slugs.map(findPlan).filter(Boolean) as InsurancePlan[];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-neutral-900 mb-2">Compare Plans</h1>
        <p className="text-neutral-500">Comparing {plans.length} plan{plans.length !== 1 ? "s" : ""} side-by-side</p>
      </div>

      {plans.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-neutral-400 mb-6">No plans selected for comparison.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            {[
              { href: "/health-insurance", label: "Health Insurance" },
              { href: "/car-insurance", label: "Car Insurance" },
              { href: "/term-insurance", label: "Term Insurance" },
              { href: "/investment", label: "Investment Plans" },
            ].map((l) => (
              <Link key={l.href} href={l.href}
                className="rounded-btn border border-brand-700 px-4 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50 transition-colors">
                Browse {l.label}
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <div className={`grid gap-4 ${plans.length === 1 ? "max-w-sm" : plans.length === 2 ? "grid-cols-2 max-w-2xl" : "grid-cols-3"}`}>
          {plans.map((plan) => (
            <PlanColumn key={plan.id} plan={plan} />
          ))}
        </div>
      )}
    </div>
  );
}
