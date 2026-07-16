"use client";

import { AnimatedSection } from "@/components/motion";
import { AnimatedGroup, AnimatedItem } from "@/components/motion/AnimatedGroup";
import CountUp from "@/components/motion/CountUp";
import { slideInLeft, scaleIn } from "@/lib/motion";

const stats = [
  { icon: "🏢", value: 9,   display: "9 Million+",  label: "customers trust CheckYourPremium",   color: "bg-blue-50",   isNum: true  },
  { icon: "🛡️", value: 20,  display: "20+",         label: "insurers offering best plans",        color: "bg-green-50",  isNum: true  },
  { icon: "🏆", value: 0,   display: "₹0 Extra",    label: "Comparing & buying costs nothing",   color: "bg-amber-50",  isNum: false },
  { icon: "💸", value: 0,   display: "100% Free",   label: "Unbiased advice, always",             color: "bg-purple-50", isNum: false },
  { icon: "⚡", value: 98,  display: "98%+",         label: "Average claim settlement ratio",     color: "bg-rose-50",   isNum: true  },
  { icon: "🎧", value: 48,  display: "4.8 ★",       label: "Customer satisfaction rating",        color: "bg-teal-50",   isNum: false },
];

export default function WhyChooseUs() {
  return (
    <section className="py-14 bg-white">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection as="div" variants={slideInLeft}>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-neutral-900 leading-tight mb-4">
              What makes <span className="text-brand-700">Check Your Premium</span> a trusted choice for insurance buyers across India?
            </h2>
            <p className="text-neutral-500 leading-relaxed">
              Transparent pricing, unbiased comparisons, and zero spam—everything you need to make a confident insurance decision in one place.
            </p>
          </AnimatedSection>

          <AnimatedGroup className="grid grid-cols-2 sm:grid-cols-3 gap-3" stagger={0.06}>
            {stats.map((s) => (
              <AnimatedItem key={s.label} variants={scaleIn}>
                <div className={`rounded-2xl ${s.color} p-4 h-full`}>
                  <div className="text-3xl mb-2">{s.icon}</div>
                  <p className="font-bold text-neutral-900 text-sm mb-1">
                    {s.isNum
                      ? <><CountUp value={s.value} />{s.display.replace(String(s.value), "")}</>
                      : s.display
                    }
                  </p>
                  <p className="text-xs text-neutral-600 leading-relaxed">{s.label}</p>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedGroup>
        </div>
      </div>
    </section>
  );
}
