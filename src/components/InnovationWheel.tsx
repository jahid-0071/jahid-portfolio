"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useTheme } from "@/components/ThemeProvider";

interface WheelSegment {
  id: string;
  label: string;
  lines: string[];
  subtitle: string;
  fillDark: string;
  fillLight: string;
  stroke: string;
}

const SEGMENTS: WheelSegment[] = [
  {
    id: "code",
    label: "CODE",
    lines: ["CODE"],
    subtitle: "Write clean, reliable logic",
    fillDark: "rgba(56, 189, 248, 0.14)",
    fillLight: "rgba(2, 132, 199, 0.11)",
    stroke: "#38BDF8",
  },
  {
    id: "create",
    label: "CREATE",
    lines: ["CREATE"],
    subtitle: "Craft purposeful software",
    fillDark: "rgba(99, 102, 241, 0.16)",
    fillLight: "rgba(79, 70, 229, 0.11)",
    stroke: "#818CF8",
  },
  {
    id: "learn",
    label: "LEARN",
    lines: ["LEARN"],
    subtitle: "Master CS fundamentals",
    fillDark: "rgba(34, 211, 238, 0.14)",
    fillLight: "rgba(8, 145, 178, 0.11)",
    stroke: "#22D3EE",
  },
  {
    id: "build",
    label: "BUILD",
    lines: ["BUILD"],
    subtitle: "Engineer scalable systems",
    fillDark: "rgba(139, 92, 246, 0.16)",
    fillLight: "rgba(109, 40, 217, 0.11)",
    stroke: "#A78BFA",
  },
  {
    id: "solve",
    label: "SOLVE",
    lines: ["SOLVE"],
    subtitle: "Analyze hard problems",
    fillDark: "rgba(14, 165, 233, 0.15)",
    fillLight: "rgba(2, 132, 199, 0.12)",
    stroke: "#0EA5E9",
  },
  {
    id: "innovate",
    label: "INNOVATE",
    lines: ["INNOVATE"],
    subtitle: "Explore AI & security",
    fillDark: "rgba(129, 140, 248, 0.16)",
    fillLight: "rgba(79, 70, 229, 0.12)",
    stroke: "#818CF8",
  },
  {
    id: "dream-big",
    label: "DREAM BIG",
    lines: ["DREAM", "BIG"],
    subtitle: "Aim for lasting impact",
    fillDark: "rgba(56, 189, 248, 0.15)",
    fillLight: "rgba(14, 116, 144, 0.11)",
    stroke: "#38BDF8",
  },
  {
    id: "never-stop-learning",
    label: "NEVER STOP LEARNING",
    lines: ["NEVER STOP", "LEARNING"],
    subtitle: "Grow every single day",
    fillDark: "rgba(167, 139, 250, 0.17)",
    fillLight: "rgba(99, 102, 241, 0.12)",
    stroke: "#A78BFA",
  },
];

const CX = 220;
const CY = 220;
const INNER_R = 88;
const OUTER_R = 198;
const LABEL_R = 144;

