import type { Metadata } from "next";
import { termPlans } from "@/data/termPlans";
import PlanCard from "@/components/comparison/PlanCard";
import FAQ from "@/components/sections/FAQ";
import CTABanner from "@/components/sections/CTABanner";
import CategoryHeroCTA from "@/components/enquiry/CategoryHeroCTA";

export const metadata: Metadata = {
  title: "Term Life Insurance Plans — Compare Best Term Plans",
  description:
    "Compare term insurance from Max Life, HDFC Life, SBI Life & more. Get ₹1 crore cover starting ₹732/month. 99.5% claim settlement ratio.",
};

export default function TermInsurancePage() {
  const sorted = [...termPlans].sort((a, b) => b.claimRatio - a.claimRatio);

  return (
    <>
      <div className="bg-gradient-to-r from-brand-900 to-brand-700 text-white py-10">
        <div className="mx-auto max-w-7xl px-4">
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">Term Life Insurance Plans</h1>
          <p className="text-blue-200 max-w-2xl">
            Secure your family&apos;s future with pure term life cover. Compare {termPlans.length}+ plans with highest claim settlement ratios.
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm">
            <span className="bg-white/10 rounded-full px-3 py-1">✓ ₹1 Cr cover from ₹732/mo</span>
            <span className="bg-white/10 rounded-full px-3 py-1">✓ Up to 99.5% claim ratio</span>
            <span className="bg-white/10 rounded-full px-3 py-1">✓ 3 payout options</span>
          </div>
          <div className="mt-5">
            <CategoryHeroCTA insuranceType="Term Life Insurance" label="Get Free Term Quote" />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="flex items-center justify-between mb-6">
          <p className="text-neutral-600 text-sm">{sorted.length} plans found</p>
          <p className="text-xs text-neutral-400">Sorted by claim ratio</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {sorted.map((plan) => (
            <PlanCard key={plan.id} plan={plan} categoryBase="term-insurance" />
          ))}
        </div>
      </div>

      <FAQ category="term" title="Term Insurance FAQs" />
      <CTABanner />
    </>
  );
}
