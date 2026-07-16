"use client";

import { useState, useMemo } from "react";
import RangeSlider from "@/components/ui/RangeSlider";
import { m } from "framer-motion";
import { cn } from "@/lib/cn";
import { EASE_OUT } from "@/lib/motion";
import EnquiryButton from "@/components/enquiry/EnquiryButton";

const ranges = [
  { label: "Underweight", min: 0, max: 18.5, color: "bg-blue-400", text: "text-blue-700 bg-blue-50 border-blue-200" },
  { label: "Normal", min: 18.5, max: 25, color: "bg-success-600", text: "text-success-600 bg-success-100 border-success-100" },
  { label: "Overweight", min: 25, max: 30, color: "bg-amber-500", text: "text-amber-700 bg-amber-50 border-amber-200" },
  { label: "Obese", min: 30, max: 100, color: "bg-danger-600", text: "text-danger-600 bg-danger-100 border-danger-100" },
];

function getRange(bmi: number) {
  return ranges.find((r) => bmi >= r.min && bmi < r.max) ?? ranges[ranges.length - 1];
}

export default function BMICalculatorClient() {
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(70);
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");

  const bmi = useMemo(() => {
    const h = unit === "metric" ? height / 100 : height * 0.0254;
    const w = unit === "metric" ? weight : weight * 0.453592;
    return w / (h * h);
  }, [height, weight, unit]);

  const range = getRange(bmi);
  const idealMin = unit === "metric" ? (18.5 * (height / 100) ** 2).toFixed(1) : (18.5 * (height * 0.0254) ** 2 / 0.453592).toFixed(1);
  const idealMax = unit === "metric" ? (24.9 * (height / 100) ** 2).toFixed(1) : (24.9 * (height * 0.0254) ** 2 / 0.453592).toFixed(1);
  const pct = Math.min(Math.max(((bmi - 10) / (40 - 10)) * 100, 0), 100);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 space-y-6">
        <div className="flex gap-2">
          {(["metric", "imperial"] as const).map((u) => (
            <button key={u} onClick={() => setUnit(u)}
              className={cn("flex-1 rounded-lg py-2 text-sm font-medium transition-colors border",
                unit === u ? "border-brand-700 bg-brand-50 text-brand-700" : "border-neutral-200 text-neutral-600")}>
              {u === "metric" ? "Metric (cm / kg)" : "Imperial (in / lbs)"}
            </button>
          ))}
        </div>
        <RangeSlider label={`Height (${unit === "metric" ? "cm" : "inches"})`}
          value={height} min={unit === "metric" ? 100 : 40} max={unit === "metric" ? 250 : 100}
          unit={unit === "metric" ? " cm" : " in"} onChange={setHeight} />
        <RangeSlider label={`Weight (${unit === "metric" ? "kg" : "lbs"})`}
          value={weight} min={unit === "metric" ? 20 : 45} max={unit === "metric" ? 200 : 440}
          unit={unit === "metric" ? " kg" : " lbs"} onChange={setWeight} />
      </div>

      <div className="space-y-5">
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 text-center">
          <p className="text-sm text-neutral-500 mb-2">Your BMI</p>
          <p className="font-display text-6xl font-bold text-neutral-900 mb-3">{bmi.toFixed(1)}</p>
          <span className={cn("inline-block rounded-full border px-4 py-1.5 text-sm font-bold", range.text)}>
            {range.label}
          </span>

          {/* Scale */}
          <div className="mt-6">
            <div className="relative h-4 rounded-full overflow-hidden flex">
              <div className="w-[28.6%] bg-blue-400" />
              <div className="w-[20%] bg-success-600" />
              <div className="w-[14.3%] bg-amber-500" />
              <div className="flex-1 bg-danger-600" />
            </div>
            <div className="relative h-4 mt-1">
              <m.div
                className="absolute -top-5 w-3 h-3 rounded-full bg-neutral-900 border-2 border-white shadow-md"
                animate={{ left: `calc(${pct}% - 6px)` }}
                transition={{ ease: EASE_OUT, duration: 0.5 }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-neutral-400 mt-1">
              <span>10</span><span>18.5</span><span>25</span><span>30</span><span>40+</span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-brand-50 border border-brand-100 p-5">
          <p className="text-sm font-semibold text-neutral-800 mb-2">Your Ideal Weight Range</p>
          <p className="text-2xl font-bold text-brand-700">{idealMin} – {idealMax} {unit === "metric" ? "kg" : "lbs"}</p>
          <p className="text-xs text-neutral-500 mt-1">Based on BMI 18.5–24.9 for your height</p>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-5">
          <h3 className="font-semibold text-neutral-800 text-sm mb-3">BMI Classification</h3>
          <div className="space-y-2">
            {ranges.map((r) => (
              <div key={r.label} className={cn("flex items-center justify-between rounded-lg px-3 py-2 text-sm border", range.label === r.label ? r.text : "bg-neutral-50 border-neutral-100 text-neutral-600")}>
                <span className="font-medium">{r.label}</span>
                <span className="text-xs">{r.min} – {r.max < 100 ? r.max : "40+"}</span>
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
