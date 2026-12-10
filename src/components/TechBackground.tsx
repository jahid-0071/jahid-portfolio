"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { TECH_VISUALS } from "@/data/techVisuals";
import { useTheme } from "@/components/ThemeProvider";

interface FlightActor {
  id: number;
  baseX: number; // % of viewport (0..100)
  baseY: number; // % of viewport (0..100)
  freqX: number;
  freqY: number;
  ampX: number; // % of viewport flight sweep
  ampY: number;
  phase: number;
  depth: number; // 0.45 .. 1.2
  scale: number;
  baseOpacity: number;
  orbitAngleDeg: number;
  initialTechIndex: number;
}

// 12 coordinated flight actors across depth layers, trajectories, and orbital scatter angles
const FLIGHT_ACTORS: FlightActor[] = [
  { id: 0, baseX: 14, baseY: 22, freqX: 0.23, freqY: 0.17, ampX: 19, ampY: 16, phase: 0.2, depth: 1.08, scale: 1.08, baseOpacity: 0.42, orbitAngleDeg: -145, initialTechIndex: 0 },
  { id: 1, baseX: 84, baseY: 18, freqX: 0.19, freqY: 0.24, ampX: 16, ampY: 18, phase: 1.1, depth: 0.9, scale: 0.98, baseOpacity: 0.36, orbitAngleDeg: -35, initialTechIndex: 1 },
  { id: 2, baseX: 26, baseY: 48, freqX: 0.26, freqY: 0.19, ampX: 22, ampY: 18, phase: 2.3, depth: 0.62, scale: 0.88, baseOpacity: 0.28, orbitAngleDeg: 170, initialTechIndex: 4 },
  { id: 3, baseX: 76, baseY: 46, freqX: 0.18, freqY: 0.22, ampX: 20, ampY: 20, phase: 3.2, depth: 1.15, scale: 1.12, baseOpacity: 0.44, orbitAngleDeg: 12, initialTechIndex: 6 },
  { id: 4, baseX: 16, baseY: 76, freqX: 0.22, freqY: 0.16, ampX: 18, ampY: 15, phase: 4.1, depth: 0.82, scale: 1.0, baseOpacity: 0.34, orbitAngleDeg: 138, initialTechIndex: 7 },
  { id: 5, baseX: 85, baseY: 74, freqX: 0.2, freqY: 0.26, ampX: 16, ampY: 17, phase: 5.0, depth: 0.72, scale: 0.94, baseOpacity: 0.3, orbitAngleDeg: 42, initialTechIndex: 12 },
  { id: 6, baseX: 48, baseY: 16, freqX: 0.17, freqY: 0.21, ampX: 24, ampY: 12, phase: 5.7, depth: 0.54, scale: 0.84, baseOpacity: 0.24, orbitAngleDeg: -92, initialTechIndex: 5 },
  { id: 7, baseX: 44, baseY: 84, freqX: 0.22, freqY: 0.17, ampX: 22, ampY: 13, phase: 1.8, depth: 0.96, scale: 1.02, baseOpacity: 0.36, orbitAngleDeg: 88, initialTechIndex: 15 },
  { id: 8, baseX: 62, baseY: 30, freqX: 0.27, freqY: 0.15, ampX: 19, ampY: 17, phase: 2.9, depth: 0.66, scale: 0.9, baseOpacity: 0.28, orbitAngleDeg: -18, initialTechIndex: 11 },
  { id: 9, baseX: 36, baseY: 66, freqX: 0.16, freqY: 0.23, ampX: 21, ampY: 16, phase: 0.9, depth: 1.02, scale: 1.04, baseOpacity: 0.38, orbitAngleDeg: -162, initialTechIndex: 19 },
  { id: 10, baseX: 9, baseY: 42, freqX: 0.24, freqY: 0.2, ampX: 15, ampY: 22, phase: 3.9, depth: 0.76, scale: 0.92, baseOpacity: 0.31, orbitAngleDeg: 195, initialTechIndex: 8 },
  { id: 11, baseX: 91, baseY: 56, freqX: 0.21, freqY: 0.18, ampX: 14, ampY: 21, phase: 4.7, depth: 0.88, scale: 0.96, baseOpacity: 0.33, orbitAngleDeg: -5, initialTechIndex: 3 },
];

const MOBILE_ACTOR_COUNT = 6;

