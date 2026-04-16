"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const mk = (d: number) => ({
  duration: d,
  repeat: Number.POSITIVE_INFINITY,
  repeatType: "loop" as const,
  ease: "easeInOut" as const,
});

/**
 * B2C mesh — pure white; compact saturated blobs; blur ~90–100px; grain ≤2%.
 */
export function AnimatedBg({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-0 z-[-1] overflow-hidden bg-white",
        className
      )}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-8 -top-8 h-[min(42vw,380px)] w-[min(42vw,380px)] rounded-full blur-[100px] md:h-[420px] md:w-[420px]"
        style={{
          background:
            "radial-gradient(circle closest-side, rgba(177,182,246,0.98) 0%, rgba(177,182,246,0.55) 42%, transparent 62%)",
        }}
        animate={{ opacity: [0.82, 1, 0.82] }}
        transition={mk(14)}
      />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute -bottom-10 -left-10 h-[min(38vw,340px)] w-[min(38vw,340px)] rounded-full blur-[90px] md:h-[380px] md:w-[380px]"
        style={{
          background:
            "radial-gradient(circle closest-side, rgba(138,148,230,0.95) 0%, rgba(177,182,246,0.45) 45%, transparent 65%)",
        }}
        animate={{ opacity: [0.8, 0.98, 0.8] }}
        transition={mk(17)}
      />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-[8%] top-[38%] h-[min(34vw,300px)] w-[min(34vw,300px)] rounded-full blur-[95px]"
        style={{
          background:
            "radial-gradient(circle closest-side, rgba(177,182,246,0.92) 0%, rgba(177,182,246,0.35) 48%, transparent 68%)",
        }}
        animate={{ opacity: [0.78, 0.96, 0.78], x: [0, 24, 0] }}
        transition={mk(18)}
      />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-[12%] right-[12%] h-[min(32vw,280px)] w-[min(32vw,280px)] rounded-full blur-[100px]"
        style={{
          background:
            "radial-gradient(circle closest-side, rgba(255,218,185,0.55) 0%, rgba(255,218,185,0.18) 50%, transparent 72%)",
        }}
        animate={{ opacity: [0.75, 0.92, 0.75] }}
        transition={mk(16)}
      />

      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <filter id="b2c-grain" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#b2c-grain)" opacity="0.015" />
      </svg>
    </div>
  );
}
