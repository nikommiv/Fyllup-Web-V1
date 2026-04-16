"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { PhoneMockup } from "@/components/ui/phone-mockup";

const FEATURES = [
  {
    eyebrow: "01 / FLEXIBILITÄT",
    title: "Volle Kontrolle über dein Angebot",
    body: "Lege Start- und Endzeiten fest, bestimme dein Maximalkontingent und erhalte automatisierte Reports. Du bleibst zu jeder Zeit der Chef im Ring.",
    imageSrc: "/partner-settings.jpg",
    imageAlt: "Fyllup Partner — Einstellungen und Kontrolle",
  },
  {
    eyebrow: "02 / MARKETING",
    title: "Zusätzliche Club-Angebote",
    body: "Pushe deinen Umsatz an flauen Tagen. Biete Fyllup-Membern exklusive Specials – wie 50% auf Croissants am Dienstag – und steigere deine Auslastung gezielt.",
    imageSrc: "/partner-offers.jpg",
    imageAlt: "Fyllup Partner — Club-Angebote",
  },
  {
    eyebrow: "03 / ANALYTICS",
    title: "Performance in Echtzeit",
    body: "Verfolge Scans, generierten Umsatz und Kundenbewertungen live. Lerne deine treuesten Gäste kennen und optimiere dein Geschäft auf Basis echter Daten.",
    imageSrc: "/partner-stats.jpg",
    imageAlt: "Fyllup Partner — Statistiken",
  },
] as const;

/** Matches HowItWorksCarousel — card stack swing keyframes */
const K = [0, 0.16, 0.33, 0.49, 0.66, 1];

const T1_OUT = [0.15, 0.25] as const;
const T2_IN = [0.25, 0.35] as const;
const T2_OUT = [0.58, 0.66] as const;
const T3_IN = [0.58, 0.66] as const;

/** Deeper travel + spring on wrapper Y for dynamic entrance */
const SLIDE = 50;

const springConfig = { stiffness: 420, damping: 32, mass: 0.55 };