const SECTION_CUES: Record<string, { label: string; focusX: number; focusY: number }> = {
  home: { label: "00 // SOFTWARE ENGINEER UNIVERSE", focusX: 74, focusY: 46 },
  "door-experience": { label: "00 // INTERACTIVE PORTAL ENTRY", focusX: 28, focusY: 48 },
  about: { label: "01 // CS FUNDAMENTALS & MINDSET", focusX: 78, focusY: 36 },
  skills: { label: "02 // TECH STACK & SYSTEMS", focusX: 50, focusY: 20 },
  journey: { label: "03 // ENGINEERING TIMELINE", focusX: 84, focusY: 50 },
  "competitive-programming": { label: "04 // ALGORITHMS & PROBLEM SOLVING", focusX: 50, focusY: 18 },
  projects: { label: "05 // BUILDS & SCIENCE FAIR LAB", focusX: 80, focusY: 34 },
  certificates: { label: "06 // VERIFIED CREDENTIALS", focusX: 22, focusY: 24 },
  achievements: { label: "07 // AWARDS & RECOGNITION", focusX: 78, focusY: 44 },
  education: { label: "08 // DAFFODIL INT. UNIVERSITY", focusX: 82, focusY: 32 },
  contact: { label: "09 // COLLABORATE & CONNECT", focusX: 24, focusY: 40 },
  "footer-showcase": { label: "10 // ENGINEERING PHILOSOPHY", focusX: 50, focusY: 46 },
};

