"use client";

import { motion, useReducedMotion } from "motion/react";

interface ParticleBurstProps {
  triggerKey: number;
  count?: number;
  className?: string;
}

interface BurstSpec {
  id: number;
  angleDeg: number;
  distance: number;
  size: number;
  colorClass: string;
  delay: number;
}

const COLORS = [
  "bg-sky-400",
  "bg-indigo-400",
  "bg-cyan-300",
  "bg-violet-400",
];

/**
 * Restrained GPU-friendly radial particle burst using existing portfolio accent colors.
 * Never obstructs text or buttons (pointer-events-none) and respects prefers-reduced-motion.
 */
export function ParticleBurst({
  triggerKey,
  count = 14,
  className = "",
}: ParticleBurstProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion || triggerKey <= 0) {
    return null;
  }

  const particles: BurstSpec[] = Array.from({ length: count }, (_, idx) => {
    const angleDeg = (360 / count) * idx + (idx % 2 === 0 ? 6 : -6);
    const distance = 44 + ((idx * 17) % 54);
    const size = idx % 3 === 0 ? 6 : 4;
    return {
      id: idx,
      angleDeg,
      distance,
      size,
      colorClass: COLORS[idx % COLORS.length],
      delay: (idx % 4) * 0.025,
    };
  });

  return (
    <div
      key={triggerKey}
      aria-hidden="true"
      data-testid="particle-burst"
      className={`pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible ${className}`}
    >
      {particles.map((p) => {
        const rad = (p.angleDeg * Math.PI) / 180;
        const tx = Math.cos(rad) * p.distance;
        const ty = Math.sin(rad) * p.distance;
        return (
          <motion.span
            key={p.id}
            initial={{ opacity: 0.9, x: 0, y: 0, scale: 0.4 }}
            animate={{ opacity: 0, x: tx, y: ty, scale: 1.1 }}
            transition={{
              duration: 0.78,
              delay: p.delay,
              ease: [0.19, 1, 0.22, 1],
            }}
            style={{ width: p.size, height: p.size }}
            className={`absolute rounded-full ${p.colorClass} shadow-[0_0_10px_rgba(56,189,248,0.55)]`}
          />
        );
      })}
    </div>
  );
}
