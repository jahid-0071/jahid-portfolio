"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

type CursorMode =
  | "default"
  | "nav"
  | "button"
  | "view"
  | "open"
  | "explore"
  | "hero"
  | "text"
  | "disabled";

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeCapabilities(callback: () => void) {
  const fineMql = window.matchMedia(FINE_POINTER_QUERY);
  const motionMql = window.matchMedia(REDUCED_MOTION_QUERY);
  fineMql.addEventListener("change", callback);
  motionMql.addEventListener("change", callback);
  return () => {
    fineMql.removeEventListener("change", callback);
    motionMql.removeEventListener("change", callback);
  };
}

function getCursorEligibility(): boolean {
  return (
    window.matchMedia(FINE_POINTER_QUERY).matches &&
    !window.matchMedia(REDUCED_MOTION_QUERY).matches
  );
}

function getServerCursorEligibility(): boolean {
  return false;
}

function resolveCursorMode(target: EventTarget | null): {
  mode: CursorMode;
  label: string;
} {
  if (!(target instanceof Element)) {
    return { mode: "default", label: "" };
  }

  // Disabled controls never show misleading active/magnetic states
  if (
    target.closest(
      'button:disabled, input:disabled, textarea:disabled, select:disabled, [aria-disabled="true"], [data-cursor="disabled"]',
    )
  ) {
    return { mode: "disabled", label: "" };
  }

  // Text input surfaces always restore native text selection cursor
  if (
    target.closest(
      'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]), textarea, select, [contenteditable="true"]',
    )
  ) {
    return { mode: "text", label: "" };
  }

  // Explicit semantic data-cursor targets (cards, images, hero visual, nav)
  const explicit = target.closest<HTMLElement>("[data-cursor]");
  if (explicit) {
    const attr = explicit.dataset.cursor;
    const customLabel = explicit.dataset.cursorLabel;
    switch (attr) {
      case "view":
        return { mode: "view", label: customLabel || "VIEW" };
      case "open":
        return { mode: "open", label: customLabel || "OPEN" };
      case "explore":
        return { mode: "explore", label: customLabel || "EXPLORE" };
      case "hero":
        return { mode: "hero", label: customLabel || "" };
      case "nav":
        return { mode: "nav", label: "" };
      case "button":
        return { mode: "button", label: "" };
    }
  }

  // Navigation links
  if (target.closest("header nav a, footer nav a")) {
    return { mode: "nav", label: "" };
  }

  // Buttons and interactive links
  if (target.closest('button, [role="button"], a[href], summary')) {
    return { mode: "button", label: "" };
  }

  return { mode: "default", label: "" };
}

