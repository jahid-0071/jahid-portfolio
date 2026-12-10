"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
  Award,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Image as ImageIcon,
  X,
} from "lucide-react";
import { CERTIFICATES } from "@/data/certificates";
import type { CertificateFileType, CertificateItem } from "@/types/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { soundEngine } from "@/lib/soundEngine";

const PdfCanvasViewer = dynamic(
  () =>
    import("@/components/PdfCanvasViewer").then((mod) => mod.PdfCanvasViewer),
  { ssr: false },
);

type FilterType = "all" | CertificateFileType;

export function CertificatesSection() {
  const [filter, setFilter] = useState<FilterType>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (filter === "all") return CERTIFICATES;
    return CERTIFICATES.filter((c) => c.fileType === filter);
  }, [filter]);

  const selectedIndex = useMemo(
    () => filtered.findIndex((c) => c.id === selectedId),
    [filtered, selectedId],
  );
  const activeCert: CertificateItem | null =
    selectedIndex >= 0 ? filtered[selectedIndex] : null;

  useEffect(() => {
    if (!activeCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedId(null);
      if (e.key === "ArrowRight" && filtered.length > 1) {
        const next = filtered[(selectedIndex + 1) % filtered.length];
        setSelectedId(next.id);
      }
      if (e.key === "ArrowLeft" && filtered.length > 1) {
        const prev =
          filtered[(selectedIndex - 1 + filtered.length) % filtered.length];
        setSelectedId(prev.id);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeCert, filtered, selectedIndex]);

  const pdfCount = CERTIFICATES.filter((c) => c.fileType === "pdf").length;
  const imgCount = CERTIFICATES.filter((c) => c.fileType === "image").length;

  return (
    <section
      id="certificates"
      className="relative border-t border-[var(--border-hairline)] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeader
              index="06"
              eyebrow="Certificates"
              title="Verified coursework and academic certificates."
              description="Original PDF and image certificates earned across mathematics, data structures, and digital electronics."
            />
          </Reveal>

          {/* Filter pills */}
          <Reveal delay={0.08} className="mb-12 flex flex-wrap gap-2 md:mb-16">
            {[
              { id: "all" as const, label: `All (${CERTIFICATES.length})` },
              { id: "pdf" as const, label: `PDF (${pdfCount})` },
              { id: "image" as const, label: `Images (${imgCount})` },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setFilter(tab.id);
                  }}
                  className={`focus-ring rounded-lg border px-3.5 py-2 font-mono text-xs transition-colors ${
                    active
                      ? "border-sky-500/45 bg-sky-500/12 text-[var(--text-primary)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </Reveal>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 0.06} soundCue={idx === 0 ? "card" : "none"}>
              <article
                data-cursor="open"
                className="surface-card-interactive flex h-full flex-col overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1"
              >
                {/* Preview Surface */}
                <button
                  type="button"
                  data-cursor="open"
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedId(cert.id);
                  }}
                  aria-label={`View certificate: ${cert.title}`}
                  className="focus-ring group relative aspect-[16/11] w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-left"
                >
                  {cert.fileType === "image" ? (
                    <>
                      <Image
                        src={cert.fileUrl}
                        alt={`${cert.title} certificate issued by ${cert.issuer}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="bg-white object-contain p-1.5 transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-md border border-white/20 bg-black/65 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-md">
                        <ImageIcon className="h-3 w-3 text-sky-300" />
                        <span>PNG</span>
                      </span>
                    </>
                  ) : (
                    /* Architectural PDF Certificate Plate */
                    <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[var(--bg-elevated)] via-[var(--bg-primary)] to-[var(--bg-subtle)] p-5 transition-colors group-hover:bg-[var(--bg-elevated)]">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-sky-600 dark:text-sky-300">
                          <FileText className="h-3 w-3" />
                          <span>PDF Document</span>
                        </span>
                        <Award className="h-5 w-5 text-indigo-400/80 transition-transform duration-300 group-hover:scale-110" />
                      </div>

                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                          {cert.certificateType}
                        </p>
                        <p className="mt-1 line-clamp-2 font-display text-base font-semibold text-[var(--text-primary)]">
                          {cert.title}
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-2.5 font-mono text-[11px] text-[var(--text-secondary)]">
                        <span className="truncate pr-2">{cert.subject}</span>
                        <span className="shrink-0 text-sky-500 dark:text-sky-400">
                          Preview →
                        </span>
                      </div>
                    </div>
                  )}
                </button>

                {/* Certificate Metadata */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                    <span className="truncate">{cert.issuer}</span>
                    {cert.date ? (
                      <span className="inline-flex shrink-0 items-center gap-1 text-[var(--text-secondary)]">
                        <Calendar className="h-3 w-3" />
                        {cert.date}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-[var(--text-primary)]">
                    {cert.title}
                  </h3>

                  <p className="mt-2 flex-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {cert.details}
                  </p>

                  {/* Actions */}
                  <div className="mt-5 flex items-center gap-2 border-t border-[var(--border-hairline)] pt-4">
                    <button
                      type="button"
                      data-cursor="button"
                      onClick={() => setSelectedId(cert.id)}
                      className="focus-ring inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-sky-400/50"
                    >
                      <Eye className="h-3.5 w-3.5 text-sky-500 dark:text-sky-400" />
                      <span>View Certificate</span>
                    </button>

                    <a
                      href={cert.fileUrl}
                      download={cert.fileName}
                      data-cursor="button"
                      aria-label={`Download ${cert.title}`}
                      className="focus-ring inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download</span>
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Certificate Viewer Modal (Supports Image & PDF) */}
      {activeCert ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-3 sm:p-6"
          onClick={() => setSelectedId(null)}
        >
          <div
            className="surface-card relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] px-4 py-3.5 sm:px-6">
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[11px] uppercase tracking-wider text-sky-500 dark:text-sky-400">
                  {activeCert.issuer}
                  {activeCert.date ? ` · ${activeCert.date}` : ""}
                </p>
                <h3
                  id="cert-modal-title"
                  className="truncate font-display text-base font-semibold text-[var(--text-primary)] sm:text-lg"
                >
                  {activeCert.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={activeCert.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Open Original</span>
                </a>

                <a
                  href={activeCert.fileUrl}
                  download={activeCert.fileName}
                  className="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-sky-500/35 bg-sky-500/12 px-3 py-1.5 text-xs font-medium text-sky-600 dark:text-sky-300"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Download</span>
                </a>

                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  aria-label="Close certificate preview"
                  className="focus-ring inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="relative flex-1 overflow-auto bg-[var(--bg-primary)] p-3 sm:p-5">
              {activeCert.fileType === "image" ? (
                <div className="relative mx-auto aspect-[4/3] max-h-[70vh] w-full">
                  <Image
                    src={activeCert.fileUrl}
                    alt={`${activeCert.title} full view`}
                    fill
                    sizes="95vw"
                    className="object-contain"
                  />
                </div>
              ) : (
                <PdfCanvasViewer
                  key={activeCert.fileUrl}
                  fileUrl={activeCert.fileUrl}
                  title={activeCert.title}
                />
              )}
            </div>

            {/* Modal Footer Controls */}
            {filtered.length > 1 ? (
              <div className="flex items-center justify-between border-t border-[var(--border-hairline)] px-4 py-2.5 text-xs text-[var(--text-secondary)] sm:px-6">
                <button
                  type="button"
                  onClick={() => {
                    const prev =
                      filtered[
                        (selectedIndex - 1 + filtered.length) % filtered.length
                      ];
                    setSelectedId(prev.id);
                  }}
                  className="focus-ring inline-flex items-center gap-1 rounded-md px-2 py-1 hover:text-[var(--text-primary)]"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>
                <span className="font-mono">
                  {selectedIndex + 1} / {filtered.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const next = filtered[(selectedIndex + 1) % filtered.length];
                    setSelectedId(next.id);
                  }}
                  className="focus-ring inline-flex items-center gap-1 rounded-md px-2 py-1 hover:text-[var(--text-primary)]"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
