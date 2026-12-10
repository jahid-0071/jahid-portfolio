"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
  Award,
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  Trophy,
  X,
} from "lucide-react";
import { ACHIEVEMENTS } from "@/data/achievements";
import type { AchievementItem } from "@/types/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

export function AchievementsSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  const awards = useMemo(
    () => ACHIEVEMENTS.filter((item) => item.category === "awards"),
    [],
  );
  const moments = useMemo(
    () => ACHIEVEMENTS.filter((item) => item.category === "moments"),
    [],
  );

  const selectedIndex = useMemo(
    () => ACHIEVEMENTS.findIndex((item) => item.id === selectedId),
    [selectedId],
  );
  const activeItem: AchievementItem | null =
    selectedIndex >= 0 ? ACHIEVEMENTS[selectedIndex] : null;

  const activeGallery = useMemo(() => {
    if (!activeItem) return [];
    const primary = {
      imageUrl: activeItem.imageUrl,
      imageAlt: activeItem.imageAlt,
      caption: activeItem.caption,
      label: "Award Photograph",
    };
    const supporting = (activeItem.supportingPhotos ?? []).map((photo, idx) => ({
      imageUrl: photo.imageUrl,
      imageAlt: photo.imageAlt,
      caption: photo.caption,
      label:
        (activeItem.supportingPhotos?.length ?? 0) > 1
          ? `Project Photo ${idx + 1}`
          : "Project Photograph",
    }));
    return [primary, ...supporting];
  }, [activeItem]);

  const currentPhoto =
    activeGallery[Math.min(activePhotoIndex, Math.max(activeGallery.length - 1, 0))] ??
    null;

  const openLightbox = (id: string, photoIdx = 0) => {
    setSelectedId(id);
    setActivePhotoIndex(photoIdx);
  };

  useEffect(() => {
    if (!activeItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedId(null);
      if (e.key === "ArrowRight") {
        const next = ACHIEVEMENTS[(selectedIndex + 1) % ACHIEVEMENTS.length];
        setSelectedId(next.id);
        setActivePhotoIndex(0);
      }
      if (e.key === "ArrowLeft") {
        const prev =
          ACHIEVEMENTS[
            (selectedIndex - 1 + ACHIEVEMENTS.length) % ACHIEVEMENTS.length
          ];
        setSelectedId(prev.id);
        setActivePhotoIndex(0);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeItem, selectedIndex]);

  const renderCard = (item: AchievementItem, idx: number, isMoment: boolean) => (
    <Reveal key={item.id} delay={idx * 0.07}>
      <article className="surface-card-interactive group flex h-full flex-col overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1">
        <button
          type="button"
          data-cursor="explore"
          onClick={() => openLightbox(item.id, 0)}
          aria-label={`Open full view of ${item.title}`}
          className="focus-ring relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-left"
        >
          <Image
            src={item.imageUrl}
            alt={item.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, 380px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-80"
          />
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-black/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-md">
            {isMoment ? (
              <Camera className="h-3 w-3 text-sky-300" />
            ) : (
              <Trophy className="h-3 w-3 text-amber-300" />
            )}
            <span>{isMoment ? "Achievement Moment" : "Award"}</span>
          </span>
          <span className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-black/60 text-white backdrop-blur-md transition-transform group-hover:scale-105">
            <Expand className="h-3.5 w-3.5" />
          </span>
        </button>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
            <span>{item.organization}</span>
            {item.date ? <span>{item.date}</span> : null}
          </div>

          <h4 className="mt-2 font-display text-base font-semibold text-[var(--text-primary)] sm:text-lg">
            {item.title}
          </h4>

          <p className="mt-2 flex-1 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
            {item.caption}
          </p>

          {item.tags && item.tags.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-sky-500/25 bg-sky-500/10 px-2 py-0.5 font-mono text-[10px] text-sky-700 dark:text-sky-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}

          {item.supportingPhotos && item.supportingPhotos.length > 0 ? (
            <div className="mt-4 flex items-center gap-3 border-t border-[var(--border-hairline)] pt-3.5">
              {item.supportingPhotos.map((photo, pIdx) => (
                <button
                  key={photo.imageUrl}
                  type="button"
                  data-cursor="explore"
                  onClick={() => openLightbox(item.id, pIdx + 1)}
                  className="focus-ring group/thumb flex w-full items-center gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-2 text-left transition-colors hover:border-sky-400/45"
                >
                  <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
                    <Image
                      src={photo.imageUrl}
                      alt={photo.imageAlt}
                      fill
                      sizes="64px"
                      className="object-cover transition-transform duration-300 group-hover/thumb:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-sky-600 dark:text-sky-400">
                      Project Photo
                    </p>
                    <p className="truncate text-xs font-medium text-[var(--text-primary)]">
                      View Renewable Energy &amp; Oil-to-Gas booth
                    </p>
                  </div>
                  <Expand className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </article>
    </Reveal>
  );

  return (
    <section
      id="achievements"
      className="relative border-t border-[var(--border-hairline)] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="07"
            eyebrow="Awards & Recognition"
            title="Milestones recognized on campus & beyond."
            description="Genuine competition awards, school-level science fair recognition, and presentation moments alongside faculty."
          />
        </Reveal>

        {/* Category 1: Awards & Recognition */}
        <div className="mb-12">
          <Reveal>
            <div className="mb-5 flex items-center gap-2.5">
              <Award className="h-5 w-5 text-amber-500 dark:text-amber-400" />
              <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                Awards &amp; Recognition
              </h3>
            </div>
          </Reveal>
          <div className="grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {awards.map((item, idx) => renderCard(item, idx, false))}
          </div>
        </div>

        {/* Category 2: Achievement Moments */}
        <div>
          <Reveal>
            <div className="mb-5 flex items-center gap-2.5">
              <Camera className="h-5 w-5 text-sky-500 dark:text-sky-400" />
              <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                Achievement Moments
              </h3>
            </div>
          </Reveal>
          <div className="grid max-w-3xl gap-5 sm:grid-cols-2">
            {moments.map((item, idx) => renderCard(item, idx, true))}
          </div>
        </div>
      </div>

      {/* Achievement Lightbox */}
      {activeItem && currentPhoto ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="achievement-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
          onClick={() => setSelectedId(null)}
        >
          <div
            className="surface-card relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] px-4 py-3.5 sm:px-6">
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-sky-500 dark:text-sky-400">
                  {activeItem.event} · {activeItem.organization}
                  {activeItem.date ? ` · ${activeItem.date}` : ""}
                </p>
                <h3
                  id="achievement-lightbox-title"
                  className="truncate font-display text-base font-semibold text-[var(--text-primary)] sm:text-lg"
                >
                  {activeItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Close lightbox"
                className="focus-ring inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative aspect-[16/11] max-h-[64vh] w-full bg-black">
              <Image
                src={currentPhoto.imageUrl}
                alt={currentPhoto.imageAlt}
                fill
                sizes="95vw"
                className="object-contain"
              />
            </div>

            {/* Supporting photo switcher when an achievement has multiple genuine photos */}
            {activeGallery.length > 1 ? (
              <div className="flex flex-wrap items-center justify-center gap-2 border-t border-[var(--border-hairline)] bg-[var(--bg-primary)]/70 px-4 py-2.5">
                {activeGallery.map((photo, pIdx) => (
                  <button
                    key={photo.imageUrl}
                    type="button"
                    onClick={() => setActivePhotoIndex(pIdx)}
                    className={`focus-ring rounded-lg border px-3 py-1 font-mono text-xs transition-colors ${
                      activePhotoIndex === pIdx
                        ? "border-sky-500/45 bg-sky-500/12 text-[var(--text-primary)]"
                        : "border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {photo.label}
                  </button>
                ))}
              </div>
            ) : null}

            <div className="flex flex-col gap-3 border-t border-[var(--border-hairline)] px-4 py-3.5 sm:px-6">
              <p className="text-sm text-[var(--text-secondary)]">
                {currentPhoto.caption}
              </p>

              <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
                <button
                  type="button"
                  onClick={() => {
                    const prev =
                      ACHIEVEMENTS[
                        (selectedIndex - 1 + ACHIEVEMENTS.length) %
                          ACHIEVEMENTS.length
                      ];
                    openLightbox(prev.id, 0);
                  }}
                  className="focus-ring inline-flex items-center gap-1 rounded-md px-2 py-1 hover:text-[var(--text-primary)]"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>
                <span className="font-mono">
                  {selectedIndex + 1} / {ACHIEVEMENTS.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const next =
                      ACHIEVEMENTS[(selectedIndex + 1) % ACHIEVEMENTS.length];
                    openLightbox(next.id, 0);
                  }}
                  className="focus-ring inline-flex items-center gap-1 rounded-md px-2 py-1 hover:text-[var(--text-primary)]"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
