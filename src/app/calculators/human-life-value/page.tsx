import type { Metadata } from "next";
import HLVClient from "./HLVClient";

export const metadata: Metadata = {
  title: "Human Life Value (HLV) Calculator",
  description: "Calculate your Human Life Value (HLV) — the financial worth of your future earnings. Use it to determine adequate life insurance coverage.",
};

export default function HLVPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <nav className="flex items-center gap-2 text-sm text-neutral-500 mb-4">
        <a href="/" className="hover:text-brand-700">Home</a><span>/</span>
        <a href="/calculators" className="hover:text-brand-700">Calculators</a><span>/</span>
        <span className="text-neutral-800">Human Life Value</span>
      </nav>
      <h1 className="font-display text-3xl font-bold text-neutral-900 mb-2">Human Life Value (HLV) Calculator</h1>
      <p className="text-neutral-500 mb-8">HLV is the present value of your future earnings — the financial impact your death would have on your family. This helps determine the right life insurance cover.</p>
      <HLVClient />
    </div>
  );
}
