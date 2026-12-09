"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { TECH_VISUALS } from "@/data/techVisuals";

interface SlotAnchor {
  id: number;
  xPct: number;
  yPct: number;
  depth: number;
  scale: number;
  baseOpacity: number;
  phase: number;
  driftSpeed: number;
  driftRadiusX: number;
  driftRadiusY: number;
  initialTechIndex: number;
}

// 9 spaciously distributed depth anchors on desktop so large authentic logos remain balanced & non-overlapping
const DESKTOP_SLOTS: SlotAnchor[] = [
  { id: 0, xPct: 8, yPct: 16, depth: 0.95, scale: 1.05, baseOpacity: 0.16, phase: 0.2, driftSpeed: 0.34, driftRadiusX: 22, driftRadiusY: 16, initialTechIndex: 3 },
  { id: 1, xPct: 88, yPct: 17, depth: 0.7, scale: 0.96, baseOpacity: 0.13, phase: 1.4, driftSpeed: 0.28, driftRadiusX: 18, driftRadiusY: 18, initialTechIndex: 6 },
  { id: 2, xPct: 24, yPct: 39, depth: 0.45, scale: 0.88, baseOpacity: 0.11, phase: 2.3, driftSpeed: 0.24, driftRadiusX: 15, driftRadiusY: 14, initialTechIndex: 1 },
  { id: 3, xPct: 77, yPct: 41, depth: 1.05, scale: 1.12, baseOpacity: 0.16, phase: 3.1, driftSpeed: 0.33, driftRadiusX: 24, driftRadiusY: 17, initialTechIndex: 7 },
  { id: 4, xPct: 10, yPct: 63, depth: 0.78, scale: 1.0, baseOpacity: 0.14, phase: 4.0, driftSpeed: 0.3, driftRadiusX: 20, driftRadiusY: 16, initialTechIndex: 14 },
  { id: 5, xPct: 90, yPct: 62, depth: 0.58, scale: 0.92, baseOpacity: 0.12, phase: 4.9, driftSpeed: 0.26, driftRadiusX: 17, driftRadiusY: 14, initialTechIndex: 17 },
  { id: 6, xPct: 34, yPct: 82, depth: 0.88, scale: 1.02, baseOpacity: 0.14, phase: 5.5, driftSpeed: 0.32, driftRadiusX: 20, driftRadiusY: 16, initialTechIndex: 12 },
  { id: 7, xPct: 67, yPct: 84, depth: 0.52, scale: 0.9, baseOpacity: 0.11, phase: 1.9, driftSpeed: 0.25, driftRadiusX: 15, driftRadiusY: 15, initialTechIndex: 5 },
  { id: 8, xPct: 50, yPct: 22, depth: 0.42, scale: 0.86, baseOpacity: 0.1, phase: 2.8, driftSpeed: 0.22, driftRadiusX: 14, driftRadiusY: 12, initialTechIndex: 15 },
];

const MOBILE_SLOT_COUNT = 5;

interface SlotRuntimeState {
  techIndex: number;
  transitioning: boolean;
}

const ACCENT_COLOR: Record<"sky" | "indigo" | "cyan", string> = {
  sky: "text-sky-600/90 dark:text-sky-300/90 border-sky-500/20 dark:border-sky-400/20",
  indigo:
    "text-indigo-600/90 dark:text-indigo-300/90 border-indigo-500/20 dark:border-indigo-400/20",
  cyan: "text-cyan-700/90 dark:text-cyan-300/90 border-cyan-500/20 dark:border-cyan-400/20",
};

function subscribeCapabilities(callback: () => void) {
  window.addEventListener("resize", callback);
  const fineMql = window.matchMedia("(hover: hover) and (pointer: fine)");
  const motionMql = window.matchMedia("(prefers-reduced-motion: reduce)");
  fineMql.addEventListener("change", callback);
  motionMql.addEventListener("change", callback);
  return () => {
    window.removeEventListener("resize", callback);
    fineMql.removeEventListener("change", callback);
    motionMql.removeEventListener("change", callback);
  };
}

function getEnvSnapshot(): string {
  const isDesktop = window.innerWidth >= 768;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return `${isDesktop ? "desktop" : "mobile"}:${finePointer ? "fine" : "coarse"}:${reducedMotion ? "reduced" : "full"}`;
}

function getServerEnvSnapshot(): string {
  return "desktop:coarse:reduced";
}

