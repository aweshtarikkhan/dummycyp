"use client";

import { siteConfig } from "@/lib/siteConfig";
import { AnimatedSection } from "@/components/motion";
import { AnimatedGroup, AnimatedItem } from "@/components/motion/AnimatedGroup";
import { fadeUp } from "@/lib/motion";
import { useEnquiry } from "@/components/enquiry/EnquiryContext";
import type { InsuranceType } from "@/components/enquiry/EnquiryContext";

const banners: {
  bg: string;
  badge: string;
  title: string;
  desc: string;
  cta: string;
  ctaStyle: string;
  textColor: string;
  action: InsuranceType;
}[] = [
  {
    bg: "bg-gradient-to-br from-brand-800 to-indigo-700",
    badge: "💰 Best Investment",
    title: "Turn Monthly Savings\ninto Lifetime Wealth",
    desc: "Guaranteed returns with tax-free maturity benefits.",
    cta: "Explore Now",
    ctaStyle: "bg-accent-500 text-white hover:bg-accent-400",
    textColor: "text-white",
    action: "Investment Plans",
  },
  {
    bg: "bg-gradient-to-br from-sky-100 to-blue-200",
    badge: "🏥 Free Consultation",
    title: "Book Free Health\nInsurance Consultation",
    desc: "Expert advisors help you choose the right health plan.",
    cta: "Book Now",
    ctaStyle: "bg-brand-700 text-white hover:bg-brand-800",
    textColor: "text-neutral-800",
    action: "Health Insurance",
  },
];

export default function PromoBanners() {
  const { openEnquiry } = useEnquiry();

  return (
    <AnimatedSection as="section" className="py-8 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4">
        <AnimatedGroup className="grid grid-cols-1 md:grid-cols-2 gap-4" stagger={0.1}>
          {banners.map((b) => (
            <AnimatedItem key={b.title} variants={fadeUp}>
              <div className={`rounded-2xl p-6 ${b.bg} relative overflow-hidden h-full`}>
                <span className={`inline-block text-xs font-semibold mb-2 rounded-full bg-white/20 px-2.5 py-1 ${b.textColor}`}>
                  {b.badge}
                </span>
                <h3 className={`font-display font-bold text-lg leading-snug mb-2 ${b.textColor}`} style={{ whiteSpace: "pre-line" }}>
                  {b.title}
                </h3>
                <p className={`text-sm mb-4 opacity-80 ${b.textColor}`}>{b.desc}</p>
                <button
                  onClick={() => openEnquiry(b.action as InsuranceType)}
                  className={`inline-block rounded-lg px-4 py-2 text-sm font-bold transition-colors ${b.ctaStyle}`}
                >
                  {b.cta} →
                </button>
              </div>
            </AnimatedItem>
          ))}
        </AnimatedGroup>
      </div>
    </AnimatedSection>
  );
}
