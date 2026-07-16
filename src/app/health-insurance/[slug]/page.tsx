import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { healthPlans } from "@/data/healthPlans";
import { getInsurer } from "@/data/insurers";
import { formatINR } from "@/lib/formatCurrency";
import FAQ from "@/components/sections/FAQ";
import CTABanner from "@/components/sections/CTABanner";
import Badge from "@/components/ui/Badge";
import Link from "next/link";
import GetPlanButton from "@/components/enquiry/GetPlanButton";
import { siteConfig } from "@/lib/siteConfig";

export function generateStaticParams() {
  return healthPlans.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const plan = healthPlans.find((p) => p.slug === slug);
  if (!plan) return {};
  const insurer = getInsurer(plan.insurerId);
  return {
    title: `${plan.name} by ${insurer?.name} — Health Insurance`,
    description: `Review ${plan.name}: ₹${plan.sumInsured}L sum insured, ${plan.cashlessHospitals.toLocaleString()} cashless hospitals, ${plan.preExistingWaitingYears}-yr PED wait. Premium from ${formatINR(plan.monthlyPremium)}/mo.`,
  };
}

export default async function HealthPlanDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const plan = healthPlans.find((p) => p.slug === slug);
  if (!plan) notFound();
  const insurer = getInsurer(plan.insurerId);

  const waLink = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(`Hi! I'm interested in ${plan.name} by ${insurer?.name}.`)}`;

  return (
    <>
      <div className="bg-neutral-50 border-b border-neutral-200 py-3">
        <div className="mx-auto max-w-7xl px-4 flex items-center gap-2 text-sm text-neutral-500">
          <Link href="/" className="hover:text-brand-700">Home</Link>
          <span>/</span>
          <Link href="/health-insurance" className="hover:text-brand-700">Health Insurance</Link>
          <span>/</span>
          <span className="text-neutral-800">{plan.name}</span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 rounded-xl bg-brand-50 border border-brand-100 flex items-center justify-center shrink-0">
                  <span className="text-xs font-bold text-brand-700">{insurer?.name.slice(0, 4).toUpperCase()}</span>
                </div>
                <div>
                  <p className="text-sm text-neutral-500">{insurer?.name}</p>
                  <h1 className="font-display text-2xl font-bold text-neutral-900">{plan.name}</h1>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-sm text-amber-500">★ {plan.rating}</span>
                    <span className="text-sm text-neutral-400">({plan.reviewCount.toLocaleString("en-IN")} reviews)</span>
                    {plan.isBestSeller && <Badge variant="warning">Best Seller</Badge>}
                    {plan.isRecommended && <Badge variant="success">Recommended</Badge>}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {plan.highlights.map((h) => (
                  <span key={h} className="rounded-full bg-brand-50 text-brand-700 border border-brand-100 px-3 py-1 text-xs font-medium">{h}</span>
                ))}
              </div>
            </div>

            {/* Key details */}
            <div className="rounded-xl border border-neutral-200 overflow-hidden">
              <div className="bg-neutral-50 px-5 py-3 border-b border-neutral-200">
                <h2 className="font-semibold text-neutral-900">Plan Details</h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-0 divide-x divide-y divide-neutral-200">
                {[
                  { label: "Sum Insured", value: `₹${plan.sumInsured} Lakh` },
                  { label: "Room Rent", value: plan.roomRent.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase()) },
                  { label: "PED Wait", value: `${plan.preExistingWaitingYears} Year(s)` },
                  { label: "Cashless Hospitals", value: plan.cashlessHospitals.toLocaleString("en-IN") },
                  { label: "Co-pay", value: plan.copayPercent === 0 ? "None" : `${plan.copayPercent}%` },
                  { label: "Day Care Procs", value: plan.dayCareProcs.toString() },
                  { label: "Maternity", value: plan.maternity ? "Covered" : "Not Covered" },
                  { label: "Critical Illness", value: plan.criticalIllness ? "Covered" : "Not Covered" },
                  { label: "Restore Benefit", value: plan.restoreBenefit ? "Yes" : "No" },
                ].map((row) => (
                  <div key={row.label} className="px-4 py-3">
                    <p className="text-xs text-neutral-500 mb-0.5">{row.label}</p>
                    <p className="text-sm font-semibold text-neutral-900">{row.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Inclusions / Exclusions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-xl border border-success-100 bg-success-100/30 p-5">
                <h3 className="font-semibold text-neutral-900 mb-3 flex items-center gap-2">
                  <span className="text-success-600">✓</span> What&apos;s Covered
                </h3>
                <ul className="space-y-2">
                  {plan.inclusions.map((i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-neutral-700">
                      <span className="text-success-600 mt-0.5 shrink-0">✓</span> {i}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-danger-100 bg-danger-100/30 p-5">
                <h3 className="font-semibold text-neutral-900 mb-3 flex items-center gap-2">
                  <span className="text-danger-600">✗</span> What&apos;s Not Covered
                </h3>
                <ul className="space-y-2">
                  {plan.exclusions.map((e) => (
                    <li key={e} className="flex items-start gap-2 text-sm text-neutral-700">
                      <span className="text-danger-600 mt-0.5 shrink-0">✗</span> {e}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Sticky sidebar */}
          <div className="lg:sticky lg:top-24 h-fit space-y-4">
            <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-md">
              <p className="text-sm text-neutral-500 mb-1">Starting Premium</p>
              <p className="font-display text-3xl font-bold text-neutral-900 mb-0.5">{formatINR(plan.monthlyPremium)}</p>
              <p className="text-sm text-neutral-500 mb-5">/month &nbsp;({formatINR(plan.annualPremium)}/year)</p>
              <GetPlanButton
                insuranceType="Health Insurance"
                planName={plan.name}
                insurerName={insurer?.name}
                className="mb-3"
              >
                Get This Plan
              </GetPlanButton>
              <Link
                href="/health-insurance"
                className="block w-full rounded-lg border border-neutral-300 py-2.5 text-center text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition-colors"
              >
                ← Back to all plans
              </Link>
            </div>
            <div className="rounded-xl bg-amber-50 border border-amber-100 p-4 text-xs text-amber-800">
              {siteConfig.disclaimer}
            </div>
          </div>
        </div>
      </div>

      <FAQ category="health" title="Health Insurance FAQs" limit={4} />
      <CTABanner />
    </>
  );
}
