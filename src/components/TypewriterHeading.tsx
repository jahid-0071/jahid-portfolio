"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

interface TypewriterHeadingProps {
  text: string;
  charDelayMs?: number;
  startDelayMs?: number;
  immediate?: boolean;
  className?: string;
  textClassName?: string;
}

/**
 * Progressive typewriter reveal with zero layout shift (reserves exact final bounds)
 * and one-shot IntersectionObserver activation. Respects prefers-reduced-motion.
 */
export function TypewriterHeading({
  text,
  charDelayMs = 26,
  startDelayMs = 80,
  immediate = false,
  className = "",
  textClassName = "",
}: TypewriterHeadingProps) {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const [hasTriggered, setHasTriggered] = useState(immediate);
  const [charCount, setCharCount] = useState(0);
  const [caretHidden, setCaretHidden] = useState(false);

  const effectiveCount = shouldReduceMotion ? text.length : charCount;
  const isComplete = effectiveCount >= text.length;

  useEffect(() => {
    if (shouldReduceMotion || immediate || hasTriggered) return;
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasTriggered, immediate, shouldReduceMotion]);

  useEffect(() => {
    if (shouldReduceMotion || !hasTriggered) return;

    let timeoutId = 0;
    let caretTimer = 0;
    let current = 0;

    const step = () => {
      current += 1;
      setCharCount(current);
      if (current < text.length) {
        timeoutId = window.setTimeout(step, charDelayMs);
      } else {
        caretTimer = window.setTimeout(() => setCaretHidden(true), 650);
      }
    };

    timeoutId = window.setTimeout(step, startDelayMs);

    return () => {
      window.clearTimeout(timeoutId);
      window.clearTimeout(caretTimer);
    };
  }, [charDelayMs, hasTriggered, shouldReduceMotion, startDelayMs, text]);

  const visibleText = text.slice(0, effectiveCount);

  return (
    <span ref={containerRef} className={`relative inline-block ${className}`}>
      {/* Accessible complete text for screen readers */}
      <span className="sr-only">{text}</span>

      {/* Invisible ghost text reserving exact wrapped dimensions (CLS = 0) */}
      <span aria-hidden="true" className="invisible select-none">
        {text}
      </span>

      {/* Progressive visual typing overlay */}
      <span aria-hidden="true" className={`absolute inset-0 ${textClassName}`}>
        {visibleText}
        {!shouldReduceMotion && hasTriggered && !caretHidden ? (
          <span
            className={`ml-0.5 inline-block h-[0.82em] w-[2px] translate-y-[0.06em] bg-sky-400 align-baseline ${
              isComplete ? "opacity-0 transition-opacity duration-500" : "opacity-90"
            }`}
          />
        ) : null}
      </span>
    </span>
  );
}
