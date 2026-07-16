"use client";

import { m } from "framer-motion";
import type { Variants } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/motion";

interface Props {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
  delay?: number;
  as?: "section" | "div" | "article" | "aside";
}

export default function AnimatedSection({
  children,
  className,
  variants = fadeUp,
  delay = 0,
  as: Tag = "section",
}: Props) {
  const MotionTag = m[Tag] as typeof m.section;
  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={variants}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </MotionTag>
  );
}
