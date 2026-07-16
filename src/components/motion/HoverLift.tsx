"use client";

import { m } from "framer-motion";

interface Props {
  children: React.ReactNode;
  className?: string;
  y?: number;
  scale?: number;
}

export default function HoverLift({ children, className, y = -2, scale = 1.02 }: Props) {
  return (
    <m.div
      className={className}
      whileHover={{ y, scale, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.98, transition: { duration: 0.1 } }}
    >
      {children}
    </m.div>
  );
}
