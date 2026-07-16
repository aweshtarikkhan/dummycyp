"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionValue, useSpring, useMotionValueEvent, useInView } from "framer-motion";

interface Props {
  value: number;
  format?: (n: number) => string;
  /** "viewport" = count on scroll enter (default); "value" = count on every prop change */
  start?: "viewport" | "value";
  className?: string;
}

const defaultFormat = (n: number) =>
  new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);

export default function CountUp({ value, format = defaultFormat, start = "viewport", className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px 0px" });
  const mv = useMotionValue(start === "viewport" ? 0 : value);
  const spring = useSpring(mv, { stiffness: 60, damping: 18, restDelta: 0.5 });
  const [display, setDisplay] = useState(start === "viewport" ? format(0) : format(value));

  useMotionValueEvent(spring, "change", (latest) => {
    setDisplay(format(Math.round(latest)));
  });

  useEffect(() => {
    if (start === "viewport" && isInView) {
      mv.set(value);
    }
  }, [isInView, start, value, mv]);

  useEffect(() => {
    if (start === "value") {
      mv.set(value);
    }
  }, [value, start, mv]);

  return <span ref={ref} className={className}>{display}</span>;
}