export function PartnerFeaturesCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const p = scrollYProgress;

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

  const step1Opacity = useTransform(p, [0, T1_OUT[0], T1_OUT[1], T1_OUT[1]], [1, 1, 0, 0]);
  const step1YRaw = useTransform(p, [0, T1_OUT[0], T1_OUT[1], T1_OUT[1]], [0, 0, -SLIDE, -SLIDE]);
  const step1Y = useSpring(step1YRaw, springConfig);

  const step2Opacity = useTransform(
    p,
    [0, T2_IN[0], T2_IN[1], T2_OUT[0], T2_OUT[1], T2_OUT[1]],
    [0, 0, 1, 1, 0, 0],
  );
  const step2YRaw = useTransform(
    p,
    [0, T2_IN[0], T2_IN[1], T2_OUT[0], T2_OUT[1], T2_OUT[1]],
    [SLIDE, SLIDE, 0, 0, -SLIDE, -SLIDE],
  );
  const step2Y = useSpring(step2YRaw, springConfig);

  const step3Opacity = useTransform(p, [0, T3_IN[0], T3_IN[1], 1], [0, 0, 1, 1]);
  const step3YRaw = useTransform(p, [0, T3_IN[0], T3_IN[1], 1], [SLIDE, SLIDE, 0, 0]);
  const step3Y = useSpring(step3YRaw, springConfig);

  /** Staggered sub-motion on Y (eyebrow → title → body) during step in/out windows */
  const s1EyebrowY = useTransform(p, [0, T1_OUT[0], T1_OUT[1]], [0, 0, -8]);
  const s1TitleY = useTransform(p, [0, T1_OUT[0], T1_OUT[1]], [0, 0, -14]);
  const s1BodyY = useTransform(p, [0, T1_OUT[0], T1_OUT[1]], [0, 0, -22]);

  const s2EyebrowY = useTransform(p, [0, 0.25, 0.29, 0.35, 0.58, 0.62, 0.66], [0, 18, 0, 0, 0, -6, -10]);
  const s2TitleY = useTransform(p, [0, 0.25, 0.31, 0.35, 0.58, 0.63, 0.66], [0, 32, 0, 0, 0, -10, -18]);
  const s2BodyY = useTransform(p, [0, 0.25, 0.33, 0.35, 0.58, 0.64, 0.66], [0, 46, 0, 0, 0, -14, -24]);

  const s3EyebrowY = useTransform(p, [0, 0.58, 0.62, 0.66, 1], [0, 18, 0, 0, 0]);
  const s3TitleY = useTransform(p, [0, 0.58, 0.63, 0.66, 1], [0, 32, 0, 0, 0]);
  const s3BodyY = useTransform(p, [0, 0.58, 0.64, 0.66, 1], [0, 46, 0, 0, 0]);

  const phoneLayer =
    "absolute inset-0 flex items-center justify-center will-change-transform [transform-style:preserve-3d]";

  const titleClass =
    "mb-6 bg-gradient-to-br from-white via-white to-zinc-200 bg-clip-text text-4xl font-bold tracking-tight text-transparent lg:text-5xl";
  const bodyClass = "text-lg leading-relaxed text-zinc-400";
  const eyebrowClass =
    "mb-3 text-sm font-bold uppercase tracking-widest text-[#b1b6f6]";

  return (
    <div
      ref={containerRef}
      className="relative h-[300vh] w-[100vw] ml-[calc(50%-50vw)] snap-y snap-proximity"
      aria-label="Partner-App — Features per Scroll"
    >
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

      <div className="sticky top-0 h-screen w-full bg-black bg-[radial-gradient(ellipse_at_0%_50%,rgba(177,182,246,0.18)_0%,transparent_50%)] overflow-hidden">
        <div className="relative z-10 mx-auto grid h-full min-h-0 w-full max-w-7xl grid-cols-1 lg:grid-cols-2">
          {/* LEFT — staggered copy */}
          <div className="relative isolate flex h-full min-h-0 flex-col justify-center overflow-hidden px-6 py-8 lg:px-16 lg:py-0">
            <div className="relative min-h-[14rem] w-full max-lg:mx-auto max-lg:max-w-xl lg:min-h-[18rem]">
            <motion.div
              className="absolute inset-0 flex flex-col items-center text-center lg:items-start lg:text-left"
              style={{ opacity: step1Opacity, y: step1Y, pointerEvents: "none" }}
            >
              <motion.span className={eyebrowClass} style={{ y: s1EyebrowY }}>
                {FEATURES[0].eyebrow}
              </motion.span>
              <motion.h3 className={titleClass} style={{ y: s1TitleY }}>
                {FEATURES[0].title}
              </motion.h3>
              <motion.p className={bodyClass} style={{ y: s1BodyY }}>
                {FEATURES[0].body}
              </motion.p>
            </motion.div>
            <motion.div
              className="absolute inset-0 flex flex-col items-center text-center lg:items-start lg:text-left"
              style={{ opacity: step2Opacity, y: step2Y, pointerEvents: "none" }}
            >
              <motion.span className={eyebrowClass} style={{ y: s2EyebrowY }}>
                {FEATURES[1].eyebrow}
              </motion.span>
              <motion.h3 className={titleClass} style={{ y: s2TitleY }}>
                {FEATURES[1].title}
              </motion.h3>
              <motion.p className={bodyClass} style={{ y: s2BodyY }}>
                {FEATURES[1].body}
              </motion.p>
            </motion.div>
            <motion.div
              className="absolute inset-0 flex flex-col items-center text-center lg:items-start lg:text-left"
              style={{ opacity: step3Opacity, y: step3Y, pointerEvents: "none" }}
            >
              <motion.span className={eyebrowClass} style={{ y: s3EyebrowY }}>
                {FEATURES[2].eyebrow}
              </motion.span>
              <motion.h3 className={titleClass} style={{ y: s3TitleY }}>
                {FEATURES[2].title}
              </motion.h3>
              <motion.p className={bodyClass} style={{ y: s3BodyY }}>
                {FEATURES[2].body}
              </motion.p>
            </motion.div>
          </div>
        </div>

        {/* RIGHT — phones */}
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
              <PhoneMockup imageSrc={FEATURES[0].imageSrc} alt={FEATURES[0].imageAlt} />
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
              <PhoneMockup imageSrc={FEATURES[1].imageSrc} alt={FEATURES[1].imageAlt} />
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
              <PhoneMockup imageSrc={FEATURES[2].imageSrc} alt={FEATURES[2].imageAlt} />
            </motion.div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
