"use client";

import { useState, useMemo } from "react";
import RangeSlider from "@/components/ui/RangeSlider";
import { calcTermPremium } from "@/lib/calculatePremium";
import { formatINR } from "@/lib/formatCurrency";
import CountUp from "@/components/motion/CountUp";
import { cn } from "@/lib/cn";
import EnquiryButton from "@/components/enquiry/EnquiryButton";

export default function TermPremiumClient() {
  const [age, setAge] = useState(30);
  const [coverLakh, setCoverLakh] = useState(100);
  const [term, setTerm] = useState(30);
  const [smoker, setSmoker] = useState(false);
  const [gender, setGender] = useState<"male" | "female">("male");

  const annual = useMemo(() => {
    let p = calcTermPremium(age, coverLakh, term, smoker);
    if (gender === "female") p = Math.round(p * 0.85);
    return p;
  }, [age, coverLakh, term, smoker, gender]);

  const monthly = Math.round(annual / 12);

  const scenarios = [
    { cover: 50, label: "₹50L" },
    { cover: 100, label: "₹1 Cr" },
    { cover: 200, label: "₹2 Cr" },
  ].map((s) => ({
    ...s,
    premium: calcTermPremium(age, s.cover, term, smoker),
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 space-y-5">
        <h2 className="font-semibold text-neutral-900">Your Details</h2>
        <RangeSlider label="Age" value={age} min={18} max={55} unit=" yrs" onChange={setAge} />
        <RangeSlider label="Cover Amount" value={coverLakh} min={25} max={500} step={25}
          formatValue={(v) => v >= 100 ? `₹${v / 100} Cr` : `₹${v}L`} onChange={setCoverLakh} />
        <RangeSlider label="Policy Term" value={term} min={5} max={40} unit=" yrs" onChange={setTerm} />

        <div>
          <p className="text-sm font-medium text-neutral-700 mb-2">Gender</p>
          <div className="flex gap-2">
            {(["male", "female"] as const).map((g) => (
              <button key={g} onClick={() => setGender(g)}
                className={cn("flex-1 rounded-lg border-2 py-2 text-sm font-medium capitalize transition-colors",
                  gender === g ? "border-brand-700 bg-brand-50 text-brand-700" : "border-neutral-200 text-neutral-600")}>
                {g}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-medium text-neutral-700 mb-2">Smoker?</p>
          <div className="flex gap-2">
            {[{ v: false, l: "Non-smoker" }, { v: true, l: "Smoker" }].map((opt) => (
              <button key={opt.l} onClick={() => setSmoker(opt.v)}
                className={cn("flex-1 rounded-lg border-2 py-2 text-sm font-medium transition-colors",
                  smoker === opt.v ? "border-brand-700 bg-brand-50 text-brand-700" : "border-neutral-200 text-neutral-600")}>
                {opt.l}
              </button>
            ))}
          </div>
          {smoker && <p className="mt-2 text-xs text-amber-700 bg-amber-50 rounded-lg px-3 py-2">⚠️ Smoker premium is ~50% higher than non-smoker</p>}
        </div>
      </div>

      <div className="space-y-5">
        <div className="rounded-2xl border border-brand-200 bg-brand-50 p-6 text-center">
          <p className="text-sm text-neutral-600 mb-2">Estimated Premium</p>
          <div className="flex items-end justify-center gap-6 mb-3">
            <div>
              <p className="font-display text-5xl font-bold text-brand-700"><CountUp value={monthly} format={formatINR} start="value" /></p>
              <p className="text-sm text-neutral-500">/month</p>
            </div>
            <div className="text-neutral-300 text-xl mb-2">or</div>
            <div>
              <p className="font-display text-2xl font-bold text-neutral-700"><CountUp value={annual} format={formatINR} start="value" /></p>
              <p className="text-sm text-neutral-500">/year</p>
            </div>
          </div>
          <p className="text-xs text-neutral-400">
            {coverLakh >= 100 ? `₹${coverLakh / 100} Cr` : `₹${coverLakh}L`} cover · {term} yr policy · {gender} · {smoker ? "Smoker" : "Non-smoker"}
          </p>
        </div>

        {/* Cover comparison */}
        <div className="rounded-2xl border border-neutral-200 bg-white p-5">
          <h3 className="font-semibold text-neutral-800 mb-3 text-sm">Cover Amount Comparison (same profile)</h3>
          <div className="space-y-2">
            {scenarios.map((s) => (
              <div key={s.cover} className={cn("flex items-center justify-between rounded-lg px-4 py-2.5 border text-sm",
                s.cover === coverLakh ? "border-brand-300 bg-brand-50 font-semibold" : "border-neutral-200 bg-neutral-50")}>
                <span className={s.cover === coverLakh ? "text-brand-700" : "text-neutral-700"}>{s.label} cover</span>
                <span className={s.cover === coverLakh ? "text-brand-700" : "text-neutral-700"}>{formatINR(Math.round(s.premium / 12))}/mo</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-800">
          Premiums are indicative. Actual premium depends on insurer underwriting, medical history, and occupation. {gender === "female" && "Female premiums are ~15% lower due to higher life expectancy."}
        </div>

        <EnquiryButton insuranceType="Term Life Insurance" variant="primary" className="w-full justify-center py-3">
          Compare Real Premiums from 6+ Insurers →
        </EnquiryButton>
      </div>
    </div>
  );
}
