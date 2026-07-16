import type { Metadata } from "next";
import IncomeTaxClient from "./IncomeTaxClient";

export const metadata: Metadata = {
  title: "Income Tax Calculator FY 2024-25",
  description: "Calculate your income tax for FY 2024-25 under old and new tax regime. Compare and find which regime saves you more money.",
};

export default function IncomeTaxPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <nav className="flex items-center gap-2 text-sm text-neutral-500 mb-4">
        <a href="/" className="hover:text-brand-700">Home</a><span>/</span>
        <a href="/calculators" className="hover:text-brand-700">Calculators</a><span>/</span>
        <span className="text-neutral-800">Income Tax Calculator</span>
      </nav>
      <h1 className="font-display text-3xl font-bold text-neutral-900 mb-2">Income Tax Calculator</h1>
      <p className="text-neutral-500 mb-8">Estimate your income tax for FY 2024-25 under both old and new tax regime and see which one saves you more.</p>
      <IncomeTaxClient />
    </div>
  );
}
