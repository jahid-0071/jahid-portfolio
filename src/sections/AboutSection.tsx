import { GraduationCap, MapPin, ShieldCheck, Terminal } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="01"
            eyebrow="About Me"
            title={SITE_CONFIG.about.heading}
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrative */}
          <Reveal delay={0.05} className="space-y-5 lg:col-span-7">
            {SITE_CONFIG.about.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-[1.8] text-[var(--text-secondary)] sm:text-[1.0625rem]"
              >
                {paragraph}
              </p>
            ))}

            {/* Areas of Interest */}
            <div className="pt-4">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Core Areas of Interest
              </p>
              <div className="flex flex-wrap gap-2">
                {SITE_CONFIG.about.areasOfInterest.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Architectural Pillars + Verified Snapshot */}
          <Reveal delay={0.12} className="space-y-4 lg:col-span-5">
            <div className="surface-card rounded-2xl p-6">
              <div className="mb-5 flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  Identity Snapshot
                </span>
                <Terminal className="h-4 w-4 text-sky-500 dark:text-sky-400" />
              </div>

              <dl className="space-y-3.5 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[var(--text-muted)]">Full Name</dt>
                  <dd className="text-right font-medium text-[var(--text-primary)]">
                    {SITE_CONFIG.brand.fullName}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[var(--text-muted)]">Discipline</dt>
                  <dd className="text-right font-medium text-[var(--text-primary)]">
                    {SITE_CONFIG.brand.title}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="flex items-center gap-1.5 text-[var(--text-muted)]">
                    <GraduationCap className="h-3.5 w-3.5" />
                    <span>University</span>
                  </dt>
                  <dd className="text-right font-medium text-[var(--text-primary)]">
                    {SITE_CONFIG.brand.university}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="flex items-center gap-1.5 text-[var(--text-muted)]">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>Location</span>
                  </dt>
                  <dd className="text-right font-medium text-[var(--text-primary)]">
                    {SITE_CONFIG.brand.location}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {SITE_CONFIG.about.pillars.map((pillar) => (
                <div
                  key={pillar.label}
                  className="surface-card rounded-xl p-4"
                >
                  <div className="mb-1.5 flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-sky-500 dark:text-sky-400" />
                    <h3 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                      {pillar.label}
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
