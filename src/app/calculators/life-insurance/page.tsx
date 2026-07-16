import type { Metadata } from "next";
import LifeInsuranceClient from "./LifeInsuranceClient";

export const metadata: Metadata = {
  title: "Life Insurance Calculator — How Much Cover Do You Need?",
  description: "Calculate the right life insurance cover amount for your family. Based on your income, liabilities, and family needs.",
};

export default function LifeInsurancePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <nav className="flex items-center gap-2 text-sm text-neutral-500 mb-4">
        <a href="/" className="hover:text-brand-700">Home</a><span>/</span>
        <a href="/calculators" className="hover:text-brand-700">Calculators</a><span>/</span>
        <span className="text-neutral-800">Life Insurance Calculator</span>
      </nav>
      <h1 className="font-display text-3xl font-bold text-neutral-900 mb-2">Life Insurance Cover Calculator</h1>
      <p className="text-neutral-500 mb-8">Find out exactly how much life insurance cover your family needs to maintain their current lifestyle.</p>
      <LifeInsuranceClient />
    </div>
  );
}
