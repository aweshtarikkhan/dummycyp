import type { Metadata } from "next";
import { healthPlans } from "@/data/healthPlans";
import PlanCard from "@/components/comparison/PlanCard";
import FAQ from "@/components/sections/FAQ";
import CTABanner from "@/components/sections/CTABanner";
import CategoryHeroCTA from "@/components/enquiry/CategoryHeroCTA";

export const metadata: Metadata = {
  title: "Health Insurance Plans — Compare Best Health Plans",
  description:
    "Compare health insurance plans from Star Health, HDFC ERGO, Niva Bupa & more. Find the best cover starting ₹892/month. IRDAI licensed.",
};

export default function HealthInsurancePage() {
  const sorted = [...healthPlans].sort((a, b) => b.rating - a.rating);

  return (
    <>
      {/* Hero band */}
      <div className="bg-gradient-to-r from-brand-900 to-brand-700 text-white py-10">
        <div className="mx-auto max-w-7xl px-4">
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">Health Insurance Plans</h1>
          <p className="text-blue-200 max-w-2xl">
            Compare {healthPlans.length}+ health insurance plans from India&apos;s top insurers. Cashless hospitalisation, restore benefits &amp; more.
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm items-center">
            <span className="bg-white/10 rounded-full px-3 py-1">✓ 14,000+ cashless hospitals</span>
            <span className="bg-white/10 rounded-full px-3 py-1">✓ Starting ₹892/month</span>
            <span className="bg-white/10 rounded-full px-3 py-1">✓ No medical tests up to 45 yrs</span>
          </div>
          <div className="mt-5">
            <CategoryHeroCTA insuranceType="Health Insurance" label="Get Free Health Quote" />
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
            <PlanCard key={plan.id} plan={plan} categoryBase="health-insurance" />
          ))}
        </div>
      </div>

      <FAQ category="health" title="Health Insurance FAQs" />
      <CTABanner />
    </>
  );
}
