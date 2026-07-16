"use client";

import { m } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import type { Variants } from "framer-motion";

interface Props {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
  hoverY?: number;
}

export default function AnimatedCard({ children, className, variants = fadeUp, hoverY = -4 }: Props) {
  return (
    <m.div
      className={className}
      variants={variants}
      whileHover={{
        y: hoverY,
        boxShadow: "0 12px 32px rgba(32,98,174,0.14)",
        transition: { duration: 0.2 },
      }}
      whileTap={{ scale: 0.99, transition: { duration: 0.1 } }}
    >
      {children}
    </m.div>
  );
}
