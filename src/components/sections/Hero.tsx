"use client";

import Link from "next/link";
import { useState, useEffect, useCallback } from "react";
import { m, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/cn";
import FadeIn from "@/components/motion/FadeIn";
import { EASE_OUT } from "@/lib/motion";
import { useEnquiry } from "@/components/enquiry/EnquiryContext";
import type { InsuranceType } from "@/components/enquiry/EnquiryContext";

/* ─── Quote form config ─────────────────────────────────────────── */
const categories = [
  { id: "health",     label: "Health",     href: "/health-insurance", emoji: "❤️" },
  { id: "term",       label: "Term Life",  href: "/term-insurance",   emoji: "☂️" },
  { id: "car",        label: "Car",        href: "/car-insurance",    emoji: "🚗" },
  { id: "investment", label: "Investment", href: "/investment",       emoji: "📈" },
];

const fields: Record<string, { label: string; placeholder: string; type: string }> = {
  health:     { label: "Age of eldest member",    placeholder: "e.g. 35",         type: "number" },
  term:       { label: "Your age",                placeholder: "e.g. 28",         type: "number" },
  car:        { label: "Car registration number", placeholder: "e.g. MP09AB1234", type: "text"   },
  investment: { label: "Monthly investment (₹)",  placeholder: "e.g. 5000",       type: "number" },
};

const hrefs: Record<string, string> = {
  health: "/health-insurance", term: "/term-insurance",
  car: "/car-insurance", investment: "/investment",
};

/* ─── Slider slides ─────────────────────────────────────────────── */
const slides = [
  {
    id: "investment",
    badge: "🎯 Smart Investment Plan",
    title: "Invest just",
    highlight: "₹1,000/mo",
    sub: "and get up to",
    accent: "₹1 Crore",
    footer: "guaranteed returns at maturity",
    cta: "Explore Plans →",
    ctaHref: "/investment?start=1",
    bg: "from-violet-600 to-purple-900",
    accentColor: "text-yellow-300",
    stats: [
      { v: "Tax Free", l: "Maturity" },
      { v: "80C",      l: "Benefit"  },
    ],
  },
  {
    id: "health",
    badge: "❤️ Health Insurance",
    title: "Cover your family",
    highlight: "₹10 Lakh",
    sub: "starting from just",
    accent: "₹892/month",
    footer: "14,000+ cashless hospitals across India",
    cta: "Compare Plans →",
    ctaHref: "/health-insurance?start=1",
    bg: "from-rose-700 to-rose-900",
    accentColor: "text-rose-200",
    stats: [
      { v: "₹0 Co-pay", l: "Plans available" },
      { v: "14,000+",   l: "Hospitals"       },
    ],
  },
  {
    id: "term",
    badge: "☂️ Term Life Insurance",
    title: "Get ₹1 Crore cover",
    highlight: "@ ₹732/mo",
    sub: "99.5% claim settlement ratio",
    accent: "Secure Your Family",
    footer: "Pure protection — no maturity, lowest premium",
    cta: "Get Term Quote →",
    ctaHref: "/term-insurance?start=1",
    bg: "from-emerald-700 to-emerald-950",
    accentColor: "text-emerald-200",
    stats: [
      { v: "99.5%",  l: "Claim ratio" },
      { v: "₹732",   l: "Per month"   },
    ],
  },
  {
    id: "car",
    badge: "🚗 Car Insurance",
    title: "Renew car insurance",
    highlight: "in 2 minutes",
    sub: "zero paperwork — 100% online",
    accent: "₹2,400/yr TP",
    footer: "10,000+ cashless garages · Zero depreciation option",
    cta: "Renew Now →",
    ctaHref: "/car-insurance?start=1",
    bg: "from-indigo-700 to-indigo-950",
    accentColor: "text-indigo-200",
    stats: [
      { v: "10,000+", l: "Garages"   },
      { v: "NCB 50%", l: "Available" },
    ],
  },
];

const TYPE_MAP: Record<string, InsuranceType> = {
  health: "Health Insurance",
  term: "Term Life Insurance",
  car: "Car Insurance",
  investment: "Investment Plans",
};

export default function Hero() {
  const [active, setActive] = useState("health");
  const [inputVal, setInputVal] = useState("");
  const [slide, setSlide] = useState(0);
  const [animating, setAnimating] = useState(false);
  const { openEnquiry } = useEnquiry();

  const goTo = useCallback((idx: number) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setSlide(idx);
      setAnimating(false);
    }, 250);
  }, [animating]);

  const next = useCallback(() => goTo((slide + 1) % slides.length), [slide, goTo]);
  const prev = useCallback(() => goTo((slide - 1 + slides.length) % slides.length), [slide, goTo]);

  // Auto-advance every 4 s
  useEffect(() => {
    const id = setInterval(next, 4000);
    return () => clearInterval(id);
  }, [next]);

  const field = fields[active];
  const current = slides[slide];

  return (
    <section className="bg-white border-b border-neutral-100">
      {/* Top accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-brand-700 via-brand-600 to-accent-500" />

      <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* ── Left: quote form ───────────────────────────── */}
          <div>
            <FadeIn delay={0.05}>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                🏅 20+ Insurers &nbsp;·&nbsp; IRDAI Licensed &nbsp;·&nbsp; ₹0 Extra Cost
              </div>
            </FadeIn>

            <FadeIn delay={0.12}>
              <h1 className="font-display text-4xl md:text-[2.75rem] font-bold leading-tight text-neutral-900 mb-4">
                Let&apos;s choose<br />
                the{" "}
                <span className="relative inline-block">
                  <span className="gradient-text">Best Insurance</span>
                  <svg className="absolute -bottom-1 left-0 w-full" height="5" viewBox="0 0 200 5" preserveAspectRatio="none">
                    <m.path
                      d="M0 3 Q50 0 100 3 Q150 6 200 3"
                      stroke="#C96A1E"
                      strokeWidth="3"
                      fill="none"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ pathLength: { delay: 0.55, duration: 0.7, ease: EASE_OUT }, opacity: { delay: 0.55, duration: 0.1 } }}
                    />
                  </svg>
                </span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="text-neutral-500 text-base mb-8">
                Compare &amp; save big on premiums from India&apos;s leading Insurers
              </p>
            </FadeIn>

            {/* Quote widget */}
            <div className="rounded-2xl bg-white border-2 border-neutral-200 shadow-[0_4px_24px_rgba(32,98,174,0.08)] overflow-hidden max-w-md">
              <div className="flex bg-neutral-50 border-b-2 border-neutral-200">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => { setActive(cat.id); setInputVal(""); }}
                    className={cn(
                      "flex-1 flex flex-col items-center py-3 gap-0.5 text-xs font-bold border-b-2 -mb-0.5 transition-all",
                      active === cat.id
                        ? "border-accent-500 text-accent-600 bg-white"
                        : "border-transparent text-neutral-400 hover:text-neutral-600 hover:bg-white/60"
                    )}
                  >
                    <span className="text-xl leading-none">{cat.emoji}</span>
                    {cat.label}
                  </button>
                ))}
              </div>
              <div className="p-5">
                <label className="block text-sm font-semibold text-neutral-700 mb-1.5">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder={field.placeholder}
                  className="w-full h-11 rounded-xl border-2 border-neutral-200 px-4 text-sm font-medium focus:outline-none focus:ring-0 focus:border-brand-600 mb-4 transition-colors placeholder:text-neutral-300"
                />
                <button
                  onClick={() => {
                    const inputContext = inputVal
                      ? `${fields[active].label}: ${inputVal}`
                      : undefined;
                    openEnquiry(TYPE_MAP[active], inputContext);
                  }}
                  className="flex items-center justify-center gap-2 w-full rounded-xl bg-accent-500 py-3 text-sm font-bold text-white hover:bg-accent-600 transition-colors"
                >
                  Check Premiums
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
                <p className="mt-2 text-center text-[11px] text-neutral-400">
                  No spam. No hidden charges. 100% free.
                </p>
              </div>
            </div>
          </div>

          {/* ── Right: promo slider ─────────────────────────── */}
          <div className="hidden lg:flex flex-col items-center gap-4">

            {/* Slide card */}
            <div className="relative w-full max-w-sm">
              <AnimatePresence mode="wait">
                <m.div
                  key={slide}
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -16, scale: 0.97 }}
                  transition={{ ease: EASE_OUT, duration: 0.38 }}
                  className={cn("relative rounded-3xl overflow-hidden bg-gradient-to-br p-8 text-white shadow-[0_8px_32px_rgba(0,0,0,0.18)]", current.bg)}
                  style={{ minHeight: 300 }}
                >
                {/* Decorative circles */}
                <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/5 translate-x-1/3 -translate-y-1/3 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-white/5 -translate-x-1/3 translate-y-1/3 pointer-events-none" />

                <div className="relative">
                  <m.span initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1, ease: EASE_OUT }}
                    className="inline-block rounded-xl bg-white/15 border border-white/20 px-3 py-1.5 text-xs font-bold mb-5">
                    {current.badge}
                  </m.span>

                  <div className="text-sm text-white/70 font-medium mb-0.5">{current.title}</div>
                  <div className="font-display text-4xl font-extrabold tracking-tight mb-1">
                    {current.highlight}
                  </div>
                  <div className="text-sm text-white/70 mb-0.5">{current.sub}</div>
                  <div className={cn("font-display text-3xl font-extrabold mb-1", current.accentColor)}>
                    {current.accent}
                  </div>
                  <div className="text-xs text-white/60 mb-5">{current.footer}</div>

                  {/* Mini stats */}
                  <div className="flex gap-2 mb-6">
                    {current.stats.map((s) => (
                      <div key={s.l} className="flex-1 rounded-xl bg-white/10 border border-white/15 py-2 text-center">
                        <p className="text-sm font-extrabold text-white">{s.v}</p>
                        <p className="text-[10px] text-white/60">{s.l}</p>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => openEnquiry(TYPE_MAP[current.id] ?? "Other")}
                    className="inline-flex items-center gap-2 rounded-xl bg-white/20 hover:bg-white/30 border border-white/30 px-5 py-2.5 text-sm font-bold text-white transition-colors"
                  >
                    {current.cta}
                  </button>
                </div>
                </m.div>
              </AnimatePresence>

              {/* Prev / Next arrows */}
              <button
                onClick={prev}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5 w-10 h-10 rounded-full bg-white border border-neutral-200 shadow-md flex items-center justify-center text-neutral-600 hover:border-brand-400 hover:text-brand-700 transition-all"
                aria-label="Previous slide"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={next}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-5 w-10 h-10 rounded-full bg-white border border-neutral-200 shadow-md flex items-center justify-center text-neutral-600 hover:border-brand-400 hover:text-brand-700 transition-all"
                aria-label="Next slide"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Dot indicators */}
            <div className="flex items-center gap-2">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => goTo(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={cn(
                    "rounded-full transition-all duration-300",
                    i === slide
                      ? "w-6 h-2.5 bg-accent-500"
                      : "w-2.5 h-2.5 bg-neutral-300 hover:bg-neutral-400"
                  )}
                />
              ))}
            </div>

            {/* Progress bar */}
            <div className="w-full max-w-sm h-0.5 bg-neutral-200 rounded-full overflow-hidden">
              <div
                key={slide}
                className="h-full bg-accent-500 rounded-full"
                style={{
                  animation: "progress 4s linear forwards",
                  width: "0%",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes progress {
          from { width: 0% }
          to   { width: 100% }
        }
      `}</style>
    </section>
  );
}
