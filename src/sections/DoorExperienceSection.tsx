"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, DoorClosed, DoorOpen, Sparkles } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { SITE_CONFIG } from "@/config/site";
import { BrandMark } from "@/components/BrandMark";
import { ParticleBurst } from "@/components/ParticleBurst";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { soundEngine } from "@/lib/soundEngine";

const PORTAL_SHORTCUTS = [
  { label: "About Me", href: "#about", detail: "CS fundamentals & mindset" },
  { label: "Technical Skills", href: "#skills", detail: "Languages & systems stack" },
  { label: "Competitive", href: "#competitive-programming", detail: "6 coding platforms" },
  { label: "Certificates", href: "#certificates", detail: "PDFs & verified courses" },
  { label: "Achievements", href: "#achievements", detail: "Campus & Science Fair" },
  { label: "Contact", href: "#contact", detail: "Connect directly" },
] as const;

export function DoorExperienceSection() {
  const shouldReduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [cordOffset, setCordOffset] = useState(0);
  const [isPulling, setIsPulling] = useState(false);
  const [burstCount, setBurstCount] = useState(0);

  const dragStartYRef = useRef<number | null>(null);
  const draggedEnoughRef = useRef(false);
  const cordTimerRef = useRef<number | null>(null);

  const toggleDoor = (fromCordPull = true) => {
    if (fromCordPull) {
      soundEngine.playCordPull();
    }
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        soundEngine.playDoorOpen();
        setBurstCount((c) => c + 1);
      } else {
        soundEngine.playDoorClose();
      }
      return next;
    });
  };

  const triggerPullAnimationAndToggle = () => {
    if (cordTimerRef.current) {
      window.clearTimeout(cordTimerRef.current);
    }
    setIsPulling(true);
    setCordOffset(34);
    soundEngine.playCordPull();

    cordTimerRef.current = window.setTimeout(() => {
      setCordOffset(0);
      setIsPulling(false);
      toggleDoor(false);
    }, shouldReduceMotion ? 30 : 170);
  };

  const handleCordPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    dragStartYRef.current = e.clientY;
    draggedEnoughRef.current = false;
    setIsPulling(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unavailable
    }
  };

  const handleCordPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragStartYRef.current === null) return;
    const deltaY = Math.max(0, Math.min(44, e.clientY - dragStartYRef.current));
    setCordOffset(deltaY);
    if (deltaY >= 24) {
      draggedEnoughRef.current = true;
    }
  };

  const handleCordPointerUp = () => {
    if (dragStartYRef.current === null) return;
    const didDrag = draggedEnoughRef.current;
    dragStartYRef.current = null;
    setIsPulling(false);
    setCordOffset(0);

    if (didDrag) {
      toggleDoor(true);
    }
  };

  const handleCordClick = () => {
    if (draggedEnoughRef.current) {
      draggedEnoughRef.current = false;
      return;
    }
    triggerPullAnimationAndToggle();
  };

  return (
    <section
      id="door-experience"
      aria-label="Interactive Portfolio Portal"
      className="relative border-t border-[var(--border-hairline)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="00"
            eyebrow="Interactive Entrance"
            title="Pull the cord to step inside."
            description="An optional architectural portal below the hero — pull or tap the hanging cord to open the doorway, or scroll normally to explore."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="surface-card relative mx-auto max-w-4xl overflow-hidden rounded-3xl p-5 sm:p-8 lg:p-10">
            {/* Subtle portal ambient aura */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
                isOpen ? "opacity-100" : "opacity-35"
              }`}
              style={{
                background:
                  "radial-gradient(circle at 42% 45%, rgba(56, 189, 248, 0.14), rgba(129, 140, 248, 0.06) 45%, transparent 72%)",
              }}
            />

            <div className="relative z-10 grid items-center gap-8 md:grid-cols-12">
              {/* 3D Architectural Door + Hanging Pull Cord Stage */}
              <div className="flex items-center justify-center gap-4 sm:gap-7 md:col-span-6">
                {/* Door Casing */}
                <div className="relative h-[310px] w-[215px] shrink-0 rounded-t-2xl border-2 border-[var(--border-strong)] bg-gradient-to-b from-[var(--bg-primary)] to-[var(--bg-subtle)] p-2.5 shadow-2xl sm:h-[340px] sm:w-[240px]">
                  {/* Threshold floor line */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-2 -right-3 -left-3 h-2 rounded-full bg-gradient-to-r from-transparent via-sky-400/30 to-transparent"
                  />

                  {/* Illuminated Interior Room Revealed Behind Door */}
                  <div className="relative z-10 h-full w-full overflow-hidden rounded-t-xl border border-sky-500/25 bg-gradient-to-b from-sky-500/15 via-indigo-500/10 to-[var(--bg-primary)] p-4">
                    <ParticleBurst triggerKey={burstCount} count={16} />

                    <div
                      className={`relative z-10 flex h-full flex-col items-center justify-center text-center transition-opacity duration-300 ${
                        isOpen ? "opacity-100 delay-150" : "pointer-events-none opacity-0"
                      }`}
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sky-400/35 bg-sky-500/15 text-sky-400 shadow-[0_0_24px_rgba(56,189,248,0.28)]">
                        <DoorOpen className="h-6 w-6" />
                      </div>
                      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-sky-500 dark:text-sky-300">
                        Portal Open
                      </p>
                      <p className="mt-1.5 font-display text-base font-semibold text-[var(--text-primary)]">
                        Welcome, Explorer
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                        Jump straight to any section on the right or continue scrolling down.
                      </p>
                      <button
                        type="button"
                        onClick={() => toggleDoor(false)}
                        className="focus-ring mt-4 inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-primary)] transition-colors hover:border-sky-400/50"
                      >
                        <DoorClosed className="h-3.5 w-3.5 text-sky-400" />
                        <span>Close Door</span>
                      </button>
                    </div>
                  </div>

                  {/* 3D Swinging Door Leaf */}
                  <div
                    style={{
                      perspective: "1400px",
                    }}
                    className="pointer-events-none absolute inset-2.5 z-20"
                  >
                    <button
                      type="button"
                      data-testid="interactive-door-leaf"
                      aria-expanded={isOpen}
                      aria-label={isOpen ? "Close interactive door" : "Open interactive door"}
                      onClick={() => toggleDoor(false)}
                      style={{
                        transformOrigin: "left center",
                        transform: isOpen
                          ? "rotateY(-104deg)"
                          : "rotateY(0deg)",
                        transition: shouldReduceMotion
                          ? "transform 120ms ease"
                          : "transform 780ms cubic-bezier(0.22, 1, 0.36, 1)",
                        transformStyle: "preserve-3d",
                      }}
                      className="focus-ring pointer-events-auto relative flex h-full w-full flex-col justify-between rounded-t-xl border border-sky-400/30 bg-gradient-to-br from-[#141a29] via-[#0e131e] to-[#080b12] p-4 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.1),12px_20px_35px_-12px_rgba(0,0,0,0.65)] dark:from-[#161c2c] dark:via-[#0d111a] dark:to-[#07090f]"
                    >
                      {/* Top recessed door panel */}
                      <div className="flex h-[38%] w-full items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] shadow-inner">
                        <BrandMark size={30} className="text-sky-300/85" />
                      </div>

                      {/* Brushed handle & lock indicator */}
                      <div className="my-auto flex items-center justify-between px-1">
                        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-400">
                          {SITE_CONFIG.brand.monogram}-01
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-sky-400/80 shadow-[0_0_8px_rgba(56,189,248,0.8)]" />
                          <span className="h-1.5 w-6 rounded-full bg-gradient-to-r from-slate-300 to-slate-500 shadow" />
                        </div>
                      </div>

                      {/* Lower recessed door panel */}
                      <div className="flex h-[38%] w-full items-end justify-between rounded-lg border border-white/10 bg-white/[0.02] p-2.5 shadow-inner">
                        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">
                          {isOpen ? "Opened" : "Locked"}
                        </span>
                        <Sparkles className="h-3.5 w-3.5 text-indigo-300/75" />
                      </div>
                    </button>
                  </div>
                </div>

                {/* Interactive Hanging Pull Cord */}
                <div className="flex flex-col items-center">
                  <div className="h-3 w-3 rounded-full border border-sky-400/50 bg-[var(--bg-primary)] shadow" />
                  <button
                    type="button"
                    data-testid="door-pull-cord"
                    aria-expanded={isOpen}
                    aria-label={
                      isOpen
                        ? "Pull cord to close portfolio door"
                        : "Pull cord to open portfolio door"
                    }
                    onPointerDown={handleCordPointerDown}
                    onPointerMove={handleCordPointerMove}
                    onPointerUp={handleCordPointerUp}
                    onPointerCancel={handleCordPointerUp}
                    onClick={handleCordClick}
                    className="focus-ring group relative flex touch-none flex-col items-center rounded-xl px-2 py-1 select-none"
                  >
                    {/* Braided cord line that elongates slightly when pulled */}
                    <div
                      style={{
                        height: `${118 + cordOffset}px`,
                        transition: isPulling
                          ? "height 40ms linear"
                          : "height 420ms cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                      className="w-[2.5px] rounded-full bg-gradient-to-b from-sky-400 via-indigo-400 to-violet-400 shadow-[0_0_10px_rgba(56,189,248,0.45)]"
                    />
                    {/* Weighted pull bob */}
                    <div
                      className={`mt-0.5 flex h-10 w-7 items-center justify-center rounded-full border border-sky-400/50 bg-[var(--bg-elevated)] shadow-lg transition-transform duration-200 ${
                        isPulling
                          ? "scale-95 border-sky-300"
                          : "group-hover:scale-105 group-hover:border-sky-400"
                      }`}
                    >
                      <span className="h-3 w-1 rounded-full bg-sky-400" />
                    </div>
                    <span className="mt-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-sky-600 dark:text-sky-400">
                      {isOpen ? "Pull · Close" : "Pull · Open"}
                    </span>
                  </button>
                </div>
              </div>

              {/* Contextual Gateway Content beside Door */}
              <div className="md:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-sky-600 dark:text-sky-400">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isOpen ? "bg-emerald-400" : "bg-sky-400"
                    }`}
                  />
                  <span>{isOpen ? "Doorway Unlocked" : "Pull Cord Ready"}</span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-semibold text-[var(--text-primary)]">
                  {isOpen
                    ? "Explore Md. Jahid Hasan's engineering space."
                    : "Behind the door: quick portal access."}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {isOpen
                    ? "Use any shortcut below to jump directly to verified coursework, competitive programming profiles, certificates, and achievements."
                    : "Drag down or tap the hanging pull cord (or click the door) to swing it open with 3D depth."}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-2.5">
                  {PORTAL_SHORTCUTS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => soundEngine.playNav()}
                      data-cursor="button"
                      className={`focus-ring group flex flex-col justify-between rounded-xl border p-3 transition-all duration-300 ${
                        isOpen
                          ? "border-sky-500/30 bg-[var(--bg-primary)] hover:-translate-y-0.5 hover:border-sky-400/60"
                          : "border-[var(--border-hairline)] bg-[var(--bg-primary)]/60 opacity-80 hover:border-[var(--border-strong)] hover:opacity-100"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-display text-xs font-semibold text-[var(--text-primary)] sm:text-sm">
                          {item.label}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-sky-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                      <span className="mt-1 text-[11px] text-[var(--text-muted)]">
                        {item.detail}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
