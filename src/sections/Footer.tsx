"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUp, Mail, Sparkles } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SITE_CONFIG } from "@/config/site";
import { BrandMark } from "@/components/BrandMark";
import { InnovationWheel } from "@/components/InnovationWheel";
import { Magnetic } from "@/components/Magnetic";
import { ParticleBurst } from "@/components/ParticleBurst";
import { ParticleNameReveal } from "@/components/ParticleNameReveal";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { soundEngine } from "@/lib/soundEngine";

type FooterStage = "idle" | "name" | "wheel";

export function Footer() {
  const year = new Date().getFullYear();
  const shouldReduceMotion = useReducedMotion();
  const github = SITE_CONFIG.socials.find((s) => s.id === "github");
  const linkedin = SITE_CONFIG.socials.find((s) => s.id === "linkedin");
  const email = SITE_CONFIG.contact.email;

  const showcaseRef = useRef<HTMLDivElement | null>(null);
  const transitionLockRef = useRef(false);

  const [stage, setStage] = useState<FooterStage>("idle");
  const [nameMode, setNameMode] = useState<"auto" | "interactive">("auto");
  const [nameFormed, setNameFormed] = useState(false);
  const [disperseTrigger, setDisperseTrigger] = useState(0);
  const [cycleNonce, setCycleNonce] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const effectiveStage: FooterStage =
    shouldReduceMotion && stage === "idle" ? "wheel" : stage;

  // Automatic initial sequence on first scroll into footer: JAHID particles -> Innovation Wheel
  useEffect(() => {
    if (shouldReduceMotion) return;
    const el = showcaseRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStage((prev) => {
            if (prev === "idle") {
              transitionLockRef.current = true;
              setIsAnimating(true);
              setNameMode("auto");
              setNameFormed(false);
              soundEngine.playNameReveal();
              return "name";
            }
            return prev;
          });
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldReduceMotion]);

  const handleNameFormed = useCallback(() => {
    setNameFormed(true);
    if (nameMode === "interactive") {
      transitionLockRef.current = false;
      setIsAnimating(false);
    }
  }, [nameMode]);

  const handleNameComplete = useCallback(() => {
    transitionLockRef.current = false;
    setIsAnimating(false);
    setStage("wheel");
    setBurstKey((k) => k + 1);
    soundEngine.playWheelReveal();
  }, []);

  const handleWheelClick = () => {
    if (transitionLockRef.current || effectiveStage !== "wheel") return;
    soundEngine.playClick();
    soundEngine.playNameReveal();

    if (shouldReduceMotion) {
      setNameMode("interactive");
      setNameFormed(true);
      setStage("name");
      setCycleNonce((n) => n + 1);
      return;
    }

    transitionLockRef.current = true;
    setIsAnimating(true);
    setNameMode("interactive");
    setNameFormed(false);
    setDisperseTrigger(0);
    setCycleNonce((n) => n + 1);
    setStage("name");
  };

  const handleNameClick = () => {
    if (transitionLockRef.current || effectiveStage !== "name") return;
    if (nameMode !== "interactive" || !nameFormed) return;

    soundEngine.playClick();

    if (shouldReduceMotion) {
      setStage("wheel");
      setBurstKey((k) => k + 1);
      soundEngine.playWheelReveal();
      return;
    }

    transitionLockRef.current = true;
    setIsAnimating(true);
    setDisperseTrigger((d) => d + 1);
  };

  return (
    <footer
      id="footer-showcase"
      className="relative z-10 border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)]/75 pt-16 pb-10 backdrop-blur-sm"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Interactive Footer Showcase: Automatic (JAHID -> Wheel), then Click-to-Toggle (Wheel <-> JAHID) */}
        <div
          ref={showcaseRef}
          className="mb-14 flex flex-col items-center text-center"
        >
          <div className="mb-4 flex flex-col items-center gap-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-sky-600 dark:text-sky-400">
              Engineering Philosophy
            </p>
            <span
              data-testid="footer-toggle-hint"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)]/80 px-3 py-1 font-mono text-[10px] tracking-wider text-[var(--text-muted)]"
            >
              <Sparkles className="h-3 w-3 text-sky-400" />
              <span>
                {effectiveStage === "wheel"
                  ? "Click wheel to view JAHID particle reveal"
                  : nameMode === "interactive" && nameFormed
                    ? "Click JAHID to open Innovation Wheel"
                    : "Forming JAHID..."}
              </span>
            </span>
          </div>

          <div className="relative flex min-h-[395px] w-full items-center justify-center sm:min-h-[530px] lg:min-h-[580px]">
            <ParticleBurst triggerKey={burstKey} count={18} />

            <AnimatePresence mode="wait">
              {effectiveStage === "name" ? (
                <motion.div
                  key={`jahid-particle-reveal-${cycleNonce}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.32, ease: "easeOut" }}
                  className="flex w-full items-center justify-center"
                >
                  <button
                    type="button"
                    data-testid="footer-name-toggle"
                    onClick={handleNameClick}
                    disabled={isAnimating || nameMode === "auto"}
                    aria-label="JAHID particle formation — click to switch to the Innovation Wheel"
                    className={`focus-ring group relative flex w-full max-w-[720px] items-center justify-center rounded-3xl transition-transform duration-300 ${
                      !isAnimating && nameMode === "interactive"
                        ? "cursor-pointer hover:scale-[1.02]"
                        : "cursor-default"
                    }`}
                  >
                    <ParticleNameReveal
                      mode={nameMode}
                      disperseTrigger={disperseTrigger}
                      onFormed={handleNameFormed}
                      onComplete={handleNameComplete}
                    />
                  </button>
                </motion.div>
              ) : null}

              {effectiveStage === "wheel" ? (
                <motion.div
                  key={`wheel-reveal-${cycleNonce}`}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 0.88 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="flex w-full items-center justify-center"
                >
                  <button
                    type="button"
                    data-testid="footer-wheel-toggle"
                    onClick={handleWheelClick}
                    disabled={isAnimating}
                    aria-label="Innovation Wheel — click to switch to JAHID particle reveal"
                    className="focus-ring group relative flex w-full max-w-[580px] cursor-pointer flex-col items-center justify-center rounded-full p-2 transition-transform duration-300 hover:scale-[1.015] active:scale-[0.99]"
                  >
                    <InnovationWheel />
                  </button>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          {/* Exact Final Footer Signature Text */}
          <div className="mt-6 space-y-1.5">
            <p className="font-display text-sm font-semibold tracking-[0.26em] text-[var(--text-primary)] uppercase sm:text-base">
              MADE WITH PASSION
            </p>
            <p className="font-mono text-xs tracking-[0.2em] text-sky-600 uppercase dark:text-sky-400">
              BY MD. JAHID HASAN
            </p>
          </div>
        </div>

        {/* Brand, Navigation Shortcuts & Social Links */}
        <div className="flex flex-col justify-between gap-8 border-t border-[var(--border-hairline)] pt-10 md:flex-row md:items-center">
          <div className="flex items-center gap-3.5">
            <BrandMark size={36} className="text-[var(--text-primary)]" />
            <div>
              <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                {SITE_CONFIG.brand.fullName}
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                {SITE_CONFIG.brand.title} · {SITE_CONFIG.brand.university}
              </p>
            </div>
          </div>

          <nav aria-label="Footer Shortcuts" className="flex flex-wrap gap-x-5 gap-y-2">
            {SITE_CONFIG.navigation.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => soundEngine.playNav()}
                className="focus-ring rounded text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {github && github.verified ? (
              <Magnetic strength={0.26} maxOffset={5}>
                <a
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
              </Magnetic>
            ) : null}

            {linkedin && linkedin.verified ? (
              <Magnetic strength={0.26} maxOffset={5}>
                <a
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </Magnetic>
            ) : null}

            {email ? (
              <Magnetic strength={0.26} maxOffset={5}>
                <a
                  href={`mailto:${email}`}
                  aria-label={`Email ${email}`}
                  title={email}
                  className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </Magnetic>
            ) : null}

            <Magnetic strength={0.22} maxOffset={5}>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                aria-label="Back to top"
                className="focus-ring inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                <span>Top</span>
              </button>
            </Magnetic>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-[var(--border-hairline)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>
            © {year} {SITE_CONFIG.brand.fullName}. Built with Next.js, TypeScript &amp; Tailwind CSS.
          </p>
          <p className="font-mono text-[11px]">
            {SITE_CONFIG.brand.location} · Expected Graduation {SITE_CONFIG.brand.expectedGraduation}
          </p>
        </div>
      </div>
    </footer>
  );
}
