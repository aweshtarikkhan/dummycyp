"use client";

import { useState, useMemo } from "react";
import RangeSlider from "@/components/ui/RangeSlider";
import BarChart from "@/components/ui/BarChart";
import { formatINR } from "@/lib/formatCurrency";
import CountUp from "@/components/motion/CountUp";
import EnquiryButton from "@/components/enquiry/EnquiryButton";

function fmt(n: number) {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`;
  if (n >= 100000)   return `₹${(n / 100000).toFixed(2)} L`;
  return formatINR(n);
}

export default function SIPCalculatorClient() {
  const [monthly, setMonthly] = useState(5000);
  const [rate, setRate]       = useState(12);
  const [years, setYears]     = useState(10);

  const result = useMemo(() => {
    const r       = rate / 12 / 100;
    const n       = years * 12;
    const maturity = monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    const invested = monthly * n;
    const gains    = maturity - invested;
    return { maturity, invested, gains };
  }, [monthly, rate, years]);

  const gainsPct = ((result.gains / result.invested) * 100).toFixed(1);

  // Build yearly bar data — show every year but label only ~5 ticks
  const barData = useMemo(() => {
    const step = Math.max(1, Math.ceil(years / 8));
    return Array.from({ length: years }, (_, i) => {
      const yr  = i + 1;
      const n   = yr * 12;
      const r   = rate / 12 / 100;
      const mat = monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
      const inv = monthly * n;
      const showLabel = yr % step === 0 || yr === years || yr === 1;
      return {
        label:   showLabel ? `Y${yr}` : "",
        total:   mat,
        base:    inv,
        tooltip: `Y${yr}: ${fmt(mat)}`,
      };
    });
  }, [monthly, rate, years]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* ── Inputs ──────────────────────────────────────── */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 space-y-6">
        <h2 className="font-semibold text-neutral-900">Enter Investment Details</h2>
        <RangeSlider label="Monthly Investment" value={monthly} min={500} max={100000} step={500}
          formatValue={(v) => formatINR(v)} onChange={setMonthly} />
        <RangeSlider label="Expected Annual Returns" value={rate} min={1} max={30} step={0.5}
          unit="%" onChange={setRate} />
        <RangeSlider label="Investment Duration" value={years} min={1} max={30}
          unit=" yr" onChange={setYears} />
      </div>

      {/* ── Results ─────────────────────────────────────── */}
      <div className="space-y-5">
        {/* Summary cards */}
        <div className="rounded-2xl border border-brand-200 bg-brand-50 p-6">
          <h2 className="font-semibold text-neutral-700 mb-5">Results</h2>
          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="text-center rounded-xl bg-white border border-brand-100 p-4">
              <p className="text-xs text-neutral-500 mb-1">Invested</p>
              <p className="font-bold text-neutral-900 text-lg">
                <CountUp value={result.invested} format={fmt} start="value" />
              </p>
            </div>
            <div className="text-center rounded-xl bg-white border border-green-200 p-4">
              <p className="text-xs text-neutral-500 mb-1">Est. Returns</p>
              <p className="font-bold text-success-600 text-lg">
                <CountUp value={result.gains} format={fmt} start="value" />
              </p>
            </div>
            <div className="text-center rounded-xl bg-brand-700 p-4">
              <p className="text-xs text-blue-200 mb-1">Maturity Value</p>
              <p className="font-bold text-white text-lg">
                <CountUp value={result.maturity} format={fmt} start="value" />
              </p>
            </div>
          </div>

          {/* Split progress bar */}
          <div className="h-4 rounded-full bg-neutral-200 overflow-hidden flex mb-2">
            <div className="bg-brand-700 h-full transition-all duration-500 rounded-full"
              style={{ width: `${(result.invested / result.maturity) * 100}%` }} />
            <div className="bg-success-600 h-full flex-1 transition-all duration-500" />
          </div>
          <div className="flex gap-4 text-xs">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-brand-700 inline-block" />
              Invested ({((result.invested / result.maturity) * 100).toFixed(0)}%)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-success-600 inline-block" />
              Returns ({gainsPct}%)
            </span>
          </div>
        </div>

        {/* Bar chart */}
        <div className="rounded-2xl border border-neutral-200 bg-white p-5">
          <BarChart
            data={barData}
            height={140}
            totalColor="bg-brand-100"
            baseColor="bg-brand-600"
            title="Year-by-Year Growth"
          />
          <div className="flex gap-4 text-xs mt-3">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-brand-600 inline-block" />Invested
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-brand-100 inline-block" />Returns
            </span>
          </div>
        </div>

        <EnquiryButton insuranceType="Investment Plans" variant="primary" className="w-full justify-center py-3">
          Explore Investment Plans →
        </EnquiryButton>
      </div>
    </div>
  );
}
