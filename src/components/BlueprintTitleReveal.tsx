"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Architectural outlined display title inspired by the kinetic "Developer" blueprint reveal
 * in the reference video, adapted to Md. Jahid Hasan's target role: "SOFTWARE ENGINEER".
 */
export function BlueprintTitleReveal() {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div
        data-testid="hero-professional-title"
        className="mt-4 inline-flex max-w-full flex-col rounded-xl border border-sky-500/25 bg-[var(--bg-elevated)]/60 px-3.5 py-2"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-sky-600 dark:text-sky-400">
          Discipline // Focus
        </span>
        <span
          className="mt-1 font-display text-2xl font-bold uppercase tracking-[0.08em] text-transparent sm:text-3xl lg:text-[2.45rem]"
          style={{
            WebkitTextStroke: "1.35px var(--accent-primary)",
          }}
        >
          SOFTWARE ENGINEER
        </span>
      </div>
    );
  }

  return (
    <div
      data-testid="hero-professional-title"
      className="relative mt-4 inline-block max-w-full overflow-hidden rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3"
    >
      {/* Blueprint construction wireframe box that draws in, holds briefly, then settles */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0.9 }}
        animate={{ scaleX: 1, opacity: [0.95, 0.85, 0.28] }}
        transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "left center" }}
        className="pointer-events-none absolute inset-0 rounded-xl border border-sky-400/55 bg-sky-500/[0.04]"
      />

      {/* Corner blueprint crosshair ticks */}
      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.9, 0.4] }}
        transition={{ duration: 1.2, delay: 0.1 }}
        className="pointer-events-none absolute top-0 left-0 h-2.5 w-2.5 border-t-2 border-l-2 border-sky-400"
      />
      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.9, 0.4] }}
        transition={{ duration: 1.2, delay: 0.15 }}
        className="pointer-events-none absolute right-0 bottom-0 h-2.5 w-2.5 border-r-2 border-b-2 border-indigo-400"
      />

      {/* Micro dimension tag */}
      <motion.div
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, delay: 0.12 }}
        className="relative z-10 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-sky-600 dark:text-sky-400"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
        <span>Target Role // Blueprint</span>
      </motion.div>

      {/* Outlined kinetic typography matching reference video stroke reveal */}
      <div className="relative z-10 mt-1">
        {/* Wireframe stroke outline underneath */}
        <motion.span
          aria-hidden="true"
          initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0.95 }}
          animate={{ clipPath: "inset(0 0% 0 0)", opacity: 0.95 }}
          transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="block font-display text-[1.42rem] leading-none font-bold uppercase tracking-[0.07em] text-transparent select-none sm:text-3xl lg:text-[2.45rem]"
          style={{
            WebkitTextStroke: "1.35px var(--accent-primary)",
          }}
        >
          SOFTWARE ENGINEER
        </motion.span>

        {/* Luminous gradient glaze resolving inside strokes */}
        <motion.span
          initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0 }}
          animate={{ clipPath: "inset(0 0% 0 0)", opacity: 0.26 }}
          transition={{ duration: 0.85, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-0 block bg-gradient-to-r from-sky-400 via-indigo-400 to-cyan-300 bg-clip-text font-display text-[1.42rem] leading-none font-bold uppercase tracking-[0.07em] text-transparent sm:text-3xl lg:text-[2.45rem]"
          aria-hidden="true"
        >
          SOFTWARE ENGINEER
        </motion.span>

        {/* Accessible screen-reader text */}
        <span className="sr-only">SOFTWARE ENGINEER</span>
      </div>
    </div>
  );
}
