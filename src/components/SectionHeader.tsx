import { TypewriterHeading } from "@/components/TypewriterHeading";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeaderProps) {
  const centered = align === "center";

  return (
    <div
      className={`mb-12 md:mb-16 ${
        centered ? "mx-auto max-w-2xl text-center" : "max-w-3xl"
      }`}
    >
      <div
        className={`mb-4 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400 ${
          centered ? "justify-center" : ""
        }`}
      >
        <span className="inline-flex h-6 min-w-6 items-center justify-center rounded border border-sky-500/30 bg-sky-500/10 px-1.5 text-[11px] font-semibold">
          {index}
        </span>
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
        <TypewriterHeading text={title} charDelayMs={24} startDelayMs={90} />
      </h2>

      {description ? (
        <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
