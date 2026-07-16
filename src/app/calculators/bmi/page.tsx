import type { Metadata } from "next";
import BMICalculatorClient from "./BMICalculatorClient";

export const metadata: Metadata = {
  title: "BMI Calculator — Check Your Body Mass Index",
  description: "Calculate your Body Mass Index (BMI) for free. Know your health status — underweight, normal, overweight, or obese — and take action.",
};

export default function BMIPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <nav className="flex items-center gap-2 text-sm text-neutral-500 mb-4">
        <a href="/" className="hover:text-brand-700">Home</a><span>/</span>
        <a href="/calculators" className="hover:text-brand-700">Calculators</a><span>/</span>
        <span className="text-neutral-800">BMI Calculator</span>
      </nav>
      <h1 className="font-display text-3xl font-bold text-neutral-900 mb-2">BMI Calculator</h1>
      <p className="text-neutral-500 mb-8">Calculate your Body Mass Index to understand whether your weight is healthy for your height.</p>
      <BMICalculatorClient />
    </div>
  );
}
