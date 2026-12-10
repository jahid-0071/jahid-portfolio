"use client";

import { useEffect, useRef } from "react";
import { useSound } from "@/components/SoundProvider";
import { soundEngine } from "@/lib/soundEngine";

const OBSERVED_SECTION_IDS = [
  "home",
  "door-experience",
  "about",
  "skills",
  "journey",
  "competitive-programming",
  "projects",
  "certificates",
  "achievements",
  "education",
  "contact",
  "footer-showcase",
];

/**
 * Observes major portfolio sections and key reveal milestones, playing subtle
 * throttled transition sounds ONLY when Sound is explicitly enabled by the visitor.
 */
export function ScrollSoundObserver() {
  const { soundEnabled } = useSound();
  const lastSectionRef = useRef<string | null>(null);
  const seenRevealsRef = useRef<WeakSet<Element>>(new WeakSet());

  useEffect(() => {
    if (!soundEnabled) {
      lastSectionRef.current = null;
      seenRevealsRef.current = new WeakSet();
      return;
    }

    const sectionElements = OBSERVED_SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter((el): el is HTMLElement => el !== null);

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const best = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!best?.target?.id) return;
        const id = best.target.id;
        if (lastSectionRef.current !== id) {
          lastSectionRef.current = id;
          if (id !== "home") {
            soundEngine.playSectionEntry(id);
          }
        }
      },
      {
        rootMargin: "-18% 0px -45% 0px",
        threshold: [0.16, 0.35],
      },
    );

    sectionElements.forEach((el) => sectionObserver.observe(el));

    // Observe key milestone & card reveal items with strict one-shot + cooldown protection
    const revealTargets = Array.from(
      document.querySelectorAll<HTMLElement>(
        "#journey li, #skills article, #competitive-programming a, #projects article, #certificates article, #achievements article",
      ),
    );

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (seenRevealsRef.current.has(entry.target)) continue;
          seenRevealsRef.current.add(entry.target);

          if (entry.target.closest("#journey")) {
            soundEngine.playTimelineMilestone();
          } else {
            soundEngine.playCardPop();
          }
          break; // Play at most one reveal cue per intersection batch
        }
      },
      {
        threshold: 0.25,
      },
    );

    revealTargets.forEach((el) => revealObserver.observe(el));

    return () => {
      sectionObserver.disconnect();
      revealObserver.disconnect();
    };
  }, [soundEnabled]);

  return null;
}
