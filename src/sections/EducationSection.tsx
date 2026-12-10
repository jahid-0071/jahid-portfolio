"use client";

import { BookOpen, Calendar, GraduationCap, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { EDUCATION } from "@/data/education";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

export function EducationSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="relative border-t border-[var(--border-hairline)] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="08"
            eyebrow="Education"
            title="Academic foundation."
          />
        </Reveal>

        <div className="space-y-6">
          {EDUCATION.map((edu, idx) => (
            <Reveal key={edu.id} delay={idx * 0.06} soundCue="milestone">
              <article className="surface-card relative overflow-hidden rounded-3xl p-6 sm:p-9 lg:p-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-indigo-500/8 blur-3xl"
                />

                <div className="relative z-10 grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-mono text-xs text-sky-600 dark:text-sky-300">
                      <GraduationCap className="h-3.5 w-3.5" />
                      <span>{edu.status}</span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                      {edu.institution}
                    </h3>
                    <p className="mt-1.5 text-lg font-medium text-sky-600 dark:text-sky-400">
                      {edu.degree}
                    </p>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      {edu.department}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-4 text-sm text-[var(--text-secondary)]">
                      <span className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-1.5 font-mono text-xs">
                        <Calendar className="h-3.5 w-3.5 text-sky-500 dark:text-sky-400" />
                        <span>Expected Graduation: {edu.expectedGraduation}</span>
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-1.5 font-mono text-xs">
                        <MapPin className="h-3.5 w-3.5 text-indigo-400" />
                        <span>{edu.location}</span>
                      </span>
                    </div>
                  </div>

                  <div className="space-y-5 lg:col-span-5">
                    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-5">
                      <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                        <BookOpen className="h-3.5 w-3.5 text-sky-400" />
                        <span>Study Focus</span>
                      </h4>
                      <div className="relative mt-3.5 pl-4">
                        <motion.div
                          aria-hidden="true"
                          initial={shouldReduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
                          whileInView={{ scaleY: 1 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                          style={{ transformOrigin: "top" }}
                          className="absolute top-1.5 bottom-1.5 left-1 w-px bg-gradient-to-b from-sky-400/70 to-indigo-400/20"
                        />
                        <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
                          {edu.focusAreas.map((area, aIdx) => (
                            <motion.li
                              key={area}
                              initial={
                                shouldReduceMotion
                                  ? { opacity: 1 }
                                  : { opacity: 0, x: -8 }
                              }
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true, amount: 0.2 }}
                              transition={{
                                duration: 0.38,
                                delay: shouldReduceMotion ? 0 : 0.08 + aIdx * 0.06,
                              }}
                              className="relative flex items-start gap-2"
                            >
                              <span
                                aria-hidden="true"
                                className="absolute top-2 -left-[15px] h-1.5 w-1.5 rounded-full bg-sky-400"
                              />
                              <span>{area}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {edu.verifiedActivities.length > 0 ? (
                      <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-5">
                        <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                          Verified Campus Participation
                        </h4>
                        <div className="relative mt-3.5 pl-4">
                          <motion.div
                            aria-hidden="true"
                            initial={shouldReduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
                            whileInView={{ scaleY: 1 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                            style={{ transformOrigin: "top" }}
                            className="absolute top-1.5 bottom-1.5 left-1 w-px bg-gradient-to-b from-indigo-400/70 to-sky-400/20"
                          />
                          <ul className="space-y-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                            {edu.verifiedActivities.map((act, vIdx) => (
                              <motion.li
                                key={act}
                                initial={
                                  shouldReduceMotion
                                    ? { opacity: 1 }
                                    : { opacity: 0, x: -8 }
                                }
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{
                                  duration: 0.38,
                                  delay: shouldReduceMotion ? 0 : 0.1 + vIdx * 0.07,
                                }}
                                className="relative flex items-start gap-2"
                              >
                                <span
                                  aria-hidden="true"
                                  className="absolute top-1.5 -left-[15px] h-1.5 w-1.5 rounded-full bg-indigo-400"
                                />
                                <span>{act}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
