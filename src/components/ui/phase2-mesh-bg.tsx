"use client";

import { motion } from "framer-motion";

type B2CMeshVariant = "viewport" | "hero";

/** Pure white canvas; tight, saturated brand blobs (high α, ~90–100px blur); minimal grain. */
export function B2CMeshBg({ variant = "viewport" }: { variant?: B2CMeshVariant } = {}) {
  const rootClass =
    variant === "hero"
      ? "pointer-events-none absolute inset-0 z-[11] overflow-hidden bg-transparent"
      : "pointer-events-none fixed inset-0 z-0 overflow-hidden bg-white";

  return (
    <div className={rootClass} aria-hidden>
      <motion.div
        className="pointer-events-none absolute -right-8 -top-8 h-[min(42vw,380px)] w-[min(42vw,380px)] rounded-full blur-[100px] md:h-[420px] md:w-[420px]"
        style={{
          background:
            "radial-gradient(circle closest-side, rgba(177,182,246,0.98) 0%, rgba(177,182,246,0.55) 42%, transparent 62%)",
        }}
        animate={{ opacity: [0.82, 1, 0.82] }}
        transition={{
          duration: 14,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="pointer-events-none absolute -bottom-10 -left-10 h-[min(38vw,340px)] w-[min(38vw,340px)] rounded-full blur-[90px] md:h-[380px] md:w-[380px]"
        style={{
          background:
            "radial-gradient(circle closest-side, rgba(138,148,230,0.95) 0%, rgba(177,182,246,0.45) 45%, transparent 65%)",
        }}
        animate={{ opacity: [0.8, 0.98, 0.8] }}
        transition={{
          duration: 17,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 1,
        }}
      />
      <motion.div
        className="pointer-events-none absolute left-[8%] top-[38%] h-[min(34vw,300px)] w-[min(34vw,300px)] rounded-full blur-[95px]"
        style={{
          background:
            "radial-gradient(circle closest-side, rgba(177,182,246,0.92) 0%, rgba(177,182,246,0.35) 48%, transparent 68%)",
        }}
        animate={{ opacity: [0.78, 0.96, 0.78], x: [0, 24, 0] }}
        transition={{
          duration: 18,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 0.5,
        }}
      />
      <motion.div
        className="pointer-events-none absolute bottom-[12%] right-[12%] h-[min(32vw,280px)] w-[min(32vw,280px)] rounded-full blur-[100px]"
        style={{
          background:
            "radial-gradient(circle closest-side, rgba(255,218,185,0.55) 0%, rgba(255,218,185,0.18) 50%, transparent 72%)",
        }}
        animate={{ opacity: [0.75, 0.92, 0.75] }}
        transition={{
          duration: 16,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 2,
        }}
      />
      <NoiseOverlay id="b2c-grain-p2" opacity={0.015} />
    </div>
  );
}

export function B2BMeshBg() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-zinc-950"
      aria-hidden
    >
      <motion.div
        className="absolute -right-[15%] top-[0%] h-[min(120vw,920px)] w-[min(120vw,920px)] rounded-full blur-[140px]"
        style={{
          background:
            "radial-gradient(circle closest-side, rgba(177,182,246,0.52) 0%, rgba(177,182,246,0.12) 55%, transparent 72%)",
        }}
        animate={{
          x: [0, 28, 0],
          y: [0, 22, 0],
          opacity: [0.42, 0.62, 0.42],
        }}
        transition={{
          duration: 20,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute -left-[35%] top-[25%] h-[min(130vw,980px)] w-[min(130vw,980px)] rounded-full blur-[160px]"
        style={{
          background:
            "radial-gradient(circle closest-side, rgba(91,33,182,0.55) 0%, rgba(76,29,149,0.35) 50%, transparent 70%)",
        }}
        animate={{
          x: [0, -24, 0],
          opacity: [0.38, 0.55, 0.38],
        }}
        transition={{
          duration: 24,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 1,
        }}
      />
      <motion.div
        className="absolute bottom-[-25%] left-[10%] h-[min(115vw,880px)] w-[min(115vw,880px)] rounded-full blur-[150px]"
        style={{
          background:
            "radial-gradient(circle closest-side, rgba(49,46,129,0.58) 0%, rgba(30,27,75,0.4) 48%, transparent 68%)",
        }}
        animate={{
          y: [0, -26, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 22,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 2.5,
        }}
      />
      <motion.div
        className="absolute right-[10%] bottom-[8%] h-[min(90vw,560px)] w-[min(90vw,560px)] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle closest-side, rgba(177,182,246,0.35) 0%, transparent 65%)",
        }}
        animate={{ opacity: [0.25, 0.48, 0.25] }}
        transition={{
          duration: 15,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
      <NoiseOverlay id="b2b-grain-p2" opacity={0.015} />
    </div>
  );
}

function NoiseOverlay({
  id,
  opacity,
}: {
  id: string;
  opacity: number;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 z-[1]">
      <svg
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <filter id={id} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.7"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${id})`} opacity={opacity} />
      </svg>
    </div>
  );
}
