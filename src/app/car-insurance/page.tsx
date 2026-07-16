import type { Metadata } from "next";
import { carPlans } from "@/data/carPlans";
import PlanCard from "@/components/comparison/PlanCard";
import FAQ from "@/components/sections/FAQ";
import CTABanner from "@/components/sections/CTABanner";
import CategoryHeroCTA from "@/components/enquiry/CategoryHeroCTA";

export const metadata: Metadata = {
  title: "Car Insurance Plans — Compare Best Car Insurance",
  description:
    "Compare car insurance from HDFC ERGO, Bajaj Allianz, ICICI Lombard & more. Best comprehensive and third-party plans. Zero depreciation add-on available.",
};

export default function CarInsurancePage() {
  const sorted = [...carPlans].sort((a, b) => b.rating - a.rating);

  return (
    <>
      <div className="bg-gradient-to-r from-brand-900 to-brand-700 text-white py-10">
        <div className="mx-auto max-w-7xl px-4">
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">Car Insurance Plans</h1>
          <p className="text-blue-200 max-w-2xl">
            Renew or buy car insurance in 2 minutes. Compare {carPlans.length}+ plans with cashless garages, zero depreciation &amp; NCB benefits.
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm">
            <span className="bg-white/10 rounded-full px-3 py-1">✓ 10,000+ cashless garages</span>
            <span className="bg-white/10 rounded-full px-3 py-1">✓ Third-party from ₹2,400/yr</span>
            <span className="bg-white/10 rounded-full px-3 py-1">✓ NCB up to 50%</span>
          </div>
          <div className="mt-5">
            <CategoryHeroCTA insuranceType="Car Insurance" label="Get Free Car Quote" />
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
            <PlanCard key={plan.id} plan={plan} categoryBase="car-insurance" />
          ))}
        </div>
      </div>

      <FAQ category="car" title="Car Insurance FAQs" />
      <CTABanner />
    </>
  );
}
