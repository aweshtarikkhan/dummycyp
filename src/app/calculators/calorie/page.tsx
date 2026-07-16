import type { Metadata } from "next";
import CalorieClient from "./CalorieClient";

export const metadata: Metadata = {
  title: "Calorie Calculator — Daily Calorie Requirement",
  description: "Calculate your daily calorie needs based on age, weight, height, gender, and activity level using the Mifflin-St Jeor equation.",
};

export default function CaloriePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <nav className="flex items-center gap-2 text-sm text-neutral-500 mb-4">
        <a href="/" className="hover:text-brand-700">Home</a><span>/</span>
        <a href="/calculators" className="hover:text-brand-700">Calculators</a><span>/</span>
        <span className="text-neutral-800">Calorie Calculator</span>
      </nav>
      <h1 className="font-display text-3xl font-bold text-neutral-900 mb-2">Calorie Calculator</h1>
      <p className="text-neutral-500 mb-8">Find out how many calories you need per day to maintain, lose, or gain weight based on your lifestyle.</p>
      <CalorieClient />
    </div>
  );
}
