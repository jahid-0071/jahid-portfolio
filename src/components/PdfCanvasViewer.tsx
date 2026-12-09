"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Loader2 } from "lucide-react";

interface PdfCanvasViewerProps {
  fileUrl: string;
  title: string;
}

export function PdfCanvasViewer({ fileUrl, title }: PdfCanvasViewerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [numPages, setNumPages] = useState(1);
  const [renderedKey, setRenderedKey] = useState<string | null>(null);
  const [errorState, setErrorState] = useState<{
    key: string;
    message: string;
  } | null>(null);

  const currentKey = `${fileUrl}:${pageNumber}`;
  const error = errorState?.key === currentKey ? errorState.message : null;
  const loading = renderedKey !== currentKey && !error;

  useEffect(() => {
    let cancelled = false;
    let renderTask: { cancel: () => void } | null = null;

    async function renderPdf() {
      try {
        const pdfjsLib = await import("pdfjs-dist");
        pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        const loadingTask = pdfjsLib.getDocument({ url: fileUrl });
        const pdfDoc = await loadingTask.promise;
        if (cancelled) return;

        setNumPages(pdfDoc.numPages);
        const safePage = Math.min(Math.max(1, pageNumber), pdfDoc.numPages);
        const page = await pdfDoc.getPage(safePage);
        if (cancelled) return;

        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const availableWidth = Math.max(container.clientWidth - 24, 300);
        const cssScale = Math.min(availableWidth / baseViewport.width, 1.8);
        const outputScale = Math.min(window.devicePixelRatio || 1, 2);

        const viewport = page.getViewport({ scale: cssScale });
        canvas.width = Math.floor(viewport.width * outputScale);
        canvas.height = Math.floor(viewport.height * outputScale);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        const context = canvas.getContext("2d");
        if (!context) {
          throw new Error("Canvas 2D context unavailable");
        }

        const transform =
          outputScale !== 1
            ? [outputScale, 0, 0, outputScale, 0, 0]
            : undefined;

        const task = page.render({
          canvas,
          canvasContext: context,
          viewport,
          transform,
        });
        renderTask = task;
        await task.promise;

        if (!cancelled) {
          setRenderedKey(`${fileUrl}:${pageNumber}`);
        }
      } catch (err) {
        if (cancelled) return;
        const message =
          err instanceof Error && err.name === "RenderingCancelledException"
            ? null
            : "Unable to render PDF preview inline.";
        if (message) {
          setErrorState({ key: `${fileUrl}:${pageNumber}`, message });
        }
      }
    }

    renderPdf();

    return () => {
      cancelled = true;
      if (renderTask) {
        try {
          renderTask.cancel();
        } catch {
          // Ignore cancellation errors
        }
      }
    };
  }, [fileUrl, pageNumber]);

  return (
    <div ref={containerRef} className="flex w-full flex-col items-center gap-3">
      <div className="relative flex min-h-[320px] w-full items-center justify-center overflow-auto rounded-xl border border-[var(--border-hairline)] bg-neutral-100 p-3 dark:bg-neutral-900">
        {loading ? (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-black/25 backdrop-blur-[2px]">
            <Loader2 className="h-6 w-6 animate-spin text-sky-400" />
            <span className="font-mono text-xs text-white">
              Rendering certificate...
            </span>
          </div>
        ) : null}

        {error ? (
          <div className="flex flex-col items-center gap-3 p-6 text-center">
            <p className="text-sm text-[var(--text-secondary)]">{error}</p>
            <a
              href={fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-sky-500/40 bg-sky-500/12 px-4 py-2 text-xs font-medium text-sky-600 dark:text-sky-300"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Open PDF in New Tab</span>
            </a>
          </div>
        ) : (
          <canvas
            ref={canvasRef}
            aria-label={`PDF preview of ${title}`}
            className="max-w-full rounded-lg bg-white shadow-lg"
          />
        )}
      </div>

      {numPages > 1 ? (
        <div className="flex items-center gap-3 font-mono text-xs text-[var(--text-secondary)]">
          <button
            type="button"
            disabled={pageNumber <= 1}
            onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
            className="focus-ring inline-flex items-center gap-1 rounded-md border border-[var(--border-hairline)] px-2.5 py-1 disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Page Prev</span>
          </button>
          <span>
            Page {pageNumber} / {numPages}
          </span>
          <button
            type="button"
            disabled={pageNumber >= numPages}
            onClick={() => setPageNumber((p) => Math.min(numPages, p + 1))}
            className="focus-ring inline-flex items-center gap-1 rounded-md border border-[var(--border-hairline)] px-2.5 py-1 disabled:opacity-40"
          >
            <span>Page Next</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
