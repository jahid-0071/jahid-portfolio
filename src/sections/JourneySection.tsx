"use client";

import { CheckCircle2, Compass, Orbit } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { JOURNEY_MILESTONES } from "@/data/journey";
import type { JourneyPhase } from "@/types/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

const PHASE_META: Record<
  JourneyPhase,
  { label: string; badgeClass: string; dotClass: string; Icon: typeof CheckCircle2 }
> = {
  completed: {
    label: "Completed Milestone",
    badgeClass:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    dotClass: "border-emerald-400 bg-emerald-400/20 text-emerald-400",
    Icon: CheckCircle2,
  },
  current: {
    label: "In Progress",
    badgeClass:
      "border-sky-500/35 bg-sky-500/12 text-sky-700 dark:text-sky-300",
    dotClass: "border-sky-400 bg-sky-400/20 text-sky-400",
    Icon: Compass,
  },
  upcoming: {
    label: "Future Direction",
    badgeClass:
      "border-indigo-500/30 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300",
    dotClass: "border-indigo-400 bg-indigo-400/20 text-indigo-400",
    Icon: Orbit,
  },
};

export function JourneySection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="journey"
      className="relative border-t border-[var(--border-hairline)] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="03"
            eyebrow="Learning Journey"
            title="Milestones built step by step."
            description="A transparent timeline separating verified academic foundations completed so far from current study and upcoming goals."
          />
        </Reveal>

        <div className="relative mx-auto max-w-4xl">
          {/* Progressive vertical timeline spine */}
          <motion.div
            aria-hidden="true"
            initial={shouldReduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "top" }}
            className="absolute top-2 bottom-2 left-4 w-px bg-gradient-to-b from-emerald-400/70 via-sky-400/60 to-indigo-400/45 sm:left-6"
          />

          <ol className="space-y-8">
            {JOURNEY_MILESTONES.map((milestone, idx) => {
              const meta = PHASE_META[milestone.phase];
              const Icon = meta.Icon;

              return (
                <Reveal
                  key={milestone.id}
                  delay={idx * 0.08}
                  soundCue={idx === 0 ? "milestone" : "none"}
                >
                  <li className="relative pl-12 sm:pl-16">
                    {/* Sequential timeline marker */}
                    <motion.span
                      aria-hidden="true"
                      initial={
                        shouldReduceMotion
                          ? { scale: 1, opacity: 1 }
                          : { scale: 0.5, opacity: 0 }
                      }
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{
                        duration: 0.4,
                        delay: shouldReduceMotion ? 0 : idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`absolute top-6 left-0.5 flex h-7 w-7 items-center justify-center rounded-full border backdrop-blur-sm sm:left-2.5 sm:h-8 sm:w-8 ${meta.dotClass}`}
                    >
                      <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </motion.span>

                    <div className="surface-card-interactive rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-0.5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${meta.badgeClass}`}
                          >
                            {meta.label}
                          </span>
                          <span className="font-mono text-xs text-[var(--text-muted)]">
                            {milestone.category}
                          </span>
                        </div>
                        <span className="font-mono text-xs font-medium text-[var(--text-secondary)]">
                          {milestone.timeframe}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-lg font-semibold text-[var(--text-primary)] sm:text-xl">
                        {milestone.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {milestone.description}
                      </p>

                      {milestone.highlights.length > 0 ? (
                        <ul className="mt-4 space-y-1.5 border-t border-[var(--border-hairline)] pt-3.5">
                          {milestone.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs text-[var(--text-secondary)] sm:text-sm"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
