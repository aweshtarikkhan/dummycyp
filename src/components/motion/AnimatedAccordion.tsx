"use client";

import { AnimatePresence, m } from "framer-motion";
import { EASE_INOUT } from "@/lib/motion";

interface Props {
  isOpen: boolean;
  children: React.ReactNode;
}

export default function AnimatedAccordion({ isOpen, children }: Props) {
  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <m.div
          key="content"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ ease: EASE_INOUT, duration: 0.28 }}
          style={{ overflow: "hidden" }}
        >
          {children}
        </m.div>
      )}
    </AnimatePresence>
  );
}
