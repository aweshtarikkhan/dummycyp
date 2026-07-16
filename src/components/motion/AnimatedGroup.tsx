"use client";

import { m } from "framer-motion";
import { staggerContainer, fadeUp, viewportOnce } from "@/lib/motion";
import type { Variants } from "framer-motion";

interface GroupProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}

export function AnimatedGroup({ children, className, stagger = 0.07, delay = 0.05 }: GroupProps) {
  return (
    <m.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerContainer(stagger, delay)}
    >
      {children}
    </m.div>
  );
}

interface ItemProps {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
}

export function AnimatedItem({ children, className, variants = fadeUp }: ItemProps) {
  return (
    <m.div className={className} variants={variants}>
      {children}
    </m.div>
  );
}
