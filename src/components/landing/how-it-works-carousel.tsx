"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { PhoneMockup } from "@/components/ui/phone-mockup";

const STEPS = [
  {
    badge: "Schritt 1",
    title: "Café auf der Karte finden",
    body: "Partnercafés in deiner Nähe entdecken, Favoriten speichern und Route planen — alles in einer Kartenansicht.",
  },
  {
    badge: "Schritt 2",
    title: "Account & Mitgliedschaft",
    body: "App laden, registrieren und Mitgliedschaft wählen — in wenigen Minuten ist dein Vorteil aktiv.",
  },
  {
    badge: "Schritt 3",
    title: "Vorteil einlösen",
    body: "Digitale Mitgliedskarte per Long-Press an der Theke — schnell, ohne QR-Code und ohne Extra-Hardware.",
  },
] as const;

/** Global scroll keyframes: idle → swing1 apex → settled → swing2 apex → settled → hold */
const K = [0, 0.16, 0.33, 0.49, 0.66, 1];

/** Snappy text windows (slide + fade) */
const T1_OUT = [0.15, 0.25] as const;
const T2_IN = [0.25, 0.35] as const;
const T2_OUT = [0.58, 0.66] as const;
const T3_IN = [0.58, 0.66] as const;

const SLIDE = 30;

