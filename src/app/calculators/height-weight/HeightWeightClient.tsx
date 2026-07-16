"use client";

import { useState, useMemo } from "react";
import RangeSlider from "@/components/ui/RangeSlider";
import { cn } from "@/lib/cn";
import EnquiryButton from "@/components/enquiry/EnquiryButton";

export default function HeightWeightClient() {
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(70);
  const [gender, setGender] = useState<"male" | "female">("male");

  const results = useMemo(() => {
    const h = height; // cm
    const hIn = h / 2.54;
    const over5ft = Math.max(0, hIn - 60);

    // Devine formula (kg)
    const divine = gender === "male" ? 50 + 2.3 * over5ft : 45.5 + 2.3 * over5ft;
    // Robinson formula
    const robinson = gender === "male" ? 52 + 1.9 * over5ft : 49 + 1.7 * over5ft;
    // Miller formula
    const miller = gender === "male" ? 56.2 + 1.41 * over5ft : 53.1 + 1.36 * over5ft;
    // BMI-based range
    const hM = h / 100;
    const bmiMin = 18.5 * hM * hM;
    const bmiMax = 24.9 * hM * hM;

    const bmi = weight / (hM * hM);
    const diff = weight - robinson;

    return { divine, robinson, miller, bmiMin, bmiMax, bmi, diff };
  }, [height, weight, gender]);

  const status = results.diff > 5 ? "overweight" : results.diff < -5 ? "underweight" : "ideal";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 space-y-5">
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
        <RangeSlider label="Height (cm)" value={height} min={120} max={220} unit=" cm" onChange={setHeight} />
        <RangeSlider label="Current Weight (kg)" value={weight} min={30} max={200} unit=" kg" onChange={setWeight} />
      </div>

      <div className="space-y-5">
        <div className={cn("rounded-2xl border p-6 text-center",
          status === "ideal" ? "border-success-100 bg-success-100/40" :
          status === "overweight" ? "border-amber-200 bg-amber-50" : "border-blue-200 bg-blue-50")}>
          <p className="text-sm text-neutral-600 mb-1">Your Current BMI</p>
          <p className="font-display text-4xl font-bold text-neutral-900 mb-2">{results.bmi.toFixed(1)}</p>
          <span className={cn("inline-block rounded-full px-4 py-1.5 text-sm font-bold border",
            status === "ideal" ? "text-success-600 bg-success-100 border-success-200" :
            status === "overweight" ? "text-amber-700 bg-amber-100 border-amber-200" :
            "text-blue-700 bg-blue-100 border-blue-200")}>
            {status === "ideal" ? "✓ Ideal Weight" : status === "overweight" ? `⚠ ${results.diff.toFixed(1)} kg overweight` : `⬇ ${Math.abs(results.diff).toFixed(1)} kg underweight`}
          </span>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-5">
          <h3 className="font-semibold text-neutral-800 mb-1 text-sm">Ideal Weight Range</h3>
          <p className="text-xs text-neutral-400 mb-4">BMI 18.5–24.9 for your height ({height}cm)</p>
          <div className="flex items-center justify-between mb-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-brand-700">{results.bmiMin.toFixed(1)}</p>
              <p className="text-xs text-neutral-500">Min (kg)</p>
            </div>
            <div className="flex-1 mx-4 h-2 rounded-full bg-gradient-to-r from-blue-400 via-success-600 to-amber-400" />
            <div className="text-center">
              <p className="text-2xl font-bold text-brand-700">{results.bmiMax.toFixed(1)}</p>
              <p className="text-xs text-neutral-500">Max (kg)</p>
            </div>
          </div>

          <h3 className="font-semibold text-neutral-800 mb-3 text-sm border-t pt-3">Formula-wise Ideal Weight</h3>
          <div className="space-y-2">
            {[
              { label: "Devine Formula", value: results.divine, sub: "Most widely used" },
              { label: "Robinson Formula", value: results.robinson, sub: "Modified Devine" },
              { label: "Miller Formula", value: results.miller, sub: "Gentler for tall individuals" },
            ].map((f) => (
              <div key={f.label} className="flex items-center justify-between rounded-lg bg-neutral-50 border border-neutral-200 px-4 py-2.5">
                <div>
                  <p className="text-sm font-medium text-neutral-800">{f.label}</p>
                  <p className="text-xs text-neutral-400">{f.sub}</p>
                </div>
                <p className="text-sm font-bold text-neutral-900">{f.value.toFixed(1)} kg</p>
              </div>
            ))}
          </div>
        </div>

        <EnquiryButton insuranceType="Health Insurance" variant="primary" className="w-full justify-center">
          
        </EnquiryButton>
      </div>
    </div>
  );
}
