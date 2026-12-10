"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { soundEngine } from "@/lib/soundEngine";

interface SoundContextValue {
  soundEnabled: boolean;
  toggleSound: () => void;
  setSoundEnabled: (enabled: boolean) => void;
}

const SoundContext = createContext<SoundContextValue>({
  soundEnabled: false,
  toggleSound: () => {},
  setSoundEnabled: () => {},
});

const PREF_STORAGE_KEY = "jh-portfolio-sound-pref";

export function SoundProvider({ children }: { children: ReactNode }) {
  // Always OFF by default on initial load; never autoplay sound without intentional user toggle
  const [soundEnabled, setSoundEnabledState] = useState(false);

  useEffect(() => {
    soundEngine.setEnabled(soundEnabled);
    document.documentElement.dataset.soundEnabled = soundEnabled ? "true" : "false";
  }, [soundEnabled]);

  // Delegated global click handler so all interactive buttons, links, cards, and nav items
  // produce subtle tactile feedback when Sound is ON (zero sound when OFF).
  useEffect(() => {
    if (!soundEnabled) return;

    const handleDocumentClick = (e: MouseEvent) => {
      if (!(e.target instanceof Element)) return;

      // Skip sound toggle itself & specialized interactive controls with custom audio
      if (
        e.target.closest(
          '[data-testid="sound-toggle-btn"], [data-testid="door-pull-cord"], [data-testid="interactive-door-leaf"], [data-testid^="wheel-segment-"]',
        )
      ) {
        return;
      }

      const navLink = e.target.closest(
        'header nav a, footer nav a, a[href^="#"]',
      );
      if (navLink) {
        soundEngine.playNav();
        return;
      }

      const interactive = e.target.closest(
        'button:not(:disabled), [role="button"], a[href]',
      );
      if (interactive) {
        soundEngine.playClick();
      }
    };

    document.addEventListener("click", handleDocumentClick, { passive: true });
    return () => document.removeEventListener("click", handleDocumentClick);
  }, [soundEnabled]);

  const setSoundEnabled = useCallback((next: boolean) => {
    setSoundEnabledState(next);
    soundEngine.setEnabled(next);
    try {
      window.localStorage.setItem(PREF_STORAGE_KEY, next ? "on" : "off");
    } catch {
      // Ignore storage failures
    }
    if (next) {
      soundEngine.playConfirmEnable();
    }
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled(!soundEnabled);
  }, [setSoundEnabled, soundEnabled]);

  return (
    <SoundContext.Provider
      value={{ soundEnabled, toggleSound, setSoundEnabled }}
    >
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  return useContext(SoundContext);
}
