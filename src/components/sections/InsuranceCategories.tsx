import Link from "next/link";
import { AnimatedSection } from "@/components/motion";
import { AnimatedGroup, AnimatedItem } from "@/components/motion/AnimatedGroup";
import { slideInLeft } from "@/lib/motion";

const mainCategories = [
  { label: "Term Life",     href: "/term-insurance",               emoji: "☂️",  color: "bg-blue-50   text-blue-600"   },
  { label: "Health",        href: "/health-insurance",             emoji: "❤️",  color: "bg-rose-50   text-rose-600"   },
  { label: "Investment",    href: "/investment",                   emoji: "📈",  color: "bg-green-50  text-green-600"  },
  { label: "Car Insurance", href: "/car-insurance",                emoji: "🚗",  color: "bg-amber-50  text-amber-600"  },
  { label: "Family Health", href: "/health-insurance?type=family", emoji: "👨‍👩‍👧", color: "bg-purple-50 text-purple-600" },
  { label: "Travel",        href: "/health-insurance?type=travel", emoji: "✈️",  color: "bg-sky-50    text-sky-600"    },
  { label: "2-Wheeler",     href: "/car-insurance?type=2wheeler",  emoji: "🏍️",  color: "bg-orange-50 text-orange-600" },
];

const moreCategories = [
  { label: "Child Savings",     href: "/investment?type=child",          emoji: "🎒" },
  { label: "Retirement",        href: "/investment?type=pension",         emoji: "🏖️" },
  { label: "Guaranteed Return", href: "/investment?type=guaranteed",      emoji: "✅" },
  { label: "Home Insurance",    href: "/health-insurance?type=home",     emoji: "🏠" },
];

const calculators = [
  { id: "sip",  label: "SIP Calculator",   href: "/calculators/sip",                  emoji: "📊" },
  { id: "bmi",  label: "BMI Calculator",   href: "/calculators/bmi",                  emoji: "⚖️" },
  { id: "tax",  label: "Income Tax",       href: "/calculators/income-tax",            emoji: "💰" },
  { id: "hlv",  label: "Human Life Value", href: "/calculators/human-life-value",      emoji: "🧮" },
  { id: "nps",  label: "NPS Calculator",   href: "/calculators/nps",                   emoji: "🏦" },
  { id: "term", label: "Term Premium",     href: "/calculators/term-premium",          emoji: "🛡️" },
  { id: "hra",  label: "HRA Calculator",   href: "/calculators/income-tax?type=hra",  emoji: "🏢" },
];

export default function InsuranceCategories() {
  return (
    <AnimatedSection as="section" className="bg-white border-b border-neutral-100" variants={slideInLeft}>
      <div className="mx-auto max-w-7xl px-4">
        {/* Product icon row */}
        <AnimatedGroup className="flex items-start justify-center gap-0 overflow-x-auto py-4 scrollbar-hide" stagger={0.04} delay={0}>
          {mainCategories.map((cat) => (
            <AnimatedItem key={cat.label}>
              <Link
                href={cat.href}
                className="flex flex-col items-center gap-1.5 w-[88px] flex-shrink-0 px-2 py-2 rounded-xl hover:bg-neutral-50 transition-colors group"
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-[1.4rem] ${cat.color} shadow-sm`}>
                  {cat.emoji}
                </div>
                <span className="text-[11px] font-medium text-neutral-600 group-hover:text-brand-700 text-center leading-tight w-full">
                  {cat.label}
                </span>
              </Link>
            </AnimatedItem>
          ))}

          <div className="flex-shrink-0 self-stretch flex items-center px-1">
            <div className="w-px h-12 bg-neutral-200" />
          </div>

          {moreCategories.map((cat) => (
            <AnimatedItem key={cat.label}>
              <Link
                href={cat.href}
                className="flex flex-col items-center gap-1.5 w-[88px] flex-shrink-0 px-2 py-2 rounded-xl hover:bg-neutral-50 transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center text-[1.4rem]">
                  {cat.emoji}
                </div>
                <span className="text-[11px] font-medium text-neutral-400 group-hover:text-brand-700 text-center leading-tight w-full">
                  {cat.label}
                </span>
              </Link>
            </AnimatedItem>
          ))}
        </AnimatedGroup>

        {/* Calculator quick-links */}
        <div className="border-t border-dashed border-neutral-100 py-2.5 flex items-center justify-center gap-1.5 overflow-x-auto scrollbar-hide">
          <span className="text-[11px] font-bold text-neutral-400 whitespace-nowrap mr-1 flex-shrink-0">🧮 Calculators:</span>
          {calculators.map((c) => (
            <Link key={c.id} href={c.href}
              className="flex items-center gap-1 whitespace-nowrap flex-shrink-0 rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-[11px] font-medium text-neutral-500 hover:border-accent-400 hover:text-accent-600 hover:bg-accent-50 transition-all">
              <span>{c.emoji}</span>{c.label}
            </Link>
          ))}
          <Link href="/calculators"
            className="whitespace-nowrap flex-shrink-0 rounded-full border border-brand-600 bg-brand-50 px-3 py-1 text-[11px] font-bold text-brand-700 hover:bg-brand-100 transition-colors ml-1">
            View all →
          </Link>
        </div>
      </div>
    </AnimatedSection>
  );
}
