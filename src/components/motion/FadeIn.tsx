"use client";

import { m } from "framer-motion";
import { EASE_OUT, DUR_BASE } from "@/lib/motion";

interface Props {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}

export default function FadeIn({ children, className, delay = 0, duration = DUR_BASE }: Props) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ ease: EASE_OUT, duration, delay }}
    >
      {children}
    </m.div>
  );
}
