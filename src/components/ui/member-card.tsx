"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

type MemberCardProps = {
  memberName?: string;
  memberSince?: string;
  className?: string;
};

const R = 40;
const CIRC = 2 * Math.PI * R;

/**
 * Premium membership surface with a “Hold to Redeem” affordance (visual-only demo).
 */
export function MemberCard({
  memberName = "Alex M.",
  memberSince = "Mitglied seit 2026",
  className = "",
}: MemberCardProps) {
  const [fill, setFill] = useState(0.38);
  const holdTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearHold = useCallback(() => {
    if (holdTimer.current) {
      clearInterval(holdTimer.current);
      holdTimer.current = null;
    }
    setFill(0.38);
  }, []);

  const startHold = useCallback(() => {
    clearHold();
    holdTimer.current = setInterval(() => {
      setFill((f) => {
        const next = Math.min(1, f + 0.045);
        if (next >= 1 && holdTimer.current) {
          clearInterval(holdTimer.current);
          holdTimer.current = null;
        }
        return next;
      });
    }, 32);
  }, [clearHold]);

  useEffect(() => () => clearHold(), [clearHold]);

  return (
    <div
      className={`flex w-full max-w-sm flex-col overflow-hidden rounded-2xl bg-white shadow-[0_24px_48px_-12px_rgba(15,23,42,0.12)] ring-1 ring-slate-200/80 ${className}`}
    >
      <div className="bg-primary px-6 pb-8 pt-6">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-foreground/75">
          Fyllup Club
        </p>
        <p className="mt-1 text-2xl font-bold tracking-tight text-primary-foreground">
          Mitgliedskarte
        </p>
        <p className="mt-3 text-sm font-medium text-primary-foreground/95">
          {memberName}
        </p>
        <p className="mt-0.5 text-xs font-medium text-primary-foreground/65">
          {memberSince}
        </p>
      </div>

      <div className="bg-slate-50 px-6 py-8">
        <p className="text-center text-xs font-semibold uppercase tracking-wide text-slate-500">
          Standortbasiert einlösen
        </p>

        <div className="relative mx-auto mt-6 flex h-36 w-36 items-center justify-center">
          <svg
            className="absolute inset-0 -rotate-90"
            viewBox="0 0 100 100"
            aria-hidden
          >
            <circle
              cx="50"
              cy="50"
              r={R}
              fill="none"
              stroke="currentColor"
              strokeWidth="5"
              className="text-slate-200"
            />
            <motion.circle
              cx="50"
              cy="50"
              r={R}
              fill="none"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              className="text-primary"
              strokeDasharray={CIRC}
              animate={{
                strokeDashoffset: CIRC * (1 - fill),
              }}
              transition={{ type: "tween", duration: 0.08 }}
            />
          </svg>
          <motion.button
            type="button"
            className="relative z-10 flex h-[5.25rem] w-[5.25rem] items-center justify-center rounded-full bg-primary px-2 text-center text-[10px] font-bold leading-snug text-primary-foreground shadow-lg shadow-primary/30 ring-4 ring-white"
            whileTap={{ scale: 0.97 }}
            onPointerDown={startHold}
            onPointerUp={clearHold}
            onPointerLeave={clearHold}
            onPointerCancel={clearHold}
            aria-label="Halten zum Einlösen (Demo)"
          >
            Halten zum Einlösen
          </motion.button>
        </div>

        <p className="mt-4 text-center text-xs font-medium text-slate-500">
          Halte den Button, um den Ring zu füllen — so bestätigst du deinen
          Besuch.
        </p>
      </div>
    </div>
  );
}
