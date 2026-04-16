"use client";

import type React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type GradientBackgroundProps = React.ComponentProps<"div"> & {
  gradients?: string[];
  animationDuration?: number;
  animationDelay?: number;
  enableCenterContent?: boolean;
  overlay?: boolean;
  overlayOpacity?: number;
};

const Default_Gradients = [
  "linear-gradient(135deg, #ffffff 0%, #f8fafc 50%, #ffffff 100%)",
  "linear-gradient(135deg, #f8fafc 0%, #e8e9fc 30%, #f8fafc 100%)",
  "linear-gradient(135deg, #ffffff 0%, #f0f1fc 50%, #ffffff 100%)",
  "linear-gradient(135deg, #f8fafc 0%, #b1b6f6 15%, #e8e9fc 60%, #ffffff 100%)",
  "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
];

export function GradientBackground({
  children,
  className = "",
  gradients = Default_Gradients,
  animationDuration = 12,
  animationDelay = 0.5,
  overlay = false,
  overlayOpacity = 0,
}: GradientBackgroundProps) {
  return (
    <div
      className={cn(
        "relative min-h-screen w-full overflow-hidden",
        className
      )}
    >
      <motion.div
        className="absolute inset-0"
        style={{ background: gradients[0] }}
        animate={{ background: gradients }}
        transition={{
          delay: animationDelay,
          duration: animationDuration,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
      {overlay && overlayOpacity > 0 && (
        <div
          className="absolute inset-0 bg-white"
          style={{ opacity: overlayOpacity }}
        />
      )}
      {children && (
        <div className="relative z-10 min-h-screen w-full">{children}</div>
      )}
    </div>
  );
}
