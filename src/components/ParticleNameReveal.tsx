"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { useTheme } from "@/components/ThemeProvider";
import { soundEngine } from "@/lib/soundEngine";

interface ParticleNameRevealProps {
  /**
   * "auto": Gather -> Hold -> Auto-Disperse -> onComplete() (used on initial scroll into footer)
   * "interactive": Gather -> Hold indefinitely shimmering until `disperseTrigger > 0` -> Disperse -> onComplete()
   */
  mode?: "auto" | "interactive";
  disperseTrigger?: number;
  onFormed?: () => void;
  onComplete: () => void;
}

interface Particle {
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  delayRatio: number;
  jitterPhase: number;
}

const DARK_COLORS = ["#38BDF8", "#818CF8", "#22D3EE", "#A78BFA", "#E0F2FE"];
const LIGHT_COLORS = ["#0284C7", "#4F46E5", "#0891B2", "#7C3AED", "#0B0F19"];

/**
 * Canvas particle-based name formation for "JAHID".
 * Supports both automatic initial intro ("auto") and click-controlled hold/disperse ("interactive").
 */
export function ParticleNameReveal({
  mode = "auto",
  disperseTrigger = 0,
  onFormed,
  onComplete,
}: ParticleNameRevealProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  const onFormedRef = useRef(onFormed);
  const onCompleteRef = useRef(onComplete);
  const disperseStartMsRef = useRef<number | null>(null);
  const lastElapsedRef = useRef<number>(0);
  const pointerPosRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
    onFormedRef.current = onFormed;
  }, [onFormed]);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (mode === "interactive" && disperseTrigger > 0 && disperseStartMsRef.current === null) {
      disperseStartMsRef.current = lastElapsedRef.current;
    }
  }, [disperseTrigger, mode]);

  useEffect(() => {
    disperseStartMsRef.current = null;
    lastElapsedRef.current = 0;

    if (shouldReduceMotion) {
      onFormedRef.current?.();
      if (mode === "auto") {
        const t = window.setTimeout(() => onCompleteRef.current(), 700);
        return () => window.clearTimeout(t);
      }
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      onFormedRef.current?.();
      onCompleteRef.current();
      return;
    }

    const parent = canvas.parentElement;
    const cssWidth = Math.min(parent?.clientWidth || 640, 720);
    const cssHeight = cssWidth < 460 ? 220 : 280;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(cssWidth * dpr);
    canvas.height = Math.floor(cssHeight * dpr);
    canvas.style.width = `${cssWidth}px`;
    canvas.style.height = `${cssHeight}px`;

    const offscreen = document.createElement("canvas");
    offscreen.width = cssWidth;
    offscreen.height = cssHeight;
    const offCtx = offscreen.getContext("2d");
    if (!offCtx) {
      onFormedRef.current?.();
      onCompleteRef.current();
      return;
    }

    const fontSize = cssWidth < 420 ? 78 : cssWidth < 560 ? 104 : 132;
    offCtx.clearRect(0, 0, cssWidth, cssHeight);
    offCtx.fillStyle = "#FFFFFF";
    offCtx.textAlign = "center";
    offCtx.textBaseline = "middle";
    offCtx.font = `800 ${fontSize}px "Space Grotesk", system-ui, sans-serif`;
    offCtx.fillText("JAHID", cssWidth / 2, cssHeight / 2);

    const imgData = offCtx.getImageData(0, 0, cssWidth, cssHeight).data;
    const step = cssWidth < 460 ? 4 : 5;
    const palette = theme === "light" ? LIGHT_COLORS : DARK_COLORS;
    const particles: Particle[] = [];

    const cx = cssWidth / 2;
    const cy = cssHeight / 2;

    for (let y = 0; y < cssHeight; y += step) {
      for (let x = 0; x < cssWidth; x += step) {
        const alpha = imgData[(y * cssWidth + x) * 4 + 3];
        if (alpha > 140) {
          const angle = Math.random() * Math.PI * 2;
          const startDist = 130 + Math.random() * 190;
          const sx = cx + Math.cos(angle) * startDist;
          const sy = cy + Math.sin(angle) * (startDist * 0.58);

          const outAngle = Math.atan2(y - cy, x - cx) + (Math.random() - 0.5) * 0.7;
          const speed = 2.4 + Math.random() * 5.2;

          particles.push({
            sx,
            sy,
            tx: x,
            ty: y,
            x: sx,
            y: sy,
            vx: Math.cos(outAngle) * speed,
            vy: Math.sin(outAngle) * speed,
            size: cssWidth < 460 ? 1.8 + Math.random() * 1.4 : 2.1 + Math.random() * 1.6,
            color: palette[particles.length % palette.length],
            delayRatio: Math.random() * 0.22,
            jitterPhase: Math.random() * Math.PI * 2,
          });
        }
      }
    }

    const GATHER_MS = 1250;
    const AUTO_HOLD_END_MS = 2000;
    const DISPERSE_DURATION_MS = 700;

    let rafId = 0;
    let formedNotified = false;
    let burstSoundFired = false;
    let completed = false;
    const startTime = performance.now();

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const renderFrame = (now: number) => {
      const elapsed = now - startTime;
      lastElapsedRef.current = elapsed;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssWidth, cssHeight);

      if (mode === "auto" && elapsed >= AUTO_HOLD_END_MS && disperseStartMsRef.current === null) {
        disperseStartMsRef.current = AUTO_HOLD_END_MS;
      }

      const disperseStart = disperseStartMsRef.current;

      if (elapsed < GATHER_MS) {
        // Phase 1: Particles rush inward toward center to form JAHID
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const localProgress = Math.min(
            Math.max((elapsed / GATHER_MS - p.delayRatio) / (1 - p.delayRatio), 0),
            1,
          );
          const e = easeOutCubic(localProgress);
          p.x = p.sx + (p.tx - p.sx) * e;
          p.y = p.sy + (p.ty - p.sy) * e;

          ctx.globalAlpha = 0.25 + 0.75 * e;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (disperseStart === null) {
        // Phase 2: Formed name holds crisply with subtle luminous shimmer
        if (!formedNotified) {
          formedNotified = true;
          onFormedRef.current?.();
        }
        const holdElapsed = (elapsed - GATHER_MS) / 1000;
        const glowPulse = 0.14 + 0.08 * Math.sin(holdElapsed * Math.PI * 2);

        ctx.save();
        ctx.globalAlpha = glowPulse;
        ctx.fillStyle = theme === "light" ? "#0284C7" : "#38BDF8";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `800 ${fontSize}px "Space Grotesk", system-ui, sans-serif`;
        ctx.fillText("JAHID", cx, cy);
        ctx.restore();

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const shimmerX = Math.sin(holdElapsed * 7 + p.jitterPhase) * 0.75;
          const shimmerY = Math.cos(holdElapsed * 6 + p.jitterPhase) * 0.75;
          let targetX = p.tx + shimmerX;
          let targetY = p.ty + shimmerY;

          // Subtle tactile particle repulsion around hovered cursor on formed JAHID
          const ptr = pointerPosRef.current;
          if (ptr.active) {
            const dx = targetX - ptr.x;
            const dy = targetY - ptr.y;
            const dist = Math.hypot(dx, dy);
            const radius = 44;
            if (dist > 0.1 && dist < radius) {
              const force = ((radius - dist) / radius) * 10;
              targetX += (dx / dist) * force;
              targetY += (dy / dist) * force;
            }
          }

          p.x += (targetX - p.x) * 0.25;
          p.y += (targetY - p.y) * 0.25;

          ctx.globalAlpha = 0.95;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (elapsed - disperseStart < DISPERSE_DURATION_MS) {
        // Phase 3: Particle explosion/dispersal outward
        if (!burstSoundFired) {
          burstSoundFired = true;
          soundEngine.playParticleBurst();
        }
        const disperseProgress = (elapsed - disperseStart) / DISPERSE_DURATION_MS;
        const alpha = Math.max(0, 1 - easeOutCubic(disperseProgress));

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.965;
          p.vy *= 0.965;

          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * (0.85 + 0.35 * disperseProgress), 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (!completed) {
        completed = true;
        onCompleteRef.current();
        return;
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [mode, shouldReduceMotion, theme]);

  if (shouldReduceMotion) {
    return (
      <div
        data-testid="footer-jahid-reveal"
        aria-label="JAHID"
        className="relative flex w-full max-w-[720px] flex-col items-center justify-center py-10"
      >
        <span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400 bg-clip-text font-display text-6xl font-bold tracking-[0.16em] text-transparent sm:text-8xl">
          JAHID
        </span>
      </div>
    );
  }

  return (
    <div
      data-testid="footer-jahid-reveal"
      aria-label="JAHID"
      className="relative flex w-full max-w-[720px] flex-col items-center justify-center py-6"
    >
      <span className="sr-only">JAHID</span>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-44 w-72 rounded-full bg-gradient-to-r from-sky-500/20 via-indigo-500/20 to-violet-500/20 blur-3xl sm:w-96"
      />
      <canvas
        ref={canvasRef}
        data-testid="jahid-particle-canvas"
        aria-hidden="true"
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          pointerPosRef.current = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            active: true,
          };
        }}
        onPointerLeave={() => {
          pointerPosRef.current.active = false;
        }}
        className="relative z-10 block"
      />
    </div>
  );
}
