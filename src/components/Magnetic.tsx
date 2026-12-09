"use client";

import { useRef, type ReactNode } from "react";

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  maxOffset?: number;
  disabled?: boolean;
  className?: string;
}

/**
 * Subtle magnetic hover attraction for desktop fine-pointer devices.
 * Uses direct DOM transforms via ref (zero React re-renders on pointer move).
 */
export function Magnetic({
  children,
  strength = 0.22,
  maxOffset = 7,
  disabled = false,
  className = "inline-flex",
}: MagneticProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  const canActivate = () => {
    if (disabled || typeof window === "undefined") return false;
    return (
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType && e.pointerType !== "mouse") return;
    if (!canActivate()) return;
    const el = wrapperRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);

    const dx = Math.max(-maxOffset, Math.min(maxOffset, relX * strength));
    const dy = Math.max(-maxOffset, Math.min(maxOffset, relY * strength));

    el.style.transition = "transform 110ms cubic-bezier(0.22, 1, 0.36, 1)";
    el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
  };

  const handlePointerLeave = () => {
    const el = wrapperRef.current;
    if (!el) return;
    el.style.transition = "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)";
    el.style.transform = "translate3d(0px, 0px, 0)";
  };

  return (
    <div
      ref={wrapperRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={className}
    >
      {children}
    </div>
  );
}