export function HowItWorksCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const p = scrollYProgress;

  /**
   * Tight stack @ p=0: P0 (0,0) 0°, P1 (40,-20) 2°, P2 (80,-40) 4°
   */
  const phone0X = useTransform(p, K, [0, -140, 80, 60.6, 40, 40]);
  const phone0Y = useTransform(p, K, [0, -20, -40, -30, -20, -20]);
  const phone0Rotate = useTransform(p, K, [0, -8, 4, 3, 2, 2]);
  const phone0Scale = useTransform(p, K, [1, 0.92, 0.9, 0.925, 0.95, 0.95]);
  const phone0Z = useTransform(p, [0, 0.159, 0.16, 0.33, 0.49, 0.66, 1], [30, 30, 10, 10, 20, 20, 20]);

  const phone1X = useTransform(p, K, [40, 20.6, 0, -140, 80, 80]);
  const phone1Y = useTransform(p, K, [-20, -10, 0, -20, -40, -40]);
  const phone1Rotate = useTransform(p, K, [2, 1, 0, -8, 4, 4]);
  const phone1Scale = useTransform(p, K, [0.95, 0.975, 1, 0.92, 0.9, 0.9]);
  const phone1Z = useTransform(
    p,
    [0, 0.159, 0.16, 0.33, 0.489, 0.49, 0.66, 1],
    [20, 25, 26, 30, 30, 10, 10, 10],
  );

  const phone2X = useTransform(p, K, [80, 60.6, 40, 20.6, 0, 0]);
  const phone2Y = useTransform(p, K, [-40, -30, -20, -10, 0, 0]);
  const phone2Rotate = useTransform(p, K, [4, 2, 2, 1, 0, 0]);
  const phone2Scale = useTransform(p, K, [0.9, 0.925, 0.95, 0.975, 1, 1]);
  const phone2Z = useTransform(p, [0, 0.33, 0.66, 1], [10, 20, 30, 30]);

  /** Step 1: visible → slide up & out (0.15–0.25) */
  const step1Opacity = useTransform(p, [0, T1_OUT[0], T1_OUT[1], T1_OUT[1]], [1, 1, 0, 0]);
  const step1Y = useTransform(p, [0, T1_OUT[0], T1_OUT[1], T1_OUT[1]], [0, 0, -SLIDE, -SLIDE]);

  /** Step 2: below → in (0.25–0.35) → hold → out (0.58–0.66) */
  const step2Opacity = useTransform(
    p,
    [0, T2_IN[0], T2_IN[1], T2_OUT[0], T2_OUT[1], T2_OUT[1]],
    [0, 0, 1, 1, 0, 0],
  );
  const step2Y = useTransform(
    p,
    [0, T2_IN[0], T2_IN[1], T2_OUT[0], T2_OUT[1], T2_OUT[1]],
    [SLIDE, SLIDE, 0, 0, -SLIDE, -SLIDE],
  );

  /** Step 3: below → in (0.58–0.66) → hold */
  const step3Opacity = useTransform(p, [0, T3_IN[0], T3_IN[1], 1], [0, 0, 1, 1]);
  const step3Y = useTransform(p, [0, T3_IN[0], T3_IN[1], 1], [SLIDE, SLIDE, 0, 0]);

  const phoneLayer =
    "absolute inset-0 flex items-center justify-center will-change-transform [transform-style:preserve-3d]";

  return (
    <div
      ref={containerRef}
      className="relative h-[300vh] w-full snap-y snap-proximity"
      aria-label="So funktioniert Fyllup — Schritte per Scroll"
    >
      {/* Snap targets (proximity — no scroll-snap-stop; document scroll uses html snap-y) */}
      <div
        className="pointer-events-none absolute left-0 right-0 top-0 h-screen w-full snap-start"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-0 right-0 top-[100vh] h-screen w-full snap-start"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-0 right-0 top-[200vh] h-screen w-full snap-start"
        aria-hidden
      />

      <div className="sticky top-0 z-10 grid h-screen min-h-0 w-full grid-cols-1 overflow-x-clip overflow-y-hidden bg-white lg:grid-cols-2">
          {/* Phones */}
          <div className="relative flex h-full min-h-0 w-full items-center justify-center px-6 pb-8 pt-10 sm:px-10 lg:min-h-0 lg:px-14 lg:pb-0 lg:pt-0">
            <div
              className="pointer-events-none relative isolate h-[min(650px,70vh)] w-full max-w-[min(300px,85vw)] [perspective:1400px] lg:h-[min(650px,85vh)]"
              style={{ perspectiveOrigin: "50% 50%" }}
            >
              <motion.div
                className={phoneLayer}
                style={{
                  zIndex: phone0Z,
                  x: phone0X,
                  y: phone0Y,
                  rotate: phone0Rotate,
                  scale: phone0Scale,
                }}
              >
                <PhoneMockup imageSrc="/app-map.jpg" alt="Fyllup Map" />
              </motion.div>
              <motion.div
                className={phoneLayer}
                style={{
                  zIndex: phone1Z,
                  x: phone1X,
                  y: phone1Y,
                  rotate: phone1Rotate,
                  scale: phone1Scale,
                }}
              >
                <PhoneMockup imageSrc="/app-login.jpg" alt="Fyllup Anmeldung" />
              </motion.div>
              <motion.div
                className={phoneLayer}
                style={{
                  zIndex: phone2Z,
                  x: phone2X,
                  y: phone2Y,
                  rotate: phone2Rotate,
                  scale: phone2Scale,
                }}
              >
                <PhoneMockup imageSrc="/app-membercard.jpg" alt="Fyllup Mitgliedskarte" />
              </motion.div>
            </div>
          </div>

          {/* Text — slide + fade per step */}
          <div className="relative flex h-full min-h-0 flex-col justify-center px-6 py-8 lg:px-16 lg:py-0">
            <div className="relative min-h-[12rem] w-full max-lg:max-w-xl max-lg:mx-auto lg:min-h-[16rem]">
              <motion.div
                className="absolute inset-0 flex flex-col items-center text-center lg:items-start lg:text-left"
                style={{ opacity: step1Opacity, y: step1Y, pointerEvents: "none" }}
              >
                <span className="inline-flex rounded-2xl bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                  {STEPS[0].badge}
                </span>
                <h3 className="mt-4 text-xl font-bold text-zinc-950 md:text-2xl">
                  {STEPS[0].title}
                </h3>
                <p className="mt-3 text-sm font-medium leading-relaxed text-zinc-600 md:text-base">
                  {STEPS[0].body}
                </p>
              </motion.div>
              <motion.div
                className="absolute inset-0 flex flex-col items-center text-center lg:items-start lg:text-left"
                style={{ opacity: step2Opacity, y: step2Y, pointerEvents: "none" }}
              >
                <span className="inline-flex rounded-2xl bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                  {STEPS[1].badge}
                </span>
                <h3 className="mt-4 text-xl font-bold text-zinc-950 md:text-2xl">
                  {STEPS[1].title}
                </h3>
                <p className="mt-3 text-sm font-medium leading-relaxed text-zinc-600 md:text-base">
                  {STEPS[1].body}
                </p>
              </motion.div>
              <motion.div
                className="absolute inset-0 flex flex-col items-center text-center lg:items-start lg:text-left"
                style={{ opacity: step3Opacity, y: step3Y, pointerEvents: "none" }}
              >
                <span className="inline-flex rounded-2xl bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                  {STEPS[2].badge}
                </span>
                <h3 className="mt-4 text-xl font-bold text-zinc-950 md:text-2xl">
                  {STEPS[2].title}
                </h3>
                <p className="mt-3 text-sm font-medium leading-relaxed text-zinc-600 md:text-base">
                  {STEPS[2].body}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
    </div>
  );
}
