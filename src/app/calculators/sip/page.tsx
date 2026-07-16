import type { Metadata } from "next";
import SIPCalculatorClient from "./SIPCalculatorClient";

export const metadata: Metadata = {
  title: "SIP Calculator — Calculate SIP Returns Online",
  description: "Calculate the returns on your Systematic Investment Plan (SIP). See how your monthly investments grow over time with our free SIP calculator.",
};

export default function SIPCalculatorPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-8">
        <nav className="flex items-center gap-2 text-sm text-neutral-500 mb-4">
          <a href="/" className="hover:text-brand-700">Home</a><span>/</span>
          <a href="/calculators" className="hover:text-brand-700">Calculators</a><span>/</span>
          <span className="text-neutral-800">SIP Calculator</span>
        </nav>
        <h1 className="font-display text-3xl font-bold text-neutral-900 mb-2">SIP Calculator</h1>
        <p className="text-neutral-500">Calculate the estimated returns on your Systematic Investment Plan (SIP). Discover how small, regular investments can grow into a large corpus over time.</p>
      </div>
      <SIPCalculatorClient />
      <div className="mt-12 rounded-2xl bg-neutral-50 border border-neutral-200 p-6">
        <h2 className="font-display text-xl font-bold text-neutral-900 mb-3">What is SIP?</h2>
        <p className="text-sm text-neutral-600 leading-relaxed mb-3">A Systematic Investment Plan (SIP) is a method of investing a fixed amount regularly in a mutual fund scheme. SIPs allow you to invest small amounts of money at regular intervals — daily, weekly, monthly or quarterly — instead of a lump sum.</p>
        <p className="text-sm text-neutral-600 leading-relaxed">The key advantage of SIP is <strong>rupee cost averaging</strong> — you buy more units when prices are low and fewer when prices are high, which averages out the cost per unit over time. Combined with the power of compounding, SIPs are one of the most effective ways to build long-term wealth.</p>
      </div>
    </div>
  );
}
