"use client";

import React, { useRef } from "react";
import {
  useScroll,
  useTransform,
  motion,
  MotionValue,
} from "framer-motion";
import {
  UserPlus,
  CreditCard,
  Heart,
  Coffee,
  MapPin,
  Sparkles,
} from "lucide-react";

export const ContainerScroll = ({
  titleComponent,
  children,
}: {
  titleComponent: string | React.ReactNode;
  children: React.ReactNode;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const scaleDimensions = () => (isMobile ? [0.7, 0.9] : [1.05, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [20, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], scaleDimensions());
  const translate = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <div
      className="relative flex h-[60rem] items-center justify-center p-2 md:h-[80rem] md:p-20"
      ref={containerRef}
    >
      <div
        className="relative w-full py-10 md:py-40"
        style={{ perspective: "1000px" }}
      >
        <Header translate={translate} titleComponent={titleComponent} />
        <Card rotate={rotate} translate={translate} scale={scale}>
          {children}
        </Card>
      </div>
    </div>
  );
};

export const Header = ({
  translate,
  titleComponent,
}: {
  translate: MotionValue<number>;
  titleComponent: string | React.ReactNode;
}) => (
  <motion.div
    style={{ translateY: translate }}
    className="div mx-auto max-w-5xl text-center"
  >
    {titleComponent}
  </motion.div>
);

export const Card = ({
  rotate,
  scale,
  children,
}: {
  rotate: MotionValue<number>;
  scale: MotionValue<number>;
  translate: MotionValue<number>;
  children: React.ReactNode;
}) => (
  <motion.div
    style={{
      rotateX: rotate,
      scale,
      boxShadow:
        "0 0 0 1px rgba(177,182,246,0.15), 0 9px 20px rgba(177,182,246,0.08), 0 37px 37px rgba(0,0,0,0.04), 0 84px 50px rgba(0,0,0,0.02)",
    }}
    className="-mt-12 mx-auto h-[30rem] w-full max-w-5xl rounded-[30px] border border-gray-200/80 bg-white p-2 shadow-xl md:h-[40rem] md:p-6"
  >
    <div className="h-full w-full overflow-hidden rounded-2xl bg-gray-50/80 md:rounded-2xl md:p-4">
      {children}
    </div>
  </motion.div>
);

export function FyllupSystemBento() {
  const steps = [
    {
      title: "Mitglied werden",
      desc: "Wähle dein Abo — monatlich oder jährlich. Sofort aktiv.",
      icon: UserPlus,
      className: "md:col-span-2",
    },
    {
      title: "Member-Card zeigen",
      desc: "Zeige deine digitale Fyllup-Card im Partnercafé.",
      icon: CreditCard,
      className: "md:col-span-2",
    },
    {
      title: "50% sparen",
      desc: "Genieße dein Lieblingsgetränk zum halben Preis. Überall.",
      icon: Heart,
      className: "md:col-span-2",
    },
  ];

  return (
    <div className="grid h-full w-full grid-cols-1 gap-3 p-2 md:grid-cols-2 md:grid-rows-2 md:gap-4 md:p-4">
      {/* Large center visual */}
      <div className="flex flex-col items-center justify-center rounded-2xl bg-white/90 shadow-sm ring-1 ring-primary/10 md:col-span-2 md:row-span-1">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/15">
            <Coffee className="h-8 w-8 text-primary" />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-lg font-semibold text-gray-900">
              Fyllup Club
            </span>
            <span className="text-sm text-gray-600">
              50% auf alle Heißgetränke
            </span>
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <MapPin className="h-5 w-5 text-primary" />
          <span className="text-sm text-gray-600">100+ Partnercafés</span>
        </div>
      </div>
      {steps.map((step, i) => (
        <motion.div
          key={step.title}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 * i }}
          className={`flex flex-col items-center justify-center rounded-2xl border border-primary/15 bg-white p-6 text-center shadow-sm ${step.className}`}
        >
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15">
            <step.icon className="h-6 w-6 text-primary" />
          </div>
          <h3 className="font-semibold text-gray-900">{step.title}</h3>
          <p className="mt-1 text-sm text-gray-600">{step.desc}</p>
        </motion.div>
      ))}
      <div className="flex items-center justify-center gap-2 rounded-2xl bg-primary/5 md:col-span-2">
        <Sparkles className="h-6 w-6 text-primary" />
        <span className="text-sm font-medium text-primary">
          Einfach. Nachhaltig. Überall.
        </span>
      </div>
    </div>
  );
}
