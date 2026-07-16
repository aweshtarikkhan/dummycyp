import Link from "next/link";
import { AnimatedSection } from "@/components/motion";
import { AnimatedGroup, AnimatedItem } from "@/components/motion/AnimatedGroup";
import AnimatedCard from "@/components/motion/AnimatedCard";
import { fadeUp } from "@/lib/motion";

const calculatorGroups = [
  {
    title: "Investment Calculators",
    color: "border-green-300 bg-green-50",
    titleColor: "text-green-700",
    icon: "📈",
    calcs: [
      { label: "SIP Calculator",       href: "/calculators/sip",              desc: "Systematic Investment Plan returns" },
      { label: "Income Tax Calculator", href: "/calculators/income-tax",       desc: "Estimate your tax liability"        },
      { label: "ULIP Calculator",       href: "/calculators/nps",              desc: "ULIP returns & maturity value"      },
      { label: "NPS Calculator",        href: "/calculators/nps",              desc: "National Pension System corpus"     },
    ],
  },
  {
    title: "Health & Wellness Calculators",
    color: "border-rose-300 bg-rose-50",
    titleColor: "text-rose-700",
    icon: "❤️",
    calcs: [
      { label: "BMI Calculator",           href: "/calculators/bmi",          desc: "Body Mass Index check"           },
      { label: "Height Weight Calculator", href: "/calculators/height-weight", desc: "Ideal weight for your height"   },
      { label: "Calorie Calculator",       href: "/calculators/calorie",       desc: "Daily calorie requirement"      },
      { label: "Body Fat Calculator",      href: "/calculators/bmi",           desc: "Estimate your body fat %"       },
    ],
  },
  {
    title: "Term Insurance Calculators",
    color: "border-blue-300 bg-blue-50",
    titleColor: "text-blue-700",
    icon: "🛡️",
    calcs: [
      { label: "Life Insurance Calculator", href: "/calculators/life-insurance",   desc: "How much cover you need"           },
      { label: "Term Premium Calculator",   href: "/calculators/term-premium",     desc: "Estimate term plan premium"        },
      { label: "Human Life Value",          href: "/calculators/human-life-value", desc: "Financial value of your life"      },
      { label: "IMR Term Calculator",       href: "/calculators/term-premium",     desc: "Income-based cover calculator"     },
    ],
  },
];

export default function PopularCalculators() {
  return (
    <AnimatedSection as="section" className="py-14 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4">
        <AnimatedSection as="div" className="mb-8 text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-neutral-900 mb-3">Popular Calculators</h2>
          <p className="text-neutral-500 text-sm leading-relaxed">
            Discover our user-friendly calculators tailored to help you make informed financial decisions.
          </p>
        </AnimatedSection>

        <AnimatedGroup className="grid grid-cols-1 md:grid-cols-3 gap-6" stagger={0.1}>
          {calculatorGroups.map((group) => (
            <AnimatedItem key={group.title} variants={fadeUp}>
              <AnimatedCard className={`rounded-2xl border-2 ${group.color} p-5 h-full`} hoverY={-3}>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">{group.icon}</span>
                  <h3 className={`font-bold text-sm ${group.titleColor}`}>{group.title}</h3>
                </div>
                <ul className="space-y-1">
                  {group.calcs.map((c) => (
                    <li key={c.label}>
                      <Link href={c.href}
                        className="flex items-center justify-between rounded-lg px-3 py-2.5 bg-white hover:bg-white/80 border border-transparent hover:border-neutral-200 transition-all group">
                        <div>
                          <p className="text-sm font-medium text-neutral-800 group-hover:text-brand-700 transition-colors">{c.label}</p>
                          <p className="text-xs text-neutral-400">{c.desc}</p>
                        </div>
                        <svg className="w-4 h-4 text-neutral-300 group-hover:text-brand-600 transition-colors shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </li>
                  ))}
                </ul>
              </AnimatedCard>
            </AnimatedItem>
          ))}
        </AnimatedGroup>

        <AnimatedSection as="div" className="text-center mt-6">
          <Link href="/calculators"
            className="inline-flex items-center gap-2 rounded-full border-2 border-brand-700 px-6 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-700 hover:text-white transition-colors">
            View All Calculators →
          </Link>
        </AnimatedSection>
      </div>
    </AnimatedSection>
  );
}