function polarToCartesian(cx: number, cy: number, radius: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

function describeWedgePath(
  cx: number,
  cy: number,
  rInner: number,
  rOuter: number,
  startAngle: number,
  endAngle: number,
): string {
  const outerStart = polarToCartesian(cx, cy, rOuter, startAngle);
  const outerEnd = polarToCartesian(cx, cy, rOuter, endAngle);
  const innerEnd = polarToCartesian(cx, cy, rInner, endAngle);
  const innerStart = polarToCartesian(cx, cy, rInner, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";

  return [
    `M ${outerStart.x.toFixed(2)} ${outerStart.y.toFixed(2)}`,
    `A ${rOuter} ${rOuter} 0 ${largeArcFlag} 1 ${outerEnd.x.toFixed(2)} ${outerEnd.y.toFixed(2)}`,
    `L ${innerEnd.x.toFixed(2)} ${innerEnd.y.toFixed(2)}`,
    `A ${rInner} ${rInner} 0 ${largeArcFlag} 0 ${innerStart.x.toFixed(2)} ${innerStart.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

export function InnovationWheel() {
  const { theme } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [tappedIdx, setTappedIdx] = useState<number | null>(null);
  const [pulseIdx, setPulseIdx] = useState<number>(0);

  const activeIdx = hoveredIdx ?? tappedIdx ?? (shouldReduceMotion ? null : pulseIdx);

  useEffect(() => {
    if (shouldReduceMotion || hoveredIdx !== null || tappedIdx !== null) return;
    const interval = window.setInterval(() => {
      setPulseIdx((prev) => (prev + 1) % SEGMENTS.length);
    }, 2100);
    return () => window.clearInterval(interval);
  }, [hoveredIdx, shouldReduceMotion, tappedIdx]);

  const activeSegment = activeIdx !== null ? SEGMENTS[activeIdx] : null;

  return (
    <div
      data-testid="innovation-wheel"
      className="flex flex-col items-center justify-center"
    >
      <div className="relative flex w-full max-w-[335px] items-center justify-center sm:max-w-[400px]">
        {/* Ambient radial glow behind the central light bulb */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-40 w-40 rounded-full bg-gradient-to-tr from-sky-400/20 via-indigo-400/18 to-violet-400/20 blur-2xl"
        />

        <svg
          viewBox="0 0 440 440"
          role="group"
          aria-label="Eight-segment Innovation Wheel: Code, Create, Learn, Build, Solve, Innovate, Dream Big, Never Stop Learning"
          className="h-auto w-full overflow-visible select-none"
        >
          <defs>
            <radialGradient id="wheel-hub-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.26" />
              <stop offset="65%" stopColor="#818CF8" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#818CF8" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="bulb-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="50%" stopColor="#818CF8" />
              <stop offset="100%" stopColor="#C084FC" />
            </linearGradient>
          </defs>

          {/* Subtle slowly rotating outer precision orbital track */}
          <g
            style={{ transformOrigin: `${CX}px ${CY}px` }}
            className={
              shouldReduceMotion
                ? ""
                : "animate-[spin_48s_linear_infinite]"
            }
          >
            <circle
              cx={CX}
              cy={CY}
              r={210}
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="4 8"
              className="text-sky-500/30 dark:text-sky-400/25"
            />
            {[0, 90, 180, 270].map((deg) => {
              const pt = polarToCartesian(CX, CY, 210, deg);
              return (
                <circle
                  key={deg}
                  cx={pt.x}
                  cy={pt.y}
                  r="2.4"
                  className="fill-sky-400/60"
                />
              );
            })}
          </g>

          {/* Eight Individual Interactive Segments */}
          {SEGMENTS.map((seg, idx) => {
            const startAngle = idx * 45 + 1.8;
            const endAngle = (idx + 1) * 45 - 1.8;
            const midAngle = (startAngle + endAngle) / 2;
            const pathD = describeWedgePath(
              CX,
              CY,
              INNER_R,
              OUTER_R,
              startAngle,
              endAngle,
            );
            const labelPt = polarToCartesian(CX, CY, LABEL_R, midAngle);
            const isActive = activeIdx === idx;
            const isMultiLine = seg.lines.length > 1;
            const fontSize = seg.id === "never-stop-learning" ? 9.2 : 10.6;

            return (
              <motion.g
                key={seg.id}
                data-testid={`wheel-segment-${seg.id}`}
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92 }
                }
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: shouldReduceMotion ? 0 : idx * 0.055,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: `${CX}px ${CY}px` }}
                className="cursor-pointer focus:outline-none"
                tabIndex={0}
                role="button"
                aria-pressed={tappedIdx === idx}
                aria-label={`${seg.label}: ${seg.subtitle}`}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onFocus={() => setHoveredIdx(idx)}
                onBlur={() => setHoveredIdx(null)}
                onClick={() =>
                  setTappedIdx((prev) => (prev === idx ? null : idx))
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setTappedIdx((prev) => (prev === idx ? null : idx));
                  }
                }}
              >
                <g
                  style={{
                    transformOrigin: `${CX}px ${CY}px`,
                    transform: isActive ? "scale(1.05)" : "scale(1)",
                    transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  <path
                    d={pathD}
                    fill={theme === "light" ? seg.fillLight : seg.fillDark}
                    stroke={seg.stroke}
                    strokeWidth={isActive ? 2 : 1.1}
                    strokeOpacity={isActive ? 0.95 : 0.42}
                    style={{
                      filter: isActive
                        ? "drop-shadow(0 0 12px rgba(56, 189, 248, 0.35))"
                        : "none",
                      transition:
                        "stroke-width 220ms ease, stroke-opacity 220ms ease, fill 220ms ease",
                    }}
                  />

                  {/* Segment Label (upright & crisp) */}
                  <text
                    x={labelPt.x}
                    y={labelPt.y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize={fontSize}
                    fontWeight={isActive ? 700 : 600}
                    letterSpacing="0.09em"
                    className={`font-mono transition-colors duration-200 ${
                      isActive
                        ? "fill-[var(--text-primary)]"
                        : "fill-[var(--text-secondary)]"
                    }`}
                  >
                    {isMultiLine ? (
                      <>
                        <tspan x={labelPt.x} dy="-0.55em">
                          {seg.lines[0]}
                        </tspan>
                        <tspan x={labelPt.x} dy="1.25em">
                          {seg.lines[1]}
                        </tspan>
                      </>
                    ) : (
                      seg.lines[0]
                    )}
                  </text>
                </g>
              </motion.g>
            );
          })}

          {/* Central Glowing Hub + Light Bulb */}
          <circle cx={CX} cy={CY} r={74} fill="url(#wheel-hub-glow)" />
          <circle
            cx={CX}
            cy={CY}
            r={66}
            className="fill-[var(--bg-elevated)] stroke-[var(--border-strong)]"
            strokeWidth="1.5"
          />
          <circle
            cx={CX}
            cy={CY}
            r={58}
            fill="none"
            stroke="url(#bulb-grad)"
            strokeWidth="1"
            strokeOpacity="0.45"
          />

          {/* Glowing Light Bulb Icon */}
          <g
            transform={`translate(${CX - 22}, ${CY - 28})`}
            className={shouldReduceMotion ? "" : "transition-transform duration-300"}
          >
            {/* Light rays */}
            <path
              d="M22 1V4.5M7 7L9.5 9.5M37 7L34.5 9.5M2 20H5.5M42 20H38.5"
              stroke="url(#bulb-grad)"
              strokeWidth="2"
              strokeLinecap="round"
              opacity={activeSegment ? 1 : 0.65}
            />
            {/* Bulb glass */}
            <path
              d="M22 8C15.4 8 10 13.3 10 19.8C10 24.1 12.3 27.8 15.8 29.8C16.6 30.3 17.2 31.1 17.4 32L17.6 33.8H26.4L26.6 32C26.8 31.1 27.4 30.3 28.2 29.8C31.7 27.8 34 24.1 34 19.8C34 13.3 28.6 8 22 8Z"
              stroke="url(#bulb-grad)"
              strokeWidth="2.2"
              strokeLinejoin="round"
              fill="rgba(56, 189, 248, 0.1)"
            />
            {/* Inner filament */}
            <path
              d="M18.5 23.5C19.5 21.5 21 20.5 22 20.5C23 20.5 24.5 21.5 25.5 23.5M22 20.5V28"
              stroke="#7DD3FC"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            {/* Base threads */}
            <path
              d="M18 37.2H26M19.2 40.5H24.8"
              stroke="url(#bulb-grad)"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          </g>

          {/* Subtle JH monogram micro-signature under bulb */}
          <text
            x={CX}
            y={CY + 34}
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            letterSpacing="0.24em"
            className="fill-sky-500 font-mono dark:fill-sky-300"
          >
            JH
          </text>
        </svg>
      </div>

      {/* Live interactive segment readout (subtle, fixed height -> zero layout shift) */}
      <div className="mt-3 flex h-7 items-center justify-center">
        {activeSegment ? (
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
            <span className="font-semibold text-[var(--text-primary)]">
              {activeSegment.label}
            </span>
            <span aria-hidden="true" className="text-[var(--text-muted)]">
              ·
            </span>
            <span>{activeSegment.subtitle}</span>
          </div>
        ) : null}
      </div>
    </div>
  );
}
