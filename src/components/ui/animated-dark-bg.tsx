"use client";

import { motion } from "framer-motion";

const mk = (d: number) => ({
  duration: d,
  repeat: Number.POSITIVE_INFINITY,
  repeatType: "loop" as const,
  ease: "easeInOut" as const,
});

export function AnimatedDarkBg() {
  return (
    <div className="fixed inset-0 -z-20 overflow-hidden bg-zinc-950">
      {/* Deep indigo — top-right */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-56 -top-56 h-[1000px] w-[1000px] rounded-full bg-[#3730a3] opacity-55 blur-[210px]"
        animate={{ x: [0, 110, -75, 0], y: [0, -85, 65, 0], scale: [1, 1.15, 0.9, 1] }}
        transition={mk(26)}
      />

      {/* Deep violet — bottom-left */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -bottom-64 -left-64 h-[950px] w-[950px] rounded-full bg-[#4c1d95] opacity-50 blur-[200px]"
        animate={{ x: [0, -95, 65, 0], y: [0, 85, -60, 0], scale: [1, 0.91, 1.12, 1] }}
        transition={mk(30)}
      />

      {/* Brand lilac at low opacity — center glow */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-1/4 right-1/5 h-[750px] w-[750px] rounded-full bg-[#b1b6f6] opacity-[0.16] blur-[180px]"
        animate={{ x: [0, 60, -85, 0], y: [0, -65, 75, 0], scale: [1, 1.09, 0.93, 1] }}
        transition={mk(22)}
      />

      {/* Secondary indigo — mid-left */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/3 top-1/2 h-[650px] w-[650px] rounded-full bg-[#312e81] opacity-35 blur-[160px]"
        animate={{ x: [0, -50, 60, 0], y: [0, 50, -40, 0], scale: [1, 1.07, 0.96, 1] }}
        transition={mk(24)}
      />

      {/* ── SVG Grain Noise Overlay ──────────────────────────────────────────
          On dark glass the grain texture makes the bright inset highlights
          scatter like photons through frosted crystal, greatly increasing
          the perceived depth of the surface.
      ──────────────────────────────────────────────────────────────────── */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <filter id="b2b-grain" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#b2b-grain)" opacity="0.05" />
      </svg>
    </div>
  );
}
