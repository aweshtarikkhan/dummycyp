"use client";

import { useState, useMemo } from "react";
import RangeSlider from "@/components/ui/RangeSlider";
import CountUp from "@/components/motion/CountUp";
import EnquiryButton from "@/components/enquiry/EnquiryButton";

function fmt(n: number) {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
  return `₹${n.toLocaleString("en-IN")}`;
}

export default function LifeInsuranceClient() {
  const [annualIncome, setAnnualIncome] = useState(800000);
  const [age, setAge] = useState(30);
  const [retirementAge, setRetirementAge] = useState(60);
  const [outstandingLoans, setOutstandingLoans] = useState(2000000);
  const [monthlyExpenses, setMonthlyExpenses] = useState(40000);
  const [existingCover, setExistingCover] = useState(500000);
  const [childrenCount, setChildrenCount] = useState(1);

  const { recommended, breakdown } = useMemo(() => {
    const workingYears = Math.max(retirementAge - age, 1);
    const incomeReplacement = annualIncome * workingYears * 0.7; // 70% of income
    const liabilities = outstandingLoans;
    const childrenEducation = childrenCount * 2000000;
    const emergencyFund = monthlyExpenses * 12 * 2; // 2 years expenses
    const total = incomeReplacement + liabilities + childrenEducation + emergencyFund;
    const recommended = Math.max(0, total - existingCover);
    return {
      recommended,
      breakdown: [
        { label: "Income Replacement", value: incomeReplacement, desc: `70% × ₹${(annualIncome / 100000).toFixed(1)}L × ${workingYears} yrs` },
        { label: "Outstanding Loans", value: liabilities, desc: "Clears all your debts" },
        { label: "Children's Education", value: childrenEducation, desc: `₹20L × ${childrenCount} child(ren)` },
        { label: "Emergency Fund", value: emergencyFund, desc: "2 years of expenses" },
        { label: "Existing Cover (−)", value: -existingCover, desc: "Already covered" },
      ],
    };
  }, [annualIncome, age, retirementAge, outstandingLoans, monthlyExpenses, existingCover, childrenCount]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 space-y-5">
        <h2 className="font-semibold text-neutral-900">Your Details</h2>
        <RangeSlider label="Annual Income" value={annualIncome} min={100000} max={10000000} step={100000}
          formatValue={fmt} onChange={setAnnualIncome} />
        <RangeSlider label="Current Age" value={age} min={18} max={60} unit=" yrs" onChange={setAge} />
        <RangeSlider label="Retirement Age" value={retirementAge} min={50} max={70} unit=" yrs" onChange={setRetirementAge} />
        <RangeSlider label="Outstanding Loans" value={outstandingLoans} min={0} max={10000000} step={100000}
          formatValue={fmt} onChange={setOutstandingLoans} />
        <RangeSlider label="Monthly Family Expenses" value={monthlyExpenses} min={10000} max={300000} step={5000}
          formatValue={fmt} onChange={setMonthlyExpenses} />
        <RangeSlider label="Number of Children" value={childrenCount} min={0} max={4} unit="" onChange={setChildrenCount} />
        <RangeSlider label="Existing Life Cover" value={existingCover} min={0} max={10000000} step={100000}
          formatValue={fmt} onChange={setExistingCover} />
      </div>

      <div className="space-y-5">
        <div className="rounded-2xl border border-brand-200 bg-brand-50 p-6 text-center">
          <p className="text-sm text-neutral-600 mb-2">Recommended Cover</p>
          <p className="font-display text-5xl font-bold text-brand-700 mb-2"><CountUp value={recommended} format={fmt} start="value" /></p>
          <p className="text-sm text-neutral-500">Life insurance cover you should have</p>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-5">
          <h3 className="font-semibold text-neutral-800 mb-4">How We Calculated</h3>
          <div className="space-y-2">
            {breakdown.map((b) => (
              <div key={b.label} className="flex items-center justify-between py-2 border-b border-neutral-100 last:border-0">
                <div>
                  <p className="text-sm font-medium text-neutral-800">{b.label}</p>
                  <p className="text-xs text-neutral-400">{b.desc}</p>
                </div>
                <p className={`text-sm font-semibold ${b.value < 0 ? "text-danger-600" : "text-neutral-900"}`}>
                  {b.value < 0 ? "−" : "+"}{fmt(Math.abs(b.value))}
                </p>
              </div>
            ))}
            <div className="flex items-center justify-between pt-2">
              <p className="font-bold text-neutral-900">Recommended Cover</p>
              <p className="font-bold text-brand-700 text-lg">{fmt(recommended)}</p>
            </div>
          </div>
        </div>

        <EnquiryButton insuranceType="Term Life Insurance" variant="primary" className="w-full justify-center py-3">
          Get Term Life Cover →
        </EnquiryButton>
      </div>
    </div>
  );
}
