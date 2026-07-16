"use client";

import { useState, useMemo } from "react";
import RangeSlider from "@/components/ui/RangeSlider";
import { m } from "framer-motion";
import { formatINR } from "@/lib/formatCurrency";
import CountUp from "@/components/motion/CountUp";
import BarChart from "@/components/ui/BarChart";
import { cn } from "@/lib/cn";
import { EASE_OUT } from "@/lib/motion";
import EnquiryButton from "@/components/enquiry/EnquiryButton";

function calcNewRegime(income: number): number {
  // FY 2024-25 new regime slabs
  const slabs = [
    { limit: 300000, rate: 0 },
    { limit: 600000, rate: 0.05 },
    { limit: 900000, rate: 0.1 },
    { limit: 1200000, rate: 0.15 },
    { limit: 1500000, rate: 0.2 },
    { limit: Infinity, rate: 0.3 },
  ];
  let tax = 0;
  let prev = 0;
  for (const slab of slabs) {
    if (income <= prev) break;
    const taxable = Math.min(income, slab.limit) - prev;
    tax += taxable * slab.rate;
    prev = slab.limit;
  }
  // Rebate under 87A: if income <= 7L, full rebate
  if (income <= 700000) tax = 0;
  return Math.round(tax * 1.04); // 4% cess
}

function calcOldRegime(income: number, deductions: number): number {
  const taxable = Math.max(0, income - deductions - 50000); // std deduction
  const slabs = [
    { limit: 250000, rate: 0 },
    { limit: 500000, rate: 0.05 },
    { limit: 1000000, rate: 0.2 },
    { limit: Infinity, rate: 0.3 },
  ];
  let tax = 0;
  let prev = 0;
  for (const slab of slabs) {
    if (taxable <= prev) break;
    const t = Math.min(taxable, slab.limit) - prev;
    tax += t * slab.rate;
    prev = slab.limit;
  }
  if (taxable <= 500000) tax = Math.min(tax, 12500);
  return Math.round(tax * 1.04);
}

function fmt(n: number) {
  if (n >= 100000) return `₹${(n / 100000).toFixed(2)}L`;
  return formatINR(n);
}

export default function IncomeTaxClient() {
  const [income, setIncome] = useState(1000000);
  const [deductions80C, setDeductions80C] = useState(150000);
  const [deductions80D, setDeductions80D] = useState(25000);
  const [hra, setHra] = useState(120000);

  const { newTax, oldTax, totalDeductions, saving } = useMemo(() => {
    const totalDeductions = deductions80C + deductions80D + hra;
    const newTax = calcNewRegime(income);
    const oldTax = calcOldRegime(income, totalDeductions);
    return { newTax, oldTax, totalDeductions, saving: Math.abs(newTax - oldTax) };
  }, [income, deductions80C, deductions80D, hra]);

  const betterRegime = newTax <= oldTax ? "New" : "Old";
  const effectiveNew = ((newTax / income) * 100).toFixed(1);
  const effectiveOld = ((oldTax / income) * 100).toFixed(1);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 space-y-5">
        <h2 className="font-semibold text-neutral-900">Income & Deductions</h2>
        <RangeSlider label="Annual Income (CTC)" value={income} min={100000} max={10000000} step={50000}
          formatValue={fmt} onChange={setIncome} />
        <div className="border-t border-dashed border-neutral-200 pt-4">
          <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">Deductions (Old Regime only)</p>
          <div className="space-y-4">
            <RangeSlider label="Section 80C (ELSS, PPF, LIC, etc.)" value={deductions80C}
              min={0} max={150000} step={5000} formatValue={fmt} onChange={setDeductions80C} />
            <RangeSlider label="Section 80D (Health Insurance)" value={deductions80D}
              min={0} max={75000} step={5000} formatValue={fmt} onChange={setDeductions80D} />
            <RangeSlider label="HRA Exemption" value={hra}
              min={0} max={400000} step={5000} formatValue={fmt} onChange={setHra} />
          </div>
        </div>
      </div>

      <div className="space-y-5">
        {/* Recommendation */}
        <div className={cn("rounded-2xl border p-5 text-center", betterRegime === "New" ? "bg-brand-50 border-brand-200" : "bg-green-50 border-green-200")}>
          <p className="text-sm text-neutral-600 mb-1">Recommended Regime</p>
          <p className={cn("font-display text-2xl font-bold mb-1", betterRegime === "New" ? "text-brand-700" : "text-success-600")}>
            {betterRegime} Tax Regime
          </p>
          <p className="text-sm text-neutral-600">You save <strong>{fmt(saving)}</strong> by choosing {betterRegime} Regime</p>
        </div>

        {/* Comparison */}
        <div className="rounded-2xl border border-neutral-200 bg-white p-5">
          <h3 className="font-semibold text-neutral-800 mb-4">Regime Comparison</h3>
          <div className="space-y-3">
            {[
              { label: "New Regime", tax: newTax, eff: effectiveNew, active: betterRegime === "New" },
              { label: "Old Regime", tax: oldTax, eff: effectiveOld, active: betterRegime === "Old" },
            ].map((r) => (
              <div key={r.label} className={cn("rounded-xl border p-4", r.active ? "border-brand-300 bg-brand-50" : "border-neutral-200 bg-neutral-50")}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-neutral-800">{r.label}</span>
                    {r.active && <span className="text-xs bg-brand-700 text-white rounded-full px-2 py-0.5">Better</span>}
                  </div>
                  <span className="text-sm font-bold text-neutral-900">{fmt(r.tax)}</span>
                </div>
                <div className="h-2.5 rounded-full bg-neutral-200 overflow-hidden">
                  <m.div
                    className={cn("h-full rounded-full", r.active ? "bg-brand-700" : "bg-neutral-400")}
                    animate={{ width: `${r.eff}%` }}
                    transition={{ ease: EASE_OUT, duration: 0.6 }}
                    style={{ width: 0 }}
                  />
                </div>
                <p className="text-xs text-neutral-500 mt-1">Effective rate: {r.eff}%</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bar chart comparison */}
        <div className="rounded-2xl border border-neutral-200 bg-white p-5">
          <BarChart
            data={[
              { label: "New Regime", total: newTax, tooltip: `New: ${fmt(newTax)}` },
              { label: "Old Regime", total: oldTax, tooltip: `Old: ${fmt(oldTax)}` },
            ]}
            height={110}
            totalColor={betterRegime === "New" ? "bg-brand-600" : "bg-neutral-300"}
            baseColor="bg-brand-200"
            title="Tax Amount Comparison"
          />
        </div>

        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-800">
          <strong>Note:</strong> This is an estimate for FY 2024-25. Actual tax may vary. Consult a CA for detailed tax planning.
        </div>

        <EnquiryButton insuranceType="Investment Plans" variant="primary" className="w-full justify-center py-3">
          Save Tax with 80C Investment Plans →
        </EnquiryButton>
      </div>
    </div>
  );
}
