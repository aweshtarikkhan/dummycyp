"use client";

import { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { faqs } from "@/data/faqs";
import type { InsuranceCategory } from "@/types";
import { AnimatedSection } from "@/components/motion";
import { AnimatedGroup, AnimatedItem } from "@/components/motion/AnimatedGroup";
import { EASE_INOUT } from "@/lib/motion";

interface FAQProps {
  category?: InsuranceCategory | "general";
  title?: string;
  limit?: number;
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-neutral-200 last:border-0">
      <button
        className="flex w-full cursor-pointer items-center justify-between px-5 py-4 text-left text-sm font-medium text-neutral-800 hover:bg-neutral-50 transition-colors"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <span>{question}</span>
        <m.span animate={{ rotate: open ? 180 : 0 }} transition={{ ease: EASE_INOUT, duration: 0.25 }} className="ml-4 shrink-0 text-neutral-400">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </m.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <m.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ ease: EASE_INOUT, duration: 0.28 }}
            style={{ overflow: "hidden" }}
          >
            <div className="px-5 pb-4 text-sm text-neutral-600 leading-relaxed">{answer}</div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ({ category = "general", title = "Frequently Asked Questions", limit = 6 }: FAQProps) {
  const items = faqs.filter((f) => f.category === category).slice(0, limit);
  if (items.length === 0) return null;

  return (
    <AnimatedSection as="section" className="py-16 bg-neutral-50">
      <div className="mx-auto max-w-3xl px-4">
        <AnimatedSection as="div" className="mb-8 text-center">
          <h2 className="font-display text-3xl font-bold text-neutral-900">{title}</h2>
        </AnimatedSection>
        <AnimatedGroup className="rounded-card border border-neutral-200 bg-white divide-y divide-neutral-200 overflow-hidden" stagger={0.05}>
          {items.map((f) => (
            <AnimatedItem key={f.id}>
              <FAQItem question={f.question} answer={f.answer} />
            </AnimatedItem>
          ))}
        </AnimatedGroup>
      </div>
    </AnimatedSection>
  );
}
