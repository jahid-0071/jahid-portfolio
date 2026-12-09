"use client";

import { ArrowUp, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { BrandMark } from "@/components/BrandMark";
import { InnovationWheel } from "@/components/InnovationWheel";
import { Magnetic } from "@/components/Magnetic";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";

export function Footer() {
  const year = new Date().getFullYear();
  const github = SITE_CONFIG.socials.find((s) => s.id === "github");
  const linkedin = SITE_CONFIG.socials.find((s) => s.id === "linkedin");
  const email = SITE_CONFIG.contact.email;

  return (
    <footer className="relative z-10 border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)]/70 pt-16 pb-10 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Eight-Segment Interactive Innovation Wheel */}
        <div className="mb-14 flex flex-col items-center text-center">
          <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.24em] text-sky-600 dark:text-sky-400">
            Engineering Philosophy
          </p>

          <InnovationWheel />

          {/* Exact Final Footer Signature Text */}
          <div className="mt-7 space-y-1.5">
            <p className="font-display text-sm font-semibold tracking-[0.26em] text-[var(--text-primary)] uppercase sm:text-base">
              MADE WITH PASSION
            </p>
            <p className="font-mono text-xs tracking-[0.2em] text-sky-600 uppercase dark:text-sky-400">
              BY MD. JAHID HASAN
            </p>
          </div>
        </div>

        {/* Brand, Navigation Shortcuts & Social Links */}
        <div className="flex flex-col justify-between gap-8 border-t border-[var(--border-hairline)] pt-10 md:flex-row md:items-center">
          <div className="flex items-center gap-3.5">
            <BrandMark size={36} className="text-[var(--text-primary)]" />
            <div>
              <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                {SITE_CONFIG.brand.fullName}
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                {SITE_CONFIG.brand.title} · {SITE_CONFIG.brand.university}
              </p>
            </div>
          </div>

          <nav aria-label="Footer Shortcuts" className="flex flex-wrap gap-x-5 gap-y-2">
            {SITE_CONFIG.navigation.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="focus-ring rounded text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {github && github.verified ? (
              <Magnetic strength={0.26} maxOffset={5}>
                <a
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
              </Magnetic>
            ) : null}

            {linkedin && linkedin.verified ? (
              <Magnetic strength={0.26} maxOffset={5}>
                <a
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </Magnetic>
            ) : null}

            {email ? (
              <Magnetic strength={0.26} maxOffset={5}>
                <a
                  href={`mailto:${email}`}
                  aria-label={`Email ${email}`}
                  title={email}
                  className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </Magnetic>
            ) : null}

            <Magnetic strength={0.22} maxOffset={5}>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                aria-label="Back to top"
                className="focus-ring inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                <span>Top</span>
              </button>
            </Magnetic>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-[var(--border-hairline)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>
            © {year} {SITE_CONFIG.brand.fullName}. Built with Next.js, TypeScript &amp; Tailwind CSS.
          </p>
          <p className="font-mono text-[11px]">
            {SITE_CONFIG.brand.location} · Expected Graduation {SITE_CONFIG.brand.expectedGraduation}
          </p>
        </div>
      </div>
    </footer>
  );
}
