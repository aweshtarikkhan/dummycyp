import type { Metadata } from "next";
import NPSClient from "./NPSClient";

export const metadata: Metadata = {
  title: "NPS Calculator — National Pension System Returns",
  description: "Calculate your NPS corpus at retirement. See how much pension you can receive with our National Pension System calculator.",
};

export default function NPSPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <nav className="flex items-center gap-2 text-sm text-neutral-500 mb-4">
        <a href="/" className="hover:text-brand-700">Home</a><span>/</span>
        <a href="/calculators" className="hover:text-brand-700">Calculators</a><span>/</span>
        <span className="text-neutral-800">NPS Calculator</span>
      </nav>
      <h1 className="font-display text-3xl font-bold text-neutral-900 mb-2">NPS Calculator</h1>
      <p className="text-neutral-500 mb-8">Estimate your National Pension System corpus at retirement and calculate your monthly pension.</p>
      <NPSClient />
    </div>
  );
}
