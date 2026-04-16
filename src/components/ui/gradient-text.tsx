"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type GradientTextProps = {
  className?: string;
  children: React.ReactNode;
  as?: "span" | "div" | "p" | "h1" | "h2" | "h3";
};

const motionMap = {
  span: motion.span,
  div: motion.div,
  p: motion.p,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
} as const;

function GradientText({
  className,
  children,
  as: Component = "span",
}: GradientTextProps) {
  const MotionComponent = motionMap[Component] ?? motion.span;
  return (
    <MotionComponent
      className={cn(
        "relative inline-flex overflow-hidden bg-white text-gray-900",
        className
      )}
    >
      {children}
      <span className="pointer-events-none absolute inset-0 mix-blend-multiply">
        <span
          className="pointer-events-none absolute -top-1/2 h-[30vw] w-[30vw] bg-[hsl(var(--color-1))] blur-[1rem] mix-blend-overlay"
          style={{
            animation:
              "gradient-border 6s ease-in-out infinite, gradient-1 12s ease-in-out infinite alternate",
          }}
        />
        <span
          className="pointer-events-none absolute right-0 top-0 h-[30vw] w-[30vw] bg-[hsl(var(--color-2))] blur-[1rem] mix-blend-overlay"
          style={{
            animation:
              "gradient-border 6s ease-in-out infinite, gradient-2 12s ease-in-out infinite alternate",
          }}
        />
        <span
          className="pointer-events-none absolute bottom-0 left-0 h-[30vw] w-[30vw] bg-[hsl(var(--color-3))] blur-[1rem] mix-blend-overlay"
          style={{
            animation:
              "gradient-border 6s ease-in-out infinite, gradient-3 12s ease-in-out infinite alternate",
          }}
        />
        <span
          className="pointer-events-none absolute -bottom-1/2 right-0 h-[30vw] w-[30vw] bg-[hsl(var(--color-4))] blur-[1rem] mix-blend-overlay"
          style={{
            animation:
              "gradient-border 6s ease-in-out infinite, gradient-4 12s ease-in-out infinite alternate",
          }}
        />
      </span>
    </MotionComponent>
  );
}

export { GradientText };
