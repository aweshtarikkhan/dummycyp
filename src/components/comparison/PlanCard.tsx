import Link from "next/link";
import Badge from "@/components/ui/Badge";
import { formatINR } from "@/lib/formatCurrency";
import { getInsurer } from "@/data/insurers";
import type { InsurancePlan } from "@/types";
import type { InsuranceType } from "@/components/enquiry/EnquiryContext";
import GetPlanButton from "@/components/enquiry/GetPlanButton";

interface PlanCardProps {
  plan: InsurancePlan;
  categoryBase: string;
}

const CATEGORY_TO_TYPE: Record<string, InsuranceType> = {
  health:     "Health Insurance",
  car:        "Car Insurance",
  term:       "Term Life Insurance",
  investment: "Investment Plans",
};

function PlanMeta({ plan }: { plan: InsurancePlan }) {
  if (plan.category === "health") {
    return (
      <div className="flex flex-wrap gap-3 text-xs text-neutral-600">
        <span>₹{plan.sumInsured}L sum insured</span>
        <span>•</span>
        <span>{plan.cashlessHospitals.toLocaleString("en-IN")} hospitals</span>
        <span>•</span>
        <span>{plan.preExistingWaitingYears}-yr PED wait</span>
      </div>
    );
  }
  if (plan.category === "car") {
    return (
      <div className="flex flex-wrap gap-3 text-xs text-neutral-600">
        <span className="capitalize">{plan.coverageType.replace(/-/g, " ")}</span>
        <span>•</span>
        <span>{plan.cashlessGarages.toLocaleString("en-IN")} garages</span>
        {plan.zeroDepreciation && <><span>•</span><span>Zero dep</span></>}
      </div>
    );
  }
  if (plan.category === "term") {
    return (
      <div className="flex flex-wrap gap-3 text-xs text-neutral-600">
        <span>₹{plan.coverAmount}L cover</span>
        <span>•</span>
        <span>{plan.policyTermYears}-yr term</span>
        <span>•</span>
        <span>{plan.claimRatio}% claim ratio</span>
      </div>
    );
  }
  if (plan.category === "investment") {
    return (
      <div className="flex flex-wrap gap-3 text-xs text-neutral-600">
        <span>{plan.type}</span>
        <span>•</span>
        <span>{plan.returnRangeMin}–{plan.returnRangeMax}% returns</span>
        <span>•</span>
        <span>{plan.lockInYears}-yr lock-in</span>
      </div>
    );
  }
  return null;
}

export default function PlanCard({ plan, categoryBase }: PlanCardProps) {
  const insurer = getInsurer(plan.insurerId);
  const insuranceType: InsuranceType = CATEGORY_TO_TYPE[plan.category] ?? "Other";

  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-5 hover:shadow-md transition-shadow flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-16 h-12 flex items-center shrink-0">
            {insurer?.logoPath ? (
              <img src={insurer.logoPath} alt={insurer.name} className="w-full h-full object-contain object-left" />
            ) : (
              <span className="text-[10px] font-bold text-brand-700 text-center leading-tight">
                {insurer?.name.slice(0, 4).toUpperCase()}
              </span>
            )}
          </div>
          <div>
            <p className="text-xs text-neutral-500">{insurer?.name}</p>
            <h3 className="font-semibold text-neutral-900 text-sm leading-snug">{plan.name}</h3>
            <div className="flex items-center gap-1 mt-0.5">
              <span className="text-amber-400 text-xs">★</span>
              <span className="text-xs text-neutral-600">{plan.rating} ({plan.reviewCount.toLocaleString("en-IN")})</span>
            </div>
          </div>
        </div>
        <div className="text-right shrink-0">
          <p className="text-lg font-bold text-neutral-900">{formatINR(plan.monthlyPremium || plan.annualPremium)}</p>
          <p className="text-xs text-neutral-500">{plan.monthlyPremium ? "/month" : "/year"}</p>
        </div>
      </div>

      <PlanMeta plan={plan} />

      <div className="my-4 flex flex-wrap gap-1.5">
        {plan.isBestSeller  && <Badge variant="warning">Best Seller</Badge>}
        {plan.isRecommended && <Badge variant="success">Recommended</Badge>}
        {plan.highlights.slice(0, 2).map((h) => (
          <Badge key={h} variant="default">{h}</Badge>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-2 mt-auto pt-1">
        <Link
          href={`/${categoryBase}/${plan.slug}`}
          className="flex-1 rounded-lg border border-brand-700 py-2 text-center text-sm font-semibold text-brand-700 hover:bg-brand-50 transition-colors"
        >
          View Details
        </Link>
        <GetPlanButton
          insuranceType={insuranceType}
          planName={plan.name}
          insurerName={insurer?.name}
          fullWidth={false}
          className="flex-1 py-2 rounded-lg text-sm"
        >
          Get Quote
        </GetPlanButton>
      </div>
    </div>
  );
}
