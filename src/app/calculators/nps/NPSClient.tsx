"use client";

import { useState, useMemo } from "react";
import RangeSlider from "@/components/ui/RangeSlider";
import BarChart from "@/components/ui/BarChart";
import CountUp from "@/components/motion/CountUp";
import EnquiryButton from "@/components/enquiry/EnquiryButton";

function fmt(n: number) {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`;
  if (n >= 100000)   return `₹${(n / 100000).toFixed(2)}L`;
  return `₹${Math.round(n).toLocaleString("en-IN")}`;
}

export default function NPSClient() {
  const [monthly, setMonthly]       = useState(5000);
  const [age, setAge]               = useState(30);
  const [returnRate, setReturnRate]  = useState(10);
  const [annuityRate, setAnnuityRate] = useState(6);

  const { corpus, lumpsum, annuityCorpus, monthlyPension, invested, years } = useMemo(() => {
    const years         = Math.max(60 - age, 1);
    const r             = returnRate / 12 / 100;
    const n             = years * 12;
    const corpus        = monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    const lumpsum       = corpus * 0.6;
    const annuityCorpus = corpus * 0.4;
    const monthlyPension = (annuityCorpus * annuityRate / 100) / 12;
    const invested      = monthly * n;
    return { corpus, lumpsum, annuityCorpus, monthlyPension, invested, years };
  }, [monthly, age, returnRate, annuityRate]);

  // Milestone bar data: every 5 years up to retirement
  const milestones = useMemo(() => {
    const step = Math.max(5, Math.ceil(years / 6));
    const pts: number[] = [];
    for (let y = step; y < years; y += step) pts.push(y);
    pts.push(years);
    const r = returnRate / 12 / 100;
    return pts.map((y) => {
      const n   = y * 12;
      const mat = monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
      const inv = monthly * n;
      return {
        label:   `${age + y}`,
        total:   mat,
        base:    inv,
        tooltip: `Age ${age + y}: ${fmt(mat)}`,
      };
    });
  }, [monthly, age, returnRate, years]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* ── Inputs ──────────────────────────────────────── */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 space-y-5">
        <h2 className="font-semibold text-neutral-900">NPS Investment Details</h2>
        <RangeSlider label="Monthly Contribution" value={monthly} min={500} max={50000} step={500}
          formatValue={(v) => `₹${v.toLocaleString("en-IN")}`} onChange={setMonthly} />
        <RangeSlider label="Current Age" value={age} min={18} max={59} unit=" yrs" onChange={setAge} />
        <RangeSlider label="Expected Rate of Return" value={returnRate} min={6} max={16} unit="%" onChange={setReturnRate} />
        <RangeSlider label="Expected Annuity Rate" value={annuityRate} min={4} max={12} unit="%" onChange={setAnnuityRate} />
        <div className="rounded-xl bg-neutral-50 border border-neutral-200 p-4 text-xs text-neutral-600 space-y-1">
          <p>• You invest for <strong>{years} years</strong> until age 60</p>
          <p>• At retirement: <strong>60% lump sum</strong> + <strong>40% annuity</strong></p>
          <p>• Additional 80CCD(1B) deduction of ₹50,000 over 80C</p>
        </div>
      </div>

      {/* ── Results ─────────────────────────────────────── */}
      <div className="space-y-5">
        {/* Corpus hero */}
        <div className="rounded-2xl border border-brand-200 bg-brand-50 p-6 text-center">
          <p className="text-sm text-neutral-600 mb-2">Total Corpus at 60</p>
          <p className="font-display text-5xl font-bold text-brand-700 mb-4">
            <CountUp value={corpus} format={fmt} start="value" />
          </p>
          <div className="h-3 rounded-full overflow-hidden flex mb-2">
            <div className="bg-brand-700 h-full transition-all duration-500" style={{ width: "60%" }} />
            <div className="bg-success-600 h-full flex-1" />
          </div>
          <div className="flex justify-around text-xs">
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-brand-700 inline-block" />Lump sum (60%)</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-success-600 inline-block" />Annuity (40%)</span>
          </div>
        </div>

        {/* Corpus growth chart */}
        <div className="rounded-2xl border border-neutral-200 bg-white p-5">
          <BarChart
            data={milestones}
            height={130}
            totalColor="bg-brand-100"
            baseColor="bg-brand-600"
            title="Corpus Growth by Age"
          />
          <div className="flex gap-4 text-xs mt-3">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-brand-600 inline-block" />Invested</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-brand-100 inline-block" />Returns</span>
          </div>
        </div>

        {/* Detail cards */}
        <div className="rounded-2xl border border-neutral-200 bg-white p-5">
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Total Invested",  value: fmt(invested),       sub: `${years} yrs × ₹${monthly.toLocaleString("en-IN")}/mo` },
              { label: "Total Returns",   value: fmt(corpus-invested), sub: `${((corpus-invested)/invested*100).toFixed(0)}% gain` },
              { label: "Lump Sum (60%)", value: fmt(lumpsum),         sub: "Tax-free withdrawal" },
              { label: "Monthly Pension", value: fmt(monthlyPension), sub: `${annuityRate}% annuity rate` },
            ].map((card) => (
              <div key={card.label} className="rounded-xl bg-neutral-50 border border-neutral-200 p-4 text-center">
                <p className="text-xs text-neutral-500 mb-1">{card.label}</p>
                <p className="font-bold text-neutral-900">{card.value}</p>
                <p className="text-[10px] text-neutral-400 mt-0.5">{card.sub}</p>
              </div>
            ))}
          </div>
        </div>

        <EnquiryButton insuranceType="Investment Plans" variant="primary" className="w-full justify-center py-3">
          Compare Pension Plans →
        </EnquiryButton>
      </div>
    </div>
  );
}
