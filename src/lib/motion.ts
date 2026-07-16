import type { Variants, Transition } from "framer-motion";

// ─── Easings ─────────────────────────────────────────────────────────────────
export const EASE_OUT   = [0.16, 1, 0.3, 1] as const;
export const EASE_INOUT = [0.45, 0, 0.55, 1] as const;

// ─── Durations ───────────────────────────────────────────────────────────────
export const DUR_FAST = 0.18;
export const DUR_BASE = 0.32;
export const DUR_SLOW = 0.52;

// ─── Default transition ──────────────────────────────────────────────────────
export const defaultTransition: Transition = {
  ease: EASE_OUT,
  duration: DUR_BASE,
};

// ─── Viewport config (fire once, respect 80px margin) ────────────────────────
export const viewportOnce = { once: true, margin: "-80px 0px -80px 0px" } as const;

// ─── Variants ────────────────────────────────────────────────────────────────
export const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { ease: EASE_OUT, duration: DUR_BASE } },
};

export const fadeIn: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { ease: EASE_OUT, duration: DUR_BASE } },
};

export const fadeDown: Variants = {
  hidden:  { opacity: 0, y: -16 },
  visible: { opacity: 1, y: 0, transition: { ease: EASE_OUT, duration: DUR_BASE } },
};

export const scaleIn: Variants = {
  hidden:  { opacity: 0, scale: 0.94 },
  visible: { opacity: 1, scale: 1,  transition: { ease: EASE_OUT, duration: DUR_BASE } },
};

export const slideInLeft: Variants = {
  hidden:  { opacity: 0, x: -32 },
  visible: { opacity: 1, x: 0,  transition: { ease: EASE_OUT, duration: DUR_BASE } },
};

export const slideInRight: Variants = {
  hidden:  { opacity: 0, x: 32 },
  visible: { opacity: 1, x: 0, transition: { ease: EASE_OUT, duration: DUR_BASE } },
};

// ─── Stagger container factory ───────────────────────────────────────────────
export function staggerContainer(
  staggerChildren = 0.07,
  delayChildren   = 0.05,
): Variants {
  return {
    hidden:  {},
    visible: { transition: { staggerChildren, delayChildren } },
  };
}

// ─── Slide step variants (directional for multi-step forms) ──────────────────
export const stepEnterNext: Variants = {
  initial: { opacity: 0, x: 40  },
  animate: { opacity: 1, x: 0,  transition: { ease: EASE_OUT, duration: DUR_BASE } },
  exit:    { opacity: 0, x: -40, transition: { ease: EASE_INOUT, duration: DUR_FAST } },
};

export const stepEnterPrev: Variants = {
  initial: { opacity: 0, x: -40 },
  animate: { opacity: 1, x: 0,   transition: { ease: EASE_OUT, duration: DUR_BASE } },
  exit:    { opacity: 0, x: 40,  transition: { ease: EASE_INOUT, duration: DUR_FAST } },
};
