"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { BrandMark } from "@/components/BrandMark";

/**
 * Non-blocking initial blueprint intro overlay inspired by the opening frames
 * of the reference video: center monogram reticle + cyan horizontal baseline sweep.
 * Skipped automatically under prefers-reduced-motion.
 */
export function SiteBuildIntro() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = window.setTimeout(() => setVisible(false), 1350);
    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  if (shouldReduceMotion || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      data-testid="site-build-intro"
      initial={{ opacity: 0.92 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.5, delay: 0.85, ease: "easeOut" }}
      className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center overflow-hidden"
    >
      {/* Subtle center JH wireframe emblem echoing 00:00 of reference video */}
      <motion.div
        initial={{ scale: 0.82, opacity: 0.95 }}
        animate={{ scale: 1.18, opacity: 0 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-2 rounded-2xl border border-sky-400/40 bg-[var(--bg-elevated)]/70 px-5 py-4 shadow-[0_0_40px_rgba(56,189,248,0.28)] backdrop-blur-sm"
      >
        <BrandMark size={38} className="text-sky-400" />
        <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-sky-400">
          Building Interface
        </span>
      </motion.div>

      {/* Luminous cyan baseline scan sweeping horizontally along bottom edge */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0.9 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "left center" }}
        className="absolute right-0 bottom-0 left-0 h-[2px] bg-gradient-to-r from-sky-400 via-cyan-300 to-indigo-400 shadow-[0_0_18px_rgba(56,189,248,0.85)]"
      />
    </motion.div>
  );
}
