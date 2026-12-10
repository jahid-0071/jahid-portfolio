"use client";

import { Code2, Cpu, Layout, Server, Sparkles, Wrench } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { SKILL_CATEGORIES } from "@/data/skills";
import type { SkillCategory, SkillLearningStatus } from "@/types/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { soundEngine } from "@/lib/soundEngine";

const ICON_MAP: Record<SkillCategory["iconName"], typeof Code2> = {
  code: Code2,
  layout: Layout,
  server: Server,
  cpu: Cpu,
  wrench: Wrench,
  sparkles: Sparkles,
};

const STATUS_STYLE: Record<SkillLearningStatus, string> = {
  "Core Focus":
    "border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-300",
  Practicing:
    "border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300",
  "Building Foundation":
    "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  Exploring:
    "border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]",
};

export function SkillsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative border-t border-[var(--border-hairline)] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="02"
            eyebrow="Technical Interests & Skills"
            title="Technologies and domains I am actively studying."
            description="Organized honestly by domain and learning stage — focusing on depth of understanding rather than inflated scores."
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.iconName];
            return (
              <Reveal
                key={category.id}
                delay={idx * 0.06}
                soundCue={idx === 0 ? "card" : "none"}
              >
                <article className="surface-card-interactive flex h-full flex-col rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/25 bg-sky-500/10 text-sky-600 dark:text-sky-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {category.subtitle}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {category.items.map((item, itemIdx) => (
                      <motion.li
                        key={item.name}
                        initial={
                          shouldReduceMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: 10, scale: 0.94 }
                        }
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{
                          duration: 0.34,
                          delay: shouldReduceMotion
                            ? 0
                            : Math.min(idx * 0.04 + itemIdx * 0.035, 0.45),
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        onMouseEnter={() => soundEngine.playCardPop()}
                        className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-2.5 py-1.5 text-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/40"
                      >
                        <span className="font-medium text-[var(--text-primary)]">
                          {item.name}
                        </span>
                        {item.status ? (
                          <span
                            className={`rounded border px-1.5 py-0.5 font-mono text-[10px] ${STATUS_STYLE[item.status]}`}
                          >
                            {item.status}
                          </span>
                        ) : null}
                      </motion.li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
