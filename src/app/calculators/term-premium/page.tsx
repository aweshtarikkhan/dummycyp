import type { Metadata } from "next";
import TermPremiumClient from "./TermPremiumClient";

export const metadata: Metadata = {
  title: "Term Insurance Premium Calculator",
  description: "Calculate your term life insurance premium instantly. Based on age, cover amount, policy term, and smoker status.",
};

export default function TermPremiumPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <nav className="flex items-center gap-2 text-sm text-neutral-500 mb-4">
        <a href="/" className="hover:text-brand-700">Home</a><span>/</span>
        <a href="/calculators" className="hover:text-brand-700">Calculators</a><span>/</span>
        <span className="text-neutral-800">Term Premium Calculator</span>
      </nav>
      <h1 className="font-display text-3xl font-bold text-neutral-900 mb-2">Term Insurance Premium Calculator</h1>
      <p className="text-neutral-500 mb-8">Get an instant estimate of your term life insurance premium based on your age, cover amount, and policy term.</p>
      <TermPremiumClient />
    </div>
  );
}
