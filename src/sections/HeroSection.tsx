"use client";

import { ArrowDown, ArrowUpRight, Compass, Mail } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { SITE_CONFIG } from "@/config/site";
import { HeroVisualFrame } from "@/components/HeroVisualFrame";
import { BlueprintTitleReveal } from "@/components/BlueprintTitleReveal";
import { Magnetic } from "@/components/Magnetic";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { TypewriterHeading } from "@/components/TypewriterHeading";
import { soundEngine } from "@/lib/soundEngine";

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const github = SITE_CONFIG.socials.find((s) => s.id === "github");
  const linkedin = SITE_CONFIG.socials.find((s) => s.id === "linkedin");

  const fadeProps = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      {/* Subtle architectural grid & ambient glow */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        aria-hidden="true"
        className="architectural-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black_40%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/4 h-[420px] w-[420px] rounded-full bg-sky-500/10 blur-[120px] dark:bg-sky-500/12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/5 bottom-12 h-[340px] w-[340px] rounded-full bg-indigo-500/8 blur-[120px] dark:bg-indigo-500/12"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Identity Column */}
          <div className="lg:col-span-7">
            <motion.div
              {...fadeProps(0.08)}
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-sky-600 dark:text-sky-400"
            >
              <span className="h-2 w-2 rounded-full bg-sky-400" />
              <span>{SITE_CONFIG.brand.title}</span>
            </motion.div>

            <motion.p
              {...fadeProps(0.16)}
              className="mt-6 font-mono text-sm font-medium uppercase tracking-[0.22em] text-[var(--text-secondary)]"
            >
              {SITE_CONFIG.brand.fullName}
            </motion.p>

            <BlueprintTitleReveal />

            <motion.h1
              {...fadeProps(0.22)}
              className="relative mt-4 font-display text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]"
            >
              {SITE_CONFIG.hero.headline.split("\n").map((line, idx) => (
                <span key={line} className="relative block">
                  {/* Subtle outlined wireframe typography underlayer revealing first like blueprint construction */}
                  {!shouldReduceMotion ? (
                    <motion.span
                      aria-hidden="true"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: [0, 0.42, 0.14] }}
                      transition={{
                        duration: 1.1,
                        delay: idx === 0 ? 0.08 : 0.42,
                        ease: "easeOut",
                      }}
                      style={{
                        WebkitTextStroke: "1px rgba(56, 189, 248, 0.45)",
                        color: "transparent",
                      }}
                      className="pointer-events-none absolute inset-0 select-none"
                    >
                      {line}
                    </motion.span>
                  ) : null}

                  <TypewriterHeading
                    text={line}
                    immediate
                    charDelayMs={30}
                    startDelayMs={idx === 0 ? 220 : 680}
                    textClassName={
                      idx === 1
                        ? "bg-gradient-to-r from-sky-500 via-indigo-400 to-cyan-400 bg-clip-text text-transparent dark:from-sky-300 dark:via-indigo-300 dark:to-cyan-300"
                        : ""
                    }
                  />
                </span>
              ))}
            </motion.h1>

            <motion.p
              {...fadeProps(0.36)}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
            >
              {SITE_CONFIG.hero.summary}
            </motion.p>

            {/* Primary Action Buttons */}
            <motion.div
              {...fadeProps(0.46)}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Magnetic>
                <a
                  href={SITE_CONFIG.hero.primaryCta.href}
                  onClick={() => soundEngine.playClick()}
                  className="focus-ring inline-flex items-center gap-2 rounded-xl bg-[var(--text-primary)] px-5 py-3 text-sm font-semibold text-[var(--bg-primary)] transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-92"
                >
                  <span>{SITE_CONFIG.hero.primaryCta.label}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href={SITE_CONFIG.hero.secondaryCta.href}
                  onClick={() => soundEngine.playClick()}
                  className="focus-ring inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/50"
                >
                  <Compass className="h-4 w-4 text-sky-500 dark:text-sky-400" />
                  <span>{SITE_CONFIG.hero.secondaryCta.label}</span>
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href={SITE_CONFIG.hero.tertiaryCta.href}
                  onClick={() => soundEngine.playClick()}
                  className="focus-ring inline-flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-transparent px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <Mail className="h-4 w-4" />
                  <span>{SITE_CONFIG.hero.tertiaryCta.label}</span>
                </a>
              </Magnetic>
            </motion.div>

            {/* Verified Social Links + Academic Metadata */}
            <motion.div
              {...fadeProps(0.56)}
              className="mt-10 flex flex-wrap items-center gap-4 border-t border-[var(--border-hairline)] pt-6"
            >
              {github && github.verified ? (
                <Magnetic strength={0.24} maxOffset={6}>
                  <a
                    href={github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-sky-400/40 hover:text-[var(--text-primary)]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      @{github.displayName}
                    </span>
                  </a>
                </Magnetic>
              ) : null}

              {linkedin && linkedin.verified ? (
                <Magnetic strength={0.24} maxOffset={6}>
                  <a
                    href={linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-sky-400/40 hover:text-[var(--text-primary)]"
                  >
                    <LinkedInIcon className="h-4 w-4 text-sky-500 dark:text-sky-400" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                  </a>
                </Magnetic>
              ) : null}

              {SITE_CONFIG.contact.email ? (
                <Magnetic strength={0.24} maxOffset={6}>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="focus-ring inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-sky-400/40 hover:text-[var(--text-primary)]"
                  >
                    <Mail className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
                    <span>{SITE_CONFIG.contact.email}</span>
                  </a>
                </Magnetic>
              ) : null}

              <div className="hidden h-4 w-px bg-[var(--border-hairline)] sm:block" />

              <span className="font-mono text-xs text-[var(--text-muted)]">
                {SITE_CONFIG.brand.university} · Expected{" "}
                {SITE_CONFIG.brand.expectedGraduation}
              </span>
            </motion.div>
          </div>

          {/* Right Portrait + 3D Orbital Column */}
          <motion.div
            {...fadeProps(0.26)}
            className="lg:col-span-5"
          >
            <HeroVisualFrame />
          </motion.div>
        </div>

        {/* Subtle Scroll Indicator */}
        <motion.div
          {...fadeProps(0.7)}
          className="mt-12 flex justify-center lg:mt-16"
        >
          <a
            href="#door-experience"
            aria-label="Scroll to Interactive Portal"
            className="focus-ring group inline-flex flex-col items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-mono uppercase tracking-[0.2em] text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
          >
            <span>Scroll</span>
            <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
