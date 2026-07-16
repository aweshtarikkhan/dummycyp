import type { Metadata } from "next";
import HeightWeightClient from "./HeightWeightClient";

export const metadata: Metadata = {
  title: "Ideal Weight Calculator — Find Your Healthy Weight",
  description: "Find your ideal body weight based on your height and gender using multiple formulas including Devine, Robinson, and Miller.",
};

export default function HeightWeightPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <nav className="flex items-center gap-2 text-sm text-neutral-500 mb-4">
        <a href="/" className="hover:text-brand-700">Home</a><span>/</span>
        <a href="/calculators" className="hover:text-brand-700">Calculators</a><span>/</span>
        <span className="text-neutral-800">Ideal Weight Calculator</span>
      </nav>
      <h1 className="font-display text-3xl font-bold text-neutral-900 mb-2">Ideal Weight Calculator</h1>
      <p className="text-neutral-500 mb-8">Calculate your ideal body weight using multiple validated formulas and understand your healthy weight range.</p>
      <HeightWeightClient />
    </div>
  );
}
