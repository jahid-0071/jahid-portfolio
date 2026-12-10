"use client";

import { useEffect, useMemo, useState } from "react";
import { Menu, Moon, Sun, Volume2, VolumeX, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SITE_CONFIG } from "@/config/site";
import { BrandMark } from "@/components/BrandMark";
import { Magnetic } from "@/components/Magnetic";
import { useSound } from "@/components/SoundProvider";
import { useTheme } from "@/components/ThemeProvider";
import { useActiveSection } from "@/hooks/useActiveSection";
import { soundEngine } from "@/lib/soundEngine";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme, mounted } = useTheme();
  const { soundEnabled, toggleSound } = useSound();
  const shouldReduceMotion = useReducedMotion();

  const sectionIds = useMemo(
    () => SITE_CONFIG.navigation.map((item) => item.id),
    [],
  );
  const activeId = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-[var(--border-hairline)] bg-[var(--bg-primary)]/85 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <Magnetic strength={0.2} maxOffset={5}>
          <a
            href="#home"
            data-cursor="nav"
            className="focus-ring group flex items-center gap-2.5 rounded-lg px-1.5 py-1 text-[var(--text-primary)]"
            aria-label={`${SITE_CONFIG.brand.fullName} — Back to top`}
          >
            <BrandMark
              size={32}
              className="text-[var(--text-primary)] transition-transform duration-300 group-hover:scale-105"
            />
            <span className="hidden font-display text-sm font-semibold tracking-wide sm:inline-block">
              {SITE_CONFIG.brand.shortName}
            </span>
          </a>
        </Magnetic>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {SITE_CONFIG.navigation.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={() => soundEngine.playNav()}
                  aria-current={isActive ? "page" : undefined}
                  className={`focus-ring relative rounded-md px-2 py-1.5 text-xs font-medium tracking-wide transition-colors xl:px-3 ${
                    isActive
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)]"
                    />
                  ) : null}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <Magnetic strength={0.22} maxOffset={5}>
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundEnabled}
              aria-label={
                soundEnabled ? "Disable portfolio sound effects" : "Enable portfolio sound effects"
              }
              title={soundEnabled ? "Sound ON" : "Sound OFF"}
              data-testid="sound-toggle-btn"
              className={`focus-ring inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-mono transition-colors ${
                soundEnabled
                  ? "border-sky-500/45 bg-sky-500/12 text-sky-600 dark:text-sky-300"
                  : "border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
              <span className="hidden sm:inline">
                {soundEnabled ? "SFX ON" : "SFX OFF"}
              </span>
            </button>
          </Magnetic>

          <Magnetic strength={0.22} maxOffset={5}>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                toggleTheme();
              }}
              aria-label={
                mounted
                  ? `Switch to ${theme === "dark" ? "light" : "dark"} mode`
                  : "Toggle color theme"
              }
              className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              {mounted && theme === "light" ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4" />
              )}
            </button>
          </Magnetic>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-primary)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="border-b border-[var(--border-hairline)] bg-[var(--bg-primary)]/95 px-4 pt-3 pb-6 backdrop-blur-xl lg:hidden"
          >
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {SITE_CONFIG.navigation.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => {
                        soundEngine.playNav();
                        setMobileOpen(false);
                      }}
                      className={`focus-ring flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "border-sky-500/40 bg-sky-500/10 text-[var(--text-primary)]"
                          : "border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
