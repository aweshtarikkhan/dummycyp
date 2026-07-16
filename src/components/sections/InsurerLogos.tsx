"use client";

import { insurers } from "@/data/insurers";
import { AnimatedSection } from "@/components/motion";
import { AnimatedGroup, AnimatedItem } from "@/components/motion/AnimatedGroup";
import { fadeIn } from "@/lib/motion";

export default function InsurerLogos() {
  return (
    <AnimatedSection as="section" className="py-12 bg-white border-y border-neutral-100">
      <div className="mx-auto max-w-7xl px-4">
        <AnimatedSection as="div" className="mb-6 text-center">
          <h2 className="font-display text-2xl font-bold text-neutral-900 mb-1">Our Partners</h2>
          <p className="text-sm text-neutral-500">Leading insurers offering their best plans on our platform</p>
        </AnimatedSection>

        <AnimatedGroup className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-3 lg:gap-4 max-w-5xl mx-auto" stagger={0.03} delay={0}>
          {insurers.map((ins) => (
            <AnimatedItem key={ins.id} variants={fadeIn}>
              <div className="rounded-lg border border-neutral-200 bg-white p-2 flex items-center justify-center hover:border-brand-300 hover:shadow-sm transition-all group cursor-default aspect-[3/2]">
                <div className="w-full h-full relative flex items-center justify-center">
                  <img src={ins.logoPath} alt={ins.name} className="w-full h-full object-contain mix-blend-multiply" onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                    (e.target as HTMLImageElement).parentElement!.innerHTML = `<div class="w-full h-full rounded bg-brand-50 flex items-center justify-center"><span class="text-[10px] font-bold text-brand-700">${ins.name.slice(0, 4).toUpperCase()}</span></div>`;
                  }} />
                </div>
              </div>
            </AnimatedItem>
          ))}
        </AnimatedGroup>
      </div>
    </AnimatedSection>
  );
}
