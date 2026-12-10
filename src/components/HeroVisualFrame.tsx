"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "motion/react";
import { SITE_CONFIG } from "@/config/site";
import { useTheme } from "@/components/ThemeProvider";

const HeroOrbitalCanvas = dynamic(
  () =>
    import("@/components/HeroOrbitalCanvas").then(
      (mod) => mod.HeroOrbitalCanvas,
    ),
  {
    ssr: false,
    loading: () => null,
  },
);

let cachedWebGLSupport: boolean | null = null;

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    const canvas = document.createElement("canvas");
    cachedWebGLSupport = Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl")),
    );
  } catch {
    cachedWebGLSupport = false;
  }
  return cachedWebGLSupport;
}

function subscribeViewport(callback: () => void) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

function get3DSnapshot(): boolean {
  return window.innerWidth >= 640 && detectWebGLSupport();
}

function getServerFalse(): boolean {
  return false;
}

export function HeroVisualFrame() {
  const { theme } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const [imageFailed, setImageFailed] = useState(false);

  const tiltRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);

  const clientCapable3D = useSyncExternalStore(
    subscribeViewport,
    get3DSnapshot,
    getServerFalse,
  );
  const canRender3D = !shouldReduceMotion && clientCapable3D;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || (e.pointerType && e.pointerType !== "mouse")) {
      return;
    }
    const tiltEl = tiltRef.current;
    const sheenEl = sheenRef.current;
    if (!tiltEl || !sheenEl) return;

    const rect = tiltEl.getBoundingClientRect();
    const xPct = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    const yPct = Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1);

    const rotateY = (xPct - 0.5) * 14;
    const rotateX = (0.5 - yPct) * 14;

    tiltEl.style.transition =
      "transform 150ms ease-out, filter 220ms ease-out";
    tiltEl.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.03, 1.03, 1)`;

    sheenEl.style.opacity = "1";
    sheenEl.style.background = `radial-gradient(220px circle at ${(xPct * 100).toFixed(1)}% ${(yPct * 100).toFixed(1)}%, rgba(167, 139, 250, 0.22), rgba(56, 189, 248, 0.14) 45%, transparent 72%)`;
  };

  const handlePointerLeave = () => {
    const tiltEl = tiltRef.current;
    const sheenEl = sheenRef.current;
    if (tiltEl) {
      tiltEl.style.transition =
        "transform 540ms cubic-bezier(0.22, 1, 0.36, 1), filter 500ms ease";
      tiltEl.style.transform =
        "perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    }
    if (sheenEl) {
      sheenEl.style.opacity = "0";
    }
  };

  return (
    <div className="relative mx-auto flex w-full max-w-[360px] flex-col items-center justify-center py-4">
      {/* Ambient 3D orbital astrolabe behind the circular portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-12 sm:-inset-14"
      >
        {canRender3D ? (
          <HeroOrbitalCanvas isDark={theme === "dark"} />
        ) : (
          <svg
            viewBox="0 0 400 400"
            fill="none"
            className="h-full w-full opacity-45"
          >
            <circle
              cx="200"
              cy="200"
              r="165"
              stroke="currentColor"
              strokeWidth="0.75"
              strokeDasharray="4 6"
              className="text-sky-500/40"
            />
            <ellipse
              cx="200"
              cy="200"
              rx="185"
              ry="92"
              transform="rotate(-24 200 200)"
              stroke="currentColor"
              strokeWidth="0.75"
              className="text-indigo-400/35"
            />
            <ellipse
              cx="200"
              cy="200"
              rx="185"
              ry="92"
              transform="rotate(32 200 200)"
              stroke="currentColor"
              strokeWidth="0.75"
              className="text-sky-400/35"
            />
          </svg>
        )}
      </div>

      {/* Subtle purple-to-blue ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-64 w-64 rounded-full bg-gradient-to-tr from-violet-500/20 via-indigo-500/15 to-sky-400/20 blur-3xl dark:from-violet-500/25 dark:via-indigo-500/20 dark:to-sky-400/25"
      />

      {/* Interactive Circular Portrait with 3D Tilt & Purple-to-Blue Gradient Ring */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        data-cursor="hero"
        data-testid="circular-profile-frame"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative z-10 flex items-center justify-center"
      >
        <div
          ref={tiltRef}
          className="relative h-56 w-56 rounded-full bg-gradient-to-br from-violet-500 via-indigo-500 to-sky-400 p-[3.5px] shadow-[0_20px_50px_-14px_rgba(99,102,241,0.45)] will-change-transform sm:h-64 sm:w-64"
        >
          {/* Outer subtle accent hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none -inset-2.5 absolute rounded-full border border-indigo-400/20 dark:border-sky-400/20"
          />

          <div className="relative h-full w-full overflow-hidden rounded-full bg-[var(--bg-elevated)] p-1">
            <div className="relative h-full w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
              {!imageFailed ? (
                <Image
                  src={SITE_CONFIG.assets.profileImage}
                  alt={SITE_CONFIG.assets.profileImageAlt}
                  fill
                  priority
                  sizes="(max-width: 640px) 224px, 256px"
                  onError={() => setImageFailed(true)}
                  className="object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-center">
                  <span className="font-display text-3xl font-bold text-sky-400">
                    {SITE_CONFIG.brand.monogram}
                  </span>
                  <span className="text-xs text-[var(--text-secondary)]">
                    {SITE_CONFIG.brand.shortName}
                  </span>
                </div>
              )}

              {/* Cursor-reactive specular light reflection */}
              <div
                ref={sheenRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300"
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Minimal grounded identity tag underneath circular portrait ("Class of 2029" removed) */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-5 flex items-center gap-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/90 px-4 py-1.5 font-mono text-xs text-[var(--text-secondary)] backdrop-blur-md"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        <span>{SITE_CONFIG.brand.location}</span>
        <span aria-hidden="true" className="text-[var(--text-muted)]">
          ·
        </span>
        <span className="text-sky-600 dark:text-sky-400">
          {SITE_CONFIG.brand.title}
        </span>
      </motion.div>
    </div>
  );
}
