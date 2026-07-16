"use client";

import { useState, useMemo } from "react";
import RangeSlider from "@/components/ui/RangeSlider";
import { cn } from "@/lib/cn";
import EnquiryButton from "@/components/enquiry/EnquiryButton";

const activityLevels = [
  { key: "sedentary", label: "Sedentary", desc: "Little or no exercise", factor: 1.2 },
  { key: "light", label: "Lightly Active", desc: "Exercise 1–3 days/week", factor: 1.375 },
  { key: "moderate", label: "Moderately Active", desc: "Exercise 3–5 days/week", factor: 1.55 },
  { key: "active", label: "Very Active", desc: "Hard exercise 6–7 days/week", factor: 1.725 },
  { key: "extreme", label: "Extra Active", desc: "Very hard exercise, physical job", factor: 1.9 },
];

export default function CalorieClient() {
  const [age, setAge] = useState(30);
  const [weight, setWeight] = useState(70);
  const [height, setHeight] = useState(170);
  const [gender, setGender] = useState<"male" | "female">("male");
  const [activity, setActivity] = useState("moderate");

  const { bmr, tdee, goals } = useMemo(() => {
    // Mifflin-St Jeor
    const bmr = gender === "male"
      ? 10 * weight + 6.25 * height - 5 * age + 5
      : 10 * weight + 6.25 * height - 5 * age - 161;

    const factor = activityLevels.find((a) => a.key === activity)?.factor ?? 1.55;
    const tdee = bmr * factor;

    return {
      bmr,
      tdee,
      goals: [
        { label: "Extreme Weight Loss", cals: tdee - 1000, sub: "−1 kg/week (not recommended without supervision)" },
        { label: "Weight Loss", cals: tdee - 500, sub: "−0.5 kg/week" },
        { label: "Mild Weight Loss", cals: tdee - 250, sub: "−0.25 kg/week" },
        { label: "Maintain Weight", cals: tdee, sub: "Maintain current weight", highlight: true },
        { label: "Mild Weight Gain", cals: tdee + 250, sub: "+0.25 kg/week" },
        { label: "Weight Gain", cals: tdee + 500, sub: "+0.5 kg/week" },
      ],
    };
  }, [age, weight, height, gender, activity]);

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
        <RangeSlider label="Age" value={age} min={15} max={80} unit=" yrs" onChange={setAge} />
        <RangeSlider label="Weight (kg)" value={weight} min={30} max={200} unit=" kg" onChange={setWeight} />
        <RangeSlider label="Height (cm)" value={height} min={120} max={220} unit=" cm" onChange={setHeight} />

        <div>
          <p className="text-sm font-medium text-neutral-700 mb-2">Activity Level</p>
          <div className="space-y-2">
            {activityLevels.map((a) => (
              <button key={a.key} onClick={() => setActivity(a.key)}
                className={cn("w-full text-left rounded-lg border-2 px-3 py-2.5 transition-colors",
                  activity === a.key ? "border-brand-700 bg-brand-50" : "border-neutral-200 hover:border-neutral-300")}>
                <p className={cn("text-sm font-medium", activity === a.key ? "text-brand-700" : "text-neutral-800")}>{a.label}</p>
                <p className="text-xs text-neutral-400">{a.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-5">
        <div className="rounded-2xl border border-brand-200 bg-brand-50 p-6">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="text-center rounded-xl bg-white border border-brand-100 p-4">
              <p className="text-xs text-neutral-500 mb-1">BMR</p>
              <p className="font-bold text-neutral-900 text-xl">{Math.round(bmr)}</p>
              <p className="text-xs text-neutral-400">cal/day at rest</p>
            </div>
            <div className="text-center rounded-xl bg-brand-700 p-4">
              <p className="text-xs text-blue-200 mb-1">TDEE</p>
              <p className="font-bold text-white text-xl">{Math.round(tdee)}</p>
              <p className="text-xs text-blue-200">cal/day with activity</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-5">
          <h3 className="font-semibold text-neutral-800 mb-3 text-sm">Calories for Different Goals</h3>
          <div className="space-y-1.5">
            {goals.map((g) => (
              <div key={g.label} className={cn("flex items-center justify-between rounded-lg px-4 py-2.5 border text-sm",
                g.highlight ? "border-brand-300 bg-brand-50" : "border-neutral-200 bg-neutral-50")}>
                <div>
                  <p className={cn("font-medium", g.highlight ? "text-brand-700" : "text-neutral-800")}>{g.label}</p>
                  <p className="text-xs text-neutral-400">{g.sub}</p>
                </div>
                <p className={cn("font-bold", g.highlight ? "text-brand-700" : "text-neutral-800")}>{Math.round(g.cals)} cal</p>
              </div>
            ))}
          </div>
        </div>

        <EnquiryButton insuranceType="Health Insurance" variant="primary" className="w-full justify-center py-3">
          Protect Your Health with Insurance →
        </EnquiryButton>
      </div>
    </div>
  );
}