export function CustomCursor() {
  const isEligible = useSyncExternalStore(
    subscribeCapabilities,
    getCursorEligibility,
    getServerCursorEligibility,
  );

  const glowRef = useRef<HTMLDivElement | null>(null);
  const trail0Ref = useRef<HTMLDivElement | null>(null);
  const trail1Ref = useRef<HTMLDivElement | null>(null);
  const trail2Ref = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!isEligible) {
      root.classList.remove("custom-cursor-active");
      return;
    }

    root.classList.add("custom-cursor-active");

    let rafId = 0;
    let isRunning = false;
    let visible = false;
    let isPressed = false;
    let currentMode: CursorMode = "default";
    let currentLabel = "";
    let currentRingScale = 1;
    let currentDotScale = 1;

    const targetPos = { x: -100, y: -100 };
    const dotPos = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    const glowPos = { x: -100, y: -100 };
    const trailPos = [
      { x: -100, y: -100 },
      { x: -100, y: -100 },
      { x: -100, y: -100 },
    ];

    const applyModeStyles = (mode: CursorMode, label: string) => {
      const ring = ringRef.current;
      const dot = dotRef.current;
      const glow = glowRef.current;
      const labelEl = labelRef.current;
      if (!ring || !dot || !glow || !labelEl) return;

      ring.dataset.mode = mode;

      if (labelEl.textContent !== label) {
        labelEl.textContent = label;
      }

      const showPill =
        mode === "view" || mode === "open" || mode === "explore";
      const hideAll = !visible || mode === "text";

      if (hideAll) {
        ring.style.opacity = "0";
        dot.style.opacity = "0";
        glow.style.opacity = "0";
        return;
      }

      if (mode === "disabled") {
        ring.style.opacity = "0";
        glow.style.opacity = "0";
        dot.style.opacity = "0.45";
        return;
      }

      ring.style.opacity = "1";
      glow.style.opacity = showPill ? "0.75" : "1";
      dot.style.opacity = showPill ? "0" : "1";
      labelEl.style.opacity = showPill ? "1" : "0";
    };

    const startLoop = () => {
      if (isRunning) return;
      isRunning = true;
      rafId = window.requestAnimationFrame(tick);
    };

    const tick = () => {
      // Smooth exponential interpolation without React re-renders
      dotPos.x += (targetPos.x - dotPos.x) * 0.85;
      dotPos.y += (targetPos.y - dotPos.y) * 0.85;

      ringPos.x += (targetPos.x - ringPos.x) * 0.17;
      ringPos.y += (targetPos.y - ringPos.y) * 0.17;

      glowPos.x += (targetPos.x - glowPos.x) * 0.095;
      glowPos.y += (targetPos.y - glowPos.y) * 0.095;

      trailPos[0].x += (dotPos.x - trailPos[0].x) * 0.38;
      trailPos[0].y += (dotPos.y - trailPos[0].y) * 0.38;
      trailPos[1].x += (trailPos[0].x - trailPos[1].x) * 0.32;
      trailPos[1].y += (trailPos[0].y - trailPos[1].y) * 0.32;
      trailPos[2].x += (trailPos[1].x - trailPos[2].x) * 0.26;
      trailPos[2].y += (trailPos[1].y - trailPos[2].y) * 0.26;

      const targetDotScale = isPressed ? 0.7 : currentMode === "nav" ? 0.75 : 1;
      const targetRingScale = isPressed
        ? 0.84
        : currentMode === "button"
          ? 1.28
          : currentMode === "nav"
            ? 1.24
            : currentMode === "hero"
              ? 1.48
              : 1;

      currentDotScale += (targetDotScale - currentDotScale) * 0.35;
      currentRingScale += (targetRingScale - currentRingScale) * 0.24;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotPos.x}px, ${dotPos.y}px, 0) translate(-50%, -50%) scale(${currentDotScale.toFixed(3)})`;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%) scale(${currentRingScale.toFixed(3)})`;
      }

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glowPos.x}px, ${glowPos.y}px, 0) translate(-50%, -50%)`;
      }

      const speed = Math.hypot(
        targetPos.x - glowPos.x,
        targetPos.y - glowPos.y,
      );
      const showTrail =
        visible &&
        currentMode !== "text" &&
        currentMode !== "disabled" &&
        speed > 1.2;
      const trailRefs = [trail0Ref.current, trail1Ref.current, trail2Ref.current];
      const trailOpacities = [0.36, 0.22, 0.11];
      const trailScales = [0.85, 0.65, 0.45];

      for (let i = 0; i < 3; i++) {
        const el = trailRefs[i];
        if (!el) continue;
        el.style.transform = `translate3d(${trailPos[i].x}px, ${trailPos[i].y}px, 0) translate(-50%, -50%) scale(${trailScales[i]})`;
        el.style.opacity = showTrail
          ? String(trailOpacities[i] * Math.min(speed / 12, 1))
          : "0";
      }

      const remaining =
        Math.abs(targetPos.x - glowPos.x) +
        Math.abs(targetPos.y - glowPos.y) +
        Math.abs(targetPos.x - ringPos.x) +
        Math.abs(targetPos.y - ringPos.y) +
        Math.abs(targetRingScale - currentRingScale) * 20;

      if (visible && (remaining > 0.15 || isPressed)) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        isRunning = false;
      }
    };

    const syncTargetContext = (target: EventTarget | null) => {
      const next = resolveCursorMode(target);
      if (next.mode !== currentMode || next.label !== currentLabel) {
        currentMode = next.mode;
        currentLabel = next.label;
        applyModeStyles(currentMode, currentLabel);
      } else {
        applyModeStyles(currentMode, currentLabel);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse") {
        if (visible) {
          visible = false;
          applyModeStyles(currentMode, currentLabel);
        }
        return;
      }

      if (!visible) {
        visible = true;
        dotPos.x = e.clientX;
        dotPos.y = e.clientY;
        ringPos.x = e.clientX;
        ringPos.y = e.clientY;
        glowPos.x = e.clientX;
        glowPos.y = e.clientY;
        trailPos.forEach((p) => {
          p.x = e.clientX;
          p.y = e.clientY;
        });
      }

      targetPos.x = e.clientX;
      targetPos.y = e.clientY;
      syncTargetContext(e.target);
      startLoop();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      isPressed = true;
      startLoop();
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      isPressed = false;
      startLoop();
    };

    const onMouseLeave = () => {
      visible = false;
      isPressed = false;
      applyModeStyles(currentMode, currentLabel);
    };

    const onWindowBlur = () => {
      visible = false;
      isPressed = false;
      applyModeStyles(currentMode, currentLabel);
    };

    const onScroll = () => {
      if (!visible) return;
      const elUnderCursor = document.elementFromPoint(targetPos.x, targetPos.y);
      syncTargetContext(elUnderCursor);
      startLoop();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("blur", onWindowBlur);

    return () => {
      root.classList.remove("custom-cursor-active");
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("blur", onWindowBlur);
    };
  }, [isEligible]);

  if (!isEligible) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      data-testid="custom-cursor-root"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Subtle trailing ambient glow (radial gradient, zero expensive blur filter) */}
      <div
        ref={glowRef}
        className="custom-cursor-glow fixed top-0 left-0 h-28 w-28 rounded-full opacity-0 transition-opacity duration-200 will-change-transform"
      />

      {/* Lightweight motion trail beads */}
      <div
        ref={trail2Ref}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-indigo-400 opacity-0 will-change-transform"
      />
      <div
        ref={trail1Ref}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-sky-400 opacity-0 will-change-transform"
      />
      <div
        ref={trail0Ref}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-cyan-300 opacity-0 will-change-transform"
      />

      {/* Outer lagging circular ring / morphing label pill */}
      <div
        ref={ringRef}
        data-mode="default"
        className="custom-cursor-ring fixed top-0 left-0 flex items-center justify-center rounded-full opacity-0 will-change-transform"
      >
        <span
          ref={labelRef}
          className="font-mono text-[10px] font-semibold tracking-[0.16em] text-sky-950 opacity-0 transition-opacity duration-150 dark:text-sky-100"
        />
      </div>

      {/* Precise central glowing dot */}
      <div
        ref={dotRef}
        className="custom-cursor-dot fixed top-0 left-0 h-2 w-2 rounded-full opacity-0 will-change-transform"
      />
    </div>
  );
}
