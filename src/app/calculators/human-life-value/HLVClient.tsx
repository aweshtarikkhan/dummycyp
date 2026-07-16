"use client";

import { useState, useMemo } from "react";
import RangeSlider from "@/components/ui/RangeSlider";
import CountUp from "@/components/motion/CountUp";
import EnquiryButton from "@/components/enquiry/EnquiryButton";

function fmt(n: number) {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
  return `₹${Math.round(n).toLocaleString("en-IN")}`;
}

export default function HLVClient() {
  const [annualIncome, setAnnualIncome] = useState(800000);
  const [personalExpenses, setPersonalExpenses] = useState(200000);
  const [age, setAge] = useState(30);
  const [retirementAge, setRetirementAge] = useState(60);
  const [inflationRate, setInflationRate] = useState(6);
  const [discountRate, setDiscountRate] = useState(8);

  const { hlv, netIncome, workingYears } = useMemo(() => {
    const workingYears = Math.max(retirementAge - age, 1);
    const netIncome = annualIncome - personalExpenses;
    const g = inflationRate / 100; // income growth rate
    const r = discountRate / 100; // discount rate
    // PV of growing annuity: netIncome × [1 - ((1+g)/(1+r))^n] / (r - g)
    let hlv: number;
    if (Math.abs(r - g) < 0.0001) {
      hlv = netIncome * workingYears / (1 + r);
    } else {
      hlv = netIncome * (1 - Math.pow((1 + g) / (1 + r), workingYears)) / (r - g);
    }
    return { hlv: Math.max(0, hlv), netIncome, workingYears };
  }, [annualIncome, personalExpenses, age, retirementAge, inflationRate, discountRate]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 space-y-5">
        <h2 className="font-semibold text-neutral-900">Your Details</h2>
        <RangeSlider label="Annual Income" value={annualIncome} min={100000} max={10000000} step={100000} formatValue={fmt} onChange={setAnnualIncome} />
        <RangeSlider label="Personal Annual Expenses" value={personalExpenses} min={50000} max={5000000} step={50000} formatValue={fmt} onChange={setPersonalExpenses} />
        <RangeSlider label="Current Age" value={age} min={18} max={60} unit=" yrs" onChange={setAge} />
        <RangeSlider label="Retirement Age" value={retirementAge} min={50} max={70} unit=" yrs" onChange={setRetirementAge} />
        <RangeSlider label="Expected Income Growth Rate" value={inflationRate} min={2} max={15} unit="%" onChange={setInflationRate} />
        <RangeSlider label="Discount Rate" value={discountRate} min={4} max={15} unit="%" onChange={setDiscountRate} />
      </div>

      <div className="space-y-5">
        <div className="rounded-2xl border border-brand-200 bg-brand-50 p-6 text-center">
          <p className="text-sm text-neutral-600 mb-2">Your Human Life Value</p>
          <p className="font-display text-5xl font-bold text-brand-700 mb-2"><CountUp value={hlv} format={fmt} start="value" /></p>
          <p className="text-xs text-neutral-400">Present value of your future net earnings</p>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-5">
          <h3 className="font-semibold text-neutral-800 mb-4">HLV Summary</h3>
          <div className="space-y-3">
            {[
              { label: "Annual Income", value: fmt(annualIncome) },
              { label: "Personal Expenses (−)", value: fmt(personalExpenses) },
              { label: "Net Annual Contribution", value: fmt(netIncome) },
              { label: "Working Years Remaining", value: `${workingYears} years` },
              { label: "Income Growth Rate", value: `${inflationRate}% p.a.` },
              { label: "Discount Rate", value: `${discountRate}% p.a.` },
              { label: "Human Life Value (HLV)", value: fmt(hlv), bold: true },
            ].map((r) => (
              <div key={r.label} className="flex items-center justify-between border-b border-neutral-100 pb-2 last:border-0 last:pt-1">
                <p className={`text-sm ${r.bold ? "font-bold text-neutral-900" : "text-neutral-600"}`}>{r.label}</p>
                <p className={`text-sm ${r.bold ? "font-bold text-brand-700" : "font-medium text-neutral-800"}`}>{r.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-800">
          <strong>What is HLV?</strong> Human Life Value is the financial impact your death would have on dependents. Your life insurance cover should ideally equal your HLV.
        </div>

        <EnquiryButton insuranceType="Term Life Insurance" variant="primary" className="w-full justify-center py-3">
          Get Adequate Term Cover →
        </EnquiryButton>
      </div>
    </div>
  );
}
