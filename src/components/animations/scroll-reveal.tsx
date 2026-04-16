"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/** Shared spec for subtle in-view reveals (safe outside snap tracks). */
export const scrollRevealTransition = {
  duration: 0.6,
  ease: [0.16, 1, 0.3, 1] as const,
};

export const scrollRevealViewport = { once: true, amount: 0.2 as const };

export function ScrollReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  /** Delay in seconds (stagger). */
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={scrollRevealViewport}
      transition={{
        ...scrollRevealTransition,
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}
