"use client";

import Image from "next/image";
import { ArrowUpRight, FolderGit2, Layers, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { PROJECTS, PROJECTS_EMPTY_STATE } from "@/data/projects";
import { SITE_CONFIG } from "@/config/site";
import { GitHubIcon } from "@/components/SocialIcons";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

export function ProjectsSection() {
  const shouldReduceMotion = useReducedMotion();
  const github = SITE_CONFIG.socials.find((s) => s.id === "github");

  return (
    <section
      id="projects"
      className="relative border-t border-[var(--border-hairline)] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="05"
            eyebrow="Projects"
            title={
              PROJECTS.length > 0
                ? "Selected Engineering Work."
                : "Projects Coming Soon."
            }
            description={
              PROJECTS.length > 0
                ? "Practical software applications and technical builds."
                : "An intentional workspace reserved strictly for real software built from scratch — zero placeholder clones."
            }
          />
        </Reveal>

        {PROJECTS.length === 0 ? (
          <Reveal delay={0.08}>
            <div className="surface-card relative overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12">
              {/* Subtle blueprint radial glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl"
              />

              <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-mono text-xs text-sky-600 dark:text-sky-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{PROJECTS_EMPTY_STATE.badge}</span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                    {PROJECTS_EMPTY_STATE.heading}
                  </h3>

                  <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
                    {PROJECTS_EMPTY_STATE.description}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    {github && github.verified ? (
                      <a
                        href={github.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="focus-ring inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-sky-400/50"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>Follow on GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                      </a>
                    ) : null}

                    <a
                      href="#certificates"
                      className="focus-ring inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                    >
                      <span>View Verified Foundations</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                {/* Animated Blueprint / Upcoming Tracks */}
                <div className="lg:col-span-5">
                  <div
                    data-cursor="view"
                    className="rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-primary)]/70 p-5"
                  >
                    <div className="mb-4 flex items-center justify-between border-b border-[var(--border-hairline)] pb-3 font-mono text-xs text-[var(--text-muted)]">
                      <span className="flex items-center gap-2">
                        <FolderGit2 className="h-4 w-4 text-sky-400" />
                        <span>src/data/projects.ts</span>
                      </span>
                      <motion.span
                        animate={
                          shouldReduceMotion ? undefined : { opacity: [0.4, 1, 0.4] }
                        }
                        transition={{ duration: 2.2, repeat: Infinity }}
                        className="text-sky-500 dark:text-sky-400"
                      >
                        READY
                      </motion.span>
                    </div>

                    <ul className="space-y-3">
                      {PROJECTS_EMPTY_STATE.upcomingTracks.map((track, idx) => (
                        <li
                          key={track.label}
                          className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="flex items-center gap-2 font-display text-sm font-semibold text-[var(--text-primary)]">
                              <Layers className="h-3.5 w-3.5 text-indigo-400" />
                              {track.label}
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                              Track 0{idx + 1}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                            {track.detail}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.05}>
                <article
                  data-cursor="view"
                  className="surface-card-interactive flex h-full flex-col overflow-hidden rounded-2xl"
                >
                  {project.image ? (
                    <div className="relative aspect-video w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
                      <Image
                        src={project.image}
                        alt={`${project.title} preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                  ) : null}

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2 font-mono text-xs text-[var(--text-muted)]">
                      <span>{project.status}</span>
                      {project.year ? <span>{project.year}</span> : null}
                    </div>

                    <h3 className="mt-2 font-display text-xl font-semibold text-[var(--text-primary)]">
                      {project.title}
                    </h3>

                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center gap-3 border-t border-[var(--border-hairline)] pt-4">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="focus-ring inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          <span>Source</span>
                        </a>
                      ) : null}
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="focus-ring inline-flex items-center gap-1 text-xs font-medium text-sky-500 hover:text-sky-400"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
