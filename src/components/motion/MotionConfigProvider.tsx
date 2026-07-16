"use client";

import { LazyMotion, domAnimation, MotionConfig } from "framer-motion";
import { EASE_OUT, DUR_BASE } from "@/lib/motion";

export default function MotionConfigProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig
        reducedMotion="user"
        transition={{ ease: EASE_OUT, duration: DUR_BASE }}
      >
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
