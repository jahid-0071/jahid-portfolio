"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { soundEngine } from "@/lib/soundEngine";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  scale?: number;
  className?: string;
  soundCue?: "card" | "milestone" | "none";
}

export function Reveal({
  children,
  delay = 0,
  y = 18,
  scale = 0.985,
  className = "",
  soundCue = "none",
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={`min-w-0 ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.54,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      onViewportEnter={() => {
        if (soundCue === "milestone") {
          soundEngine.playTimelineMilestone();
        } else if (soundCue === "card") {
          soundEngine.playCardPop();
        }
      }}
      className={`relative min-w-0 ${className}`}
    >
      {/* Subtle blueprint wireframe construction flash on viewport entry (inspired by reference video) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.55, scaleX: 0.92 }}
        whileInView={{ opacity: [0.55, 0.35, 0], scaleX: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.62, delay, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "left center" }}
        className="pointer-events-none absolute -inset-1 z-20 rounded-2xl border border-sky-400/35"
      />
      {children}
    </motion.div>
  );
}
