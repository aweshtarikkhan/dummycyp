import type { Metadata } from "next";
import { investmentPlans } from "@/data/investmentPlans";
import PlanCard from "@/components/comparison/PlanCard";
import FAQ from "@/components/sections/FAQ";
import CTABanner from "@/components/sections/CTABanner";
import CategoryHeroCTA from "@/components/enquiry/CategoryHeroCTA";

export const metadata: Metadata = {
  title: "Investment Plans — Compare ULIPs & Guaranteed Return Plans",
  description:
    "Compare ULIPs, endowment, guaranteed return & pension plans. Tax-free returns under 80C & 10(10D). Start investing from ₹2,000/month.",
};

export default function InvestmentPage() {
  const sorted = [...investmentPlans].sort((a, b) => b.rating - a.rating);

  return (
    <>
      <div className="bg-gradient-to-r from-brand-900 to-brand-700 text-white py-10">
        <div className="mx-auto max-w-7xl px-4">
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">Investment Plans</h1>
          <p className="text-blue-200 max-w-2xl">
            Grow your wealth with market-linked ULIPs or guaranteed return plans. Compare {investmentPlans.length}+ investment-linked insurance plans.
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm">
            <span className="bg-white/10 rounded-full px-3 py-1">✓ Tax benefit under 80C</span>
            <span className="bg-white/10 rounded-full px-3 py-1">✓ From ₹2,000/month</span>
            <span className="bg-white/10 rounded-full px-3 py-1">✓ Tax-free maturity 10(10D)</span>
          </div>
          <div className="mt-5">
            <CategoryHeroCTA insuranceType="Investment Plans" label="Explore Investment Plans" />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="flex items-center justify-between mb-6">
          <p className="text-neutral-600 text-sm">{sorted.length} plans found</p>
          <p className="text-xs text-neutral-400">Sorted by rating</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {sorted.map((plan) => (
            <PlanCard key={plan.id} plan={plan} categoryBase="investment" />
          ))}
        </div>
      </div>

      <FAQ category="investment" title="Investment Plan FAQs" />
      <CTABanner />
    </>
  );
}
