"use client";

import { useEffect, useRef, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";

// Worker bundled by Turbopack via the pdf.js documented new-URL form.
const workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

// A PDF preview rendered with pdf.js onto canvases, so the whole frame
// (toolbar, page background, spacing) follows the dashboard theme
// instead of the browser's built-in PDF viewer chrome.
export default function CvPreview({
  src,
  fileName,
}: {
  src: string;
  fileName?: string;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const [pageCount, setPageCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;
    setStatus("loading");
    setPageCount(0);
    const host = hostRef.current;
    if (host) host.innerHTML = "";
    (async () => {
      try {
        const buf = await fetch(src).then((r) => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          return r.arrayBuffer();
        });
        const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
        if (cancelled) return;
        const hostEl = hostRef.current;
        if (!hostEl) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        for (let n = 1; n <= pdf.numPages; n++) {
          if (cancelled) return;
          const page = await pdf.getPage(n);
          const base = page.getViewport({ scale: 1 });
          const width = hostEl.clientWidth || 360;
          const scale = (width / base.width) * dpr;
          const viewport = page.getViewport({ scale });
          const canvas = document.createElement("canvas");
          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);
          const ctx = canvas.getContext("2d");
          if (!ctx) continue;
          await page.render({ canvas, canvasContext: ctx, viewport }).promise;
          if (cancelled) return;
          hostEl.appendChild(canvas);
        }
        setPageCount(pdf.numPages);
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("error");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [src]);

  return (
    <div className="me-preview-doc">
      <div className="me-preview-tools">
        <span>
          {pageCount > 0
            ? `${pageCount} page${pageCount > 1 ? "s" : ""}`
            : "Preview"}
        </span>
        <a href={src} target="_blank" rel="noreferrer">
          Open ↗
        </a>
        <a href={src} download={fileName ?? "cv.pdf"}>
          Download ↓
        </a>
      </div>
      <div className="me-preview-pages">
        <div className="me-preview-canvas-host" ref={hostRef} />
        {status === "loading" && (
          <p className="me-preview-status">Loading preview…</p>
        )}
        {status === "error" && (
          <p className="me-preview-status">
            Couldn&apos;t render a preview.{" "}
            <a href={src} target="_blank" rel="noreferrer">
              Open PDF ↗
            </a>
          </p>
        )}
      </div>
    </div>
  );
}
