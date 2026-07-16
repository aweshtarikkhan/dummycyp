import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Insurance & Financial Calculators",
  description: "Free online calculators for SIP, BMI, income tax, life insurance, NPS, term premium, human life value, and more.",
};

const groups = [
  {
    title: "Investment Calculators",
    color: "border-green-200",
    bg: "bg-green-50",
    icon: "📈",
    calcs: [
      { label: "SIP Calculator", href: "/calculators/sip", desc: "Calculate returns on your monthly SIP investments", icon: "📊" },
      { label: "NPS Calculator", href: "/calculators/nps", desc: "Estimate your National Pension System corpus", icon: "🏦" },
      { label: "Income Tax Calculator", href: "/calculators/income-tax", desc: "Estimate your tax liability for FY 2024-25", icon: "💰" },
    ],
  },
  {
    title: "Health & Wellness Calculators",
    color: "border-rose-200",
    bg: "bg-rose-50",
    icon: "❤️",
    calcs: [
      { label: "BMI Calculator", href: "/calculators/bmi", desc: "Check your Body Mass Index and health range", icon: "⚖️" },
      { label: "Ideal Weight Calculator", href: "/calculators/height-weight", desc: "Find your ideal weight for your height", icon: "📏" },
      { label: "Calorie Calculator", href: "/calculators/calorie", desc: "Calculate your daily calorie requirements", icon: "🥗" },
    ],
  },
  {
    title: "Life & Term Insurance Calculators",
    color: "border-blue-200",
    bg: "bg-blue-50",
    icon: "🛡️",
    calcs: [
      { label: "Life Insurance Calculator", href: "/calculators/life-insurance", desc: "How much life insurance cover do you need?", icon: "🛡️" },
      { label: "Term Premium Calculator", href: "/calculators/term-premium", desc: "Estimate your term insurance premium", icon: "📋" },
      { label: "Human Life Value Calculator", href: "/calculators/human-life-value", desc: "Calculate the financial value of your life", icon: "🧮" },
    ],
  },
];

export default function CalculatorsPage() {
  return (
    <>
      <div className="bg-gradient-to-r from-brand-900 to-brand-700 text-white py-10">
        <div className="mx-auto max-w-7xl px-4">
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">Financial Calculators</h1>
          <p className="text-blue-200 max-w-2xl">
            User-friendly calculators to help you make informed financial decisions. From SIP returns to life insurance needs — get answers in seconds.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 space-y-10">
        {groups.map((g) => (
          <div key={g.title}>
            <div className={`flex items-center gap-3 mb-5 pb-3 border-b-2 ${g.color}`}>
              <span className="text-2xl">{g.icon}</span>
              <h2 className="font-display text-xl font-bold text-neutral-900">{g.title}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {g.calcs.map((c) => (
                <Link key={c.href} href={c.href}
                  className={`rounded-2xl border ${g.color} ${g.bg} p-5 hover:shadow-md hover:-translate-y-0.5 transition-all group`}>
                  <div className="text-3xl mb-3">{c.icon}</div>
                  <h3 className="font-semibold text-neutral-900 group-hover:text-brand-700 transition-colors mb-1">{c.label}</h3>
                  <p className="text-sm text-neutral-500">{c.desc}</p>
                  <div className="mt-3 text-xs font-semibold text-brand-700 flex items-center gap-1">
                    Calculate now <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