interface ActorVisualState {
  techIndex: number;
  transitioning: boolean;
}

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
  const { theme } = useTheme();
  const envKey = useSyncExternalStore(
    subscribeCapabilities,
    getEnvSnapshot,
    getServerEnvSnapshot,
  );

  const [device, pointerKind, motionKind] = envKey.split(":");
  const isDesktop = device === "desktop";
  const hasFinePointer = pointerKind === "fine";
  const isReducedMotion = motionKind === "reduced";

  const activeActors = isDesktop
    ? FLIGHT_ACTORS
    : FLIGHT_ACTORS.slice(0, MOBILE_ACTOR_COUNT);

  const [actorStates, setActorStates] = useState<ActorVisualState[]>(() =>
    FLIGHT_ACTORS.map((actor) => ({
      techIndex: actor.initialTechIndex,
      transitioning: false,
    })),
  );
  const [entered, setEntered] = useState(false);
  const [activeCueLabel, setActiveCueLabel] = useState<string | null>(null);
  const [isConverging, setIsConverging] = useState(false);

  const actorRefs = useRef<(HTMLDivElement | null)[]>([]);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);
  const seqCursorRef = useRef<number>(FLIGHT_ACTORS.length);
  const nextActorRef = useRef<number>(0);
  const formationRef = useRef<{
    strength: number;
    targetStrength: number;
    focusX: number;
    focusY: number;
    activeSection: string;
  }>({
    strength: 0,
    targetStrength: 0,
    focusX: 50,
    focusY: 50,
    activeSection: "home",
  });

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setEntered(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  // Section-aware icon convergence -> whisper reveal -> dispersal
  useEffect(() => {
    if (isReducedMotion) return;

    const sectionIds = Object.keys(SECTION_CUES);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    let releaseTimer = 0;
    let hideLabelTimer = 0;
    let lastSwitchTime = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        const best = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!best?.target?.id) return;
        const id = best.target.id;
        if (formationRef.current.activeSection === id) return;

        const now = performance.now();
        if (now - lastSwitchTime < 850) return;
        lastSwitchTime = now;

        const cue = SECTION_CUES[id];
        if (!cue) return;

        formationRef.current.activeSection = id;
        formationRef.current.focusX = cue.focusX;
        formationRef.current.focusY = cue.focusY;
        formationRef.current.targetStrength = 0.68;

        setIsConverging(true);
        setActiveCueLabel(cue.label);

        window.clearTimeout(releaseTimer);
        window.clearTimeout(hideLabelTimer);

        releaseTimer = window.setTimeout(() => {
          formationRef.current.targetStrength = 0;
          setIsConverging(false);
        }, 1400);

        hideLabelTimer = window.setTimeout(() => {
          setActiveCueLabel(null);
        }, 1900);
      },
      {
        rootMargin: "-18% 0px -45% 0px",
        threshold: [0.15, 0.35],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      window.clearTimeout(releaseTimer);
      window.clearTimeout(hideLabelTimer);
    };
  }, [isReducedMotion]);

  // Continuous curved-path flight + initial outward burst + contrail alignment + mouse parallax
  useEffect(() => {
    if (isReducedMotion) return;

    let rafId = 0;
    let swapTimeouts: number[] = [];
    let lastMouseX = 0;
    let lastMouseY = 0;
    let hasLastMouse = false;
    let travelAccum = 0;
    let lastSwapTime = 0;

    const targetNorm = { x: 0, y: 0 };
    const currentNorm = { x: 0, y: 0 };
    const prevPos = activeActors.map(() => ({ x: 0, y: 0, init: false }));

    const advanceNextLogo = (actorCount: number) => {
      const slot = nextActorRef.current % actorCount;
      nextActorRef.current = (nextActorRef.current + 1) % actorCount;

      const nextTechIdx = seqCursorRef.current % TECH_VISUALS.length;
      seqCursorRef.current = (seqCursorRef.current + 1) % TECH_VISUALS.length;

      setActorStates((prev) =>
        prev.map((item, idx) =>
          idx === slot ? { ...item, transitioning: true } : item,
        ),
      );

      const tId = window.setTimeout(() => {
        setActorStates((prev) =>
          prev.map((item, idx) =>
            idx === slot
              ? { techIndex: nextTechIdx, transitioning: false }
              : item,
          ),
        );
      }, 280);
      swapTimeouts.push(tId);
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
      if (travelAccum >= 115 && now - lastSwapTime >= 220) {
        travelAccum = 0;
        lastSwapTime = now;
        advanceNextLogo(activeActors.length);
      }
    };

    const ambientTimer = window.setInterval(
      () => {
        const now = performance.now();
        if (now - lastSwapTime >= 2100) {
          lastSwapTime = now;
          advanceNextLogo(activeActors.length);
        }
      },
      hasFinePointer ? 2500 : 2800,
    );

    const startTime = performance.now();
    const BURST_SECONDS = 1.35;

    const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);

    const animate = (now: number) => {
      const t = (now - startTime) / 1000;
      const vw = Math.max(window.innerWidth, 320);
      const vh = Math.max(window.innerHeight, 480);

      // Opening burst from center like reference video intro
      const burstProgress = Math.min(t / BURST_SECONDS, 1);
      const radialSpread = easeOutCubic(burstProgress);

      currentNorm.x += (targetNorm.x - currentNorm.x) * 0.055;
      currentNorm.y += (targetNorm.y - currentNorm.y) * 0.055;

      const f = formationRef.current;
      f.strength += (f.targetStrength - f.strength) * 0.048;

      const flockBreath = (Math.sin(t * 0.42) + 1) * 0.1;
      const gather = Math.min(f.strength + flockBreath, 0.74);

      for (let i = 0; i < activeActors.length; i++) {
        const el = actorRefs.current[i];
        if (!el) continue;

        const cfg = activeActors[i];

        // Organic curved flight path across the entire viewport
        const curveX =
          cfg.baseX +
          Math.sin(t * cfg.freqX + cfg.phase) * cfg.ampX +
          Math.cos(t * cfg.freqY * 0.72 + cfg.phase * 1.4) * (cfg.ampX * 0.36);
        const curveY =
          cfg.baseY +
          Math.cos(t * cfg.freqY + cfg.phase * 1.2) * cfg.ampY +
          Math.sin(t * cfg.freqX * 0.68 + cfg.phase) * (cfg.ampY * 0.34);

        // Wide perimeter orbital ring when framing active section
        const orbitRad = ((cfg.orbitAngleDeg + t * 18) * Math.PI) / 180;
        const haloX = f.focusX + Math.cos(orbitRad) * (isDesktop ? 25 : 34);
        const haloY = f.focusY + Math.sin(orbitRad) * (isDesktop ? 23 : 28);

        const settledX = curveX + (haloX - curveX) * gather;
        const settledY = curveY + (haloY - curveY) * gather;

        // Blend from center badge origin at page load into full orbit
        const posX = 50 + (settledX - 50) * radialSpread;
        const posY = 42 + (settledY - 42) * radialSpread;

        const parallaxX = hasFinePointer ? -currentNorm.x * cfg.depth * 36 : 0;
        const parallaxY = hasFinePointer ? -currentNorm.y * cfg.depth * 28 : 0;

        const px = (posX / 100) * vw + parallaxX;
        const py = (posY / 100) * vh + parallaxY;

        const prev = prevPos[i];
        let headingDeg = cfg.orbitAngleDeg;
        if (prev.init) {
          const dx = px - prev.x;
          const dy = py - prev.y;
          if (Math.hypot(dx, dy) > 0.08) {
            headingDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
          }
        }
        prev.x = px;
        prev.y = py;
        prev.init = true;

        const vx = Math.cos(t * cfg.freqX + cfg.phase) * cfg.ampX * cfg.freqX;
        const bankDeg =
          Math.max(-14, Math.min(14, vx * 1.9)) +
          (hasFinePointer ? currentNorm.x * cfg.depth * 4 : 0);

        const dynScale =
          cfg.scale * (0.65 + 0.35 * radialSpread) * (1 + f.strength * 0.08);

        el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -50%) scale(${dynScale.toFixed(3)}) rotate(${bankDeg.toFixed(2)}deg)`;

        // Point tiny trailing dots opposite flight heading (just like reference flight contrails)
        const trailEl = trailRefs.current[i];
        if (trailEl) {
          trailEl.style.transform = `translate(-50%, -50%) rotate(${(headingDeg - bankDeg + 180).toFixed(1)}deg)`;
        }
      }

      rafId = window.requestAnimationFrame(animate);
    };

    if (hasFinePointer) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }
    rafId = window.requestAnimationFrame(animate);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearInterval(ambientTimer);
      swapTimeouts.forEach((id) => window.clearTimeout(id));
      swapTimeouts = [];
      if (hasFinePointer) {
        window.removeEventListener("pointermove", onPointerMove);
      }
    };
  }, [activeActors, hasFinePointer, isDesktop, isReducedMotion]);

  return (
    <div
      aria-hidden="true"
      data-testid="tech-background"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {activeActors.map((actor, idx) => {
        const runtime = actorStates[idx] ?? {
          techIndex: actor.initialTechIndex,
          transitioning: false,
        };
        const tech = TECH_VISUALS[runtime.techIndex % TECH_VISUALS.length];
        const brandColor = theme === "light" ? tech.lightColor : tech.darkColor;

        return (
          <div
            key={actor.id}
            ref={(node) => {
              actorRefs.current[idx] = node;
            }}
            style={
              isReducedMotion
                ? {
                    left: `${actor.baseX}%`,
                    top: `${actor.baseY}%`,
                    transform: "translate(-50%, -50%)",
                  }
                : {
                    left: 0,
                    top: 0,
                    transform: `translate3d(${actor.baseX}vw, ${actor.baseY}vh, 0) translate(-50%, -50%) scale(${actor.scale})`,
                  }
            }
            className="absolute will-change-transform"
          >
            {/* Particle contrail behind flying icon */}
            {!isReducedMotion ? (
              <div
                ref={(node) => {
                  trailRefs.current[idx] = node;
                }}
                style={{
                  left: "50%",
                  top: "50%",
                  opacity:
                    !entered || runtime.transitioning ? 0 : actor.baseOpacity * 0.9,
                }}
                className="pointer-events-none absolute flex items-center gap-1.5 pl-9 transition-opacity duration-300"
              >
                <span
                  style={{ backgroundColor: brandColor }}
                  className="h-1.5 w-1.5 rounded-full opacity-75"
                />
                <span
                  style={{ backgroundColor: brandColor }}
                  className="h-1 w-1 rounded-full opacity-45"
                />
                <span
                  style={{ backgroundColor: brandColor }}
                  className="h-0.5 w-0.5 rounded-full opacity-25"
                />
              </div>
            ) : null}

            {/* Official recognizable tech brand silhouette + subtle halo */}
            <div
              data-testid="tech-bg-item"
              data-tech={tech.id}
              style={{
                color: brandColor,
                opacity:
                  !entered || runtime.transitioning
                    ? 0
                    : isConverging
                      ? Math.min(actor.baseOpacity + 0.14, 0.56)
                      : actor.baseOpacity,
                transform:
                  !entered || runtime.transitioning
                    ? "scale(0.8) translateY(8px)"
                    : "scale(1) translateY(0px)",
                clipPath:
                  !entered || runtime.transitioning
                    ? "inset(0 0 100% 0)"
                    : "inset(0 0 0% 0)",
                filter: `drop-shadow(0 0 16px ${brandColor}44)`,
                transitionDelay:
                  entered && !runtime.transitioning ? `${idx * 40}ms` : "0ms",
              }}
              className="relative flex flex-col items-center justify-center gap-1.5 transition-[opacity,transform,clip-path] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]"
            >
              {tech.renderIcon()}
              <span
                className={`rounded-full border border-current/25 bg-[var(--bg-elevated)]/65 px-2 py-0.5 font-mono text-[9px] font-semibold tracking-[0.16em] backdrop-blur-xs transition-opacity duration-300 ${
                  isConverging ? "opacity-90" : "opacity-55"
                }`}
              >
                {tech.tag}
              </span>
            </div>
          </div>
        );
      })}

      {/* Section-aware whisper cue pill */}
      <div
        data-testid="tech-flight-cue"
        className={`fixed right-4 bottom-4 hidden rounded-full border border-sky-500/30 bg-[var(--bg-elevated)]/85 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.2em] text-sky-600 shadow-lg backdrop-blur-md transition-all duration-500 md:block dark:text-sky-300 ${
          activeCueLabel && !isReducedMotion
            ? "translate-y-0 opacity-85"
            : "translate-y-2 opacity-0"
        }`}
      >
        {activeCueLabel || ""}
      </div>
    </div>
  );
}