export function TechBackground() {
  const envKey = useSyncExternalStore(
    subscribeCapabilities,
    getEnvSnapshot,
    getServerEnvSnapshot,
  );

  const [device, pointerKind, motionKind] = envKey.split(":");
  const isDesktop = device === "desktop";
  const hasFinePointer = pointerKind === "fine";
  const isReducedMotion = motionKind === "reduced";

  const activeSlots = isDesktop
    ? DESKTOP_SLOTS
    : DESKTOP_SLOTS.slice(0, MOBILE_SLOT_COUNT);

  const [slotStates, setSlotStates] = useState<SlotRuntimeState[]>(() =>
    DESKTOP_SLOTS.map((slot) => ({
      techIndex: slot.initialTechIndex,
      transitioning: false,
    })),
  );

  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const seqCursorRef = useRef<number>(DESKTOP_SLOTS.length);
  const nextSlotRef = useRef<number>(0);

  useEffect(() => {
    if (isReducedMotion) return;

    let rafId = 0;
    let swapTimeoutIds: number[] = [];
    let lastMouseX = 0;
    let lastMouseY = 0;
    let hasLastMouse = false;
    let travelAccum = 0;
    let lastSwapTimestamp = 0;

    const targetNorm = { x: 0, y: 0 };
    const currentNorm = { x: 0, y: 0 };

    const triggerSequentialAdvance = (slotCount: number) => {
      const slotToUpdate = nextSlotRef.current % slotCount;
      nextSlotRef.current = (nextSlotRef.current + 1) % slotCount;

      const nextTechIdx = seqCursorRef.current % TECH_VISUALS.length;
      seqCursorRef.current = (seqCursorRef.current + 1) % TECH_VISUALS.length;

      setSlotStates((prev) =>
        prev.map((item, idx) =>
          idx === slotToUpdate ? { ...item, transitioning: true } : item,
        ),
      );

      const timer = window.setTimeout(() => {
        setSlotStates((prev) =>
          prev.map((item, idx) =>
            idx === slotToUpdate
              ? { techIndex: nextTechIdx, transitioning: false }
              : item,
          ),
        );
      }, 320);

      swapTimeoutIds.push(timer);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!hasFinePointer || (e.pointerType && e.pointerType !== "mouse")) return;

      const vw = Math.max(window.innerWidth, 1);
      const vh = Math.max(window.innerHeight, 1);
      targetNorm.x = (e.clientX / vw - 0.5) * 2;
      targetNorm.y = (e.clientY / vh - 0.5) * 2;

      if (!hasLastMouse) {
        lastMouseX = e.clientX;
        lastMouseY = e.clientY;
        hasLastMouse = true;
        return;
      }

      const dist = Math.hypot(e.clientX - lastMouseX, e.clientY - lastMouseY);
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      travelAccum += dist;

      const now = performance.now();
      if (travelAccum >= 110 && now - lastSwapTimestamp >= 220) {
        travelAccum = 0;
        lastSwapTimestamp = now;
        triggerSequentialAdvance(activeSlots.length);
      }
    };

    // Continuous sequential motion even when pointer is idle or on touch devices
    const ambientInterval = window.setInterval(
      () => {
        const now = performance.now();
        if (now - lastSwapTimestamp >= 2200) {
          lastSwapTimestamp = now;
          triggerSequentialAdvance(activeSlots.length);
        }
      },
      hasFinePointer ? 2900 : 3100,
    );

    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = (now - startTime) / 1000;

      currentNorm.x += (targetNorm.x - currentNorm.x) * 0.055;
      currentNorm.y += (targetNorm.y - currentNorm.y) * 0.055;

      for (let i = 0; i < activeSlots.length; i++) {
        const el = slotRefs.current[i];
        if (!el) continue;

        const cfg = activeSlots[i];
        const driftX =
          Math.sin(elapsed * cfg.driftSpeed + cfg.phase) * cfg.driftRadiusX;
        const driftY =
          Math.cos(elapsed * cfg.driftSpeed * 0.85 + cfg.phase * 1.3) *
          cfg.driftRadiusY;
        const parallaxX = hasFinePointer ? -currentNorm.x * cfg.depth * 42 : 0;
        const parallaxY = hasFinePointer ? -currentNorm.y * cfg.depth * 32 : 0;
        const rot =
          Math.sin(elapsed * 0.28 + cfg.phase) * 5 +
          (hasFinePointer ? currentNorm.x * cfg.depth * 4.5 : 0);

        el.style.transform = `translate3d(${(driftX + parallaxX).toFixed(2)}px, ${(driftY + parallaxY).toFixed(2)}px, 0) scale(${cfg.scale}) rotate(${rot.toFixed(2)}deg)`;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    if (hasFinePointer) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }
    rafId = window.requestAnimationFrame(animate);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearInterval(ambientInterval);
      swapTimeoutIds.forEach((id) => window.clearTimeout(id));
      swapTimeoutIds = [];
      if (hasFinePointer) {
        window.removeEventListener("pointermove", onPointerMove);
      }
    };
  }, [activeSlots, hasFinePointer, isReducedMotion]);

  return (
    <div
      aria-hidden="true"
      data-testid="tech-background"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {activeSlots.map((slot, idx) => {
        const runtime = slotStates[idx] ?? {
          techIndex: slot.initialTechIndex,
          transitioning: false,
        };
        const tech = TECH_VISUALS[runtime.techIndex % TECH_VISUALS.length];
        const accentClasses = ACCENT_COLOR[tech.accent];

        return (
          <div
            key={slot.id}
            ref={(node) => {
              slotRefs.current[idx] = node;
            }}
            style={{
              left: `${slot.xPct}%`,
              top: `${slot.yPct}%`,
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 will-change-transform"
          >
            {/* Euthenia-inspired directional slice-wipe + scale transition */}
            <div
              data-testid="tech-bg-item"
              data-tech={tech.id}
              style={{
                opacity: runtime.transitioning ? 0 : slot.baseOpacity,
                transform: runtime.transitioning
                  ? "scale(0.84) translateY(8px)"
                  : "scale(1) translateY(0px)",
                clipPath: runtime.transitioning
                  ? "inset(0 0 100% 0)"
                  : "inset(0 0 0% 0)",
              }}
              className={`flex min-w-[108px] flex-col items-center justify-center gap-2 rounded-2xl border bg-[var(--bg-elevated)]/35 px-4 py-3.5 transition-[opacity,transform,clip-path] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] sm:min-w-[126px] sm:px-5 sm:py-4 ${accentClasses}`}
            >
              {tech.renderIcon()}
              <span className="font-mono text-[10px] font-semibold tracking-[0.18em]">
                {tech.tag}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
