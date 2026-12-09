import { ArrowUpRight } from "lucide-react";
import { COMPETITIVE_PLATFORMS } from "@/data/competitiveProgramming";
import type { CompetitivePlatformProfile } from "@/types/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

function PlatformLogo({ id }: { id: CompetitivePlatformProfile["id"] }) {
  switch (id) {
    case "codeforces":
      return (
        <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className="h-6 w-6">
          <rect x="4" y="10" width="5" height="13" rx="1.5" fill="currentColor" opacity="0.7" />
          <rect x="11.5" y="5" width="5" height="18" rx="1.5" fill="currentColor" />
          <rect x="19" y="13" width="5" height="10" rx="1.5" fill="currentColor" opacity="0.85" />
        </svg>
      );
    case "beecrowd":
      return (
        <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className="h-6 w-6">
          <path
            d="M14 4L23 9.2V18.8L14 24L5 18.8V9.2L14 4Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <ellipse cx="14" cy="14.5" rx="4.5" ry="5.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M9.8 13H18.2M10.2 16.5H17.8" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "codechef":
      return (
        <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className="h-6 w-6">
          <path
            d="M8 14C6 14 4.5 12.5 4.5 10.5C4.5 8.5 6 7 8 7C8.8 5.2 11.2 4 14 4C16.8 4 19.2 5.2 20 7C22 7 23.5 8.5 23.5 10.5C23.5 12.5 22 14 20 14V18.5C20 19.6 19.1 20.5 18 20.5H10C8.9 20.5 8 19.6 8 18.5V14Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M8.5 23.5H19.5M11.5 14V17.5M16.5 14V17.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "vjudge":
      return (
        <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className="h-6 w-6">
          <path
            d="M6 7L14 22L22 7"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10.5 7L14 14L17.5 7"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.7"
          />
        </svg>
      );
    case "hackerrank":
      return (
        <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className="h-6 w-6">
          <path
            d="M14 3.5L23.5 9V19L14 24.5L4.5 19V9L14 3.5Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M10.5 9.5V18.5M17.5 9.5V18.5M10.5 14H17.5"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case "leetcode":
      return (
        <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className="h-6 w-6">
          <path
            d="M16.5 6.5L9 14L16.5 21.5M19.5 10.5L22 14L19.5 17.5M13 14H22"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function CompetitiveProgrammingSection() {
  return (
    <section
      id="competitive-programming"
      className="relative border-t border-[var(--border-hairline)] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="04"
            eyebrow="Problem Solving"
            title="Competitive Programming"
            description="Verified coding-platform profiles where I practice data structures, algorithms, and analytical problem solving."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COMPETITIVE_PLATFORMS.map((platform, idx) => (
            <Reveal key={platform.id} delay={idx * 0.06}>
              <a
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="button"
                className="surface-card-interactive focus-ring group flex h-full flex-col justify-between rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border ${platform.accentClass}`}
                  >
                    <PlatformLogo id={platform.id} />
                  </div>

                  <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)] transition-colors group-hover:border-sky-400/40 group-hover:text-[var(--text-primary)]">
                    <span>Profile</span>
                    <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                <div className="mt-6">
                  <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                    {platform.name}
                  </h3>
                  <div className="mt-2 flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3 font-mono text-xs">
                    <span className="text-[var(--text-muted)]">
                      {platform.handleLabel}
                    </span>
                    <span className="truncate font-medium text-[var(--text-secondary)] group-hover:text-sky-500 dark:group-hover:text-sky-400">
                      {platform.handleValue}
                    </span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
