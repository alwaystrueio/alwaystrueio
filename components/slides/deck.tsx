"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import clsx from "clsx";
import { EYEBROW, SLIDE_HEIGHT, SLIDE_WIDTH } from "./layouts";

export type DeckSlide = {
  /** Shown in the top-right corner of the slide and used as its accessible label. */
  section: string;
  content: ReactNode;
  /** Drop the standard top and bottom bars, for title and closing slides. */
  bare?: boolean;
};

/**
 * A full-screen presentation. Every slide is drawn on a fixed 1920×1080 canvas
 * and scaled to fit the window, so a slide looks the same on a laptop, a
 * projector and in the printed PDF.
 *
 *   → ↓ Space PageDown   next          ← ↑ PageUp   previous
 *   Home / End           first / last  F            fullscreen
 *
 * The current slide is kept in the URL hash (#4), so a reload stays put and a
 * link can point at one slide. Printing (Ctrl+P → Save as PDF) outputs one
 * slide per page.
 */
export function Deck({ title, slides }: { title: string; slides: DeckSlide[] }) {
  const [index, setIndex] = useState(0);
  const [scale, setScale] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);
  const last = slides.length - 1;

  const go = useCallback(
    (next: number) => setIndex(Math.max(0, Math.min(last, next))),
    [last],
  );

  // Fit the canvas to the window, letterboxing whichever side is longer.
  useEffect(() => {
    const fit = () =>
      setScale(
        Math.min(window.innerWidth / SLIDE_WIDTH, window.innerHeight / SLIDE_HEIGHT),
      );
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  // Read the slide from the hash on load and whenever it is edited by hand.
  useEffect(() => {
    const read = () => {
      const n = Number.parseInt(window.location.hash.slice(1), 10);
      if (Number.isFinite(n)) go(n - 1);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [go]);

  useEffect(() => {
    window.history.replaceState(null, "", `#${index + 1}`);
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      switch (e.key) {
        case "ArrowRight":
        case "ArrowDown":
        case "PageDown":
        case " ":
          e.preventDefault();
          setIndex((i) => Math.min(last, i + 1));
          break;
        case "ArrowLeft":
        case "ArrowUp":
        case "PageUp":
          e.preventDefault();
          setIndex((i) => Math.max(0, i - 1));
          break;
        case "Home":
          e.preventDefault();
          setIndex(0);
          break;
        case "End":
          e.preventDefault();
          setIndex(last);
          break;
        case "f":
        case "F":
          toggleFullscreen();
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [last]);

  return (
    <div
      className="deck fixed inset-0 overflow-hidden bg-black print:static print:overflow-visible"
      onTouchStart={(e) => {
        touchX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const start = touchX.current;
        const end = e.changedTouches[0]?.clientX;
        touchX.current = null;
        if (start == null || end == null || Math.abs(end - start) < 50) return;
        go(end < start ? index + 1 : index - 1);
      }}
    >
      <style>{PRINT_CSS}</style>

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={title}
        className={clsx(
          "absolute left-1/2 top-1/2 origin-center print:static print:!transform-none",
          scale === null && "invisible print:visible",
        )}
        style={{
          width: SLIDE_WIDTH,
          height: SLIDE_HEIGHT,
          transform: `translate(-50%, -50%) scale(${scale ?? 1})`,
        }}
      >
        {slides.map((slide, i) => (
          <section
            key={i}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}: ${slide.section}`}
            aria-hidden={i !== index || undefined}
            className={clsx(
              "relative h-full w-full flex-col overflow-hidden bg-ink text-bone print:flex print:break-after-page print:last:break-after-auto",
              i === index ? "flex" : "hidden",
            )}
            style={{ width: SLIDE_WIDTH, height: SLIDE_HEIGHT }}
          >
            {slide.bare ? (
              slide.content
            ) : (
              <>
                <header className="flex items-center justify-between px-[120px] pt-[64px]">
                  <Image
                    src="/logo-solid-con-texto-verde.svg"
                    alt="alwaystrue"
                    width={168}
                    height={36}
                    className="h-[40px] w-auto"
                  />
                  <span className={clsx(EYEBROW, "text-muted")}>{slide.section}</span>
                </header>
                <div className="flex min-h-0 flex-1 flex-col px-[120px] py-[56px]">
                  {slide.content}
                </div>
                <footer className="flex items-center justify-between border-t border-line px-[120px] py-[32px]">
                  <span className={clsx(EYEBROW, "text-muted")}>{title}</span>
                  <span className="font-mono text-[20px] text-muted">
                    <span className="text-bone">{String(i + 1).padStart(2, "0")}</span>
                    {" / "}
                    {String(slides.length).padStart(2, "0")}
                  </span>
                </footer>
              </>
            )}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-[6px] bg-brand transition-[width] duration-300 print:hidden"
              style={{ width: `${((i + 1) / slides.length) * 100}%` }}
            />
          </section>
        ))}
      </div>

      <nav
        aria-label="Slide controls"
        className="absolute bottom-4 right-4 flex items-center gap-1 rounded-sm border border-line bg-ink-raised/90 p-1 opacity-0 transition-opacity hover:opacity-100 focus-within:opacity-100 print:hidden"
      >
        <ControlButton label="Previous slide" onClick={() => go(index - 1)} disabled={index === 0}>
          ←
        </ControlButton>
        <span className="px-2 font-mono text-xs text-muted">
          {index + 1} / {slides.length}
        </span>
        <ControlButton label="Next slide" onClick={() => go(index + 1)} disabled={index === last}>
          →
        </ControlButton>
        <ControlButton label="Toggle fullscreen" onClick={toggleFullscreen}>
          ⛶
        </ControlButton>
      </nav>

      <p aria-live="polite" className="sr-only">
        Slide {index + 1} of {slides.length}: {slides[index]?.section}
      </p>
    </div>
  );
}

function ControlButton({
  label,
  onClick,
  disabled = false,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className="flex h-9 w-9 items-center justify-center font-mono text-sm text-bone transition-colors hover:text-brand disabled:opacity-30 disabled:hover:text-bone"
    >
      {children}
    </button>
  );
}

function toggleFullscreen() {
  if (document.fullscreenElement) void document.exitFullscreen();
  else void document.documentElement.requestFullscreen?.();
}

// One slide per page at the canvas's own size, with the dark backgrounds kept.
const PRINT_CSS = `
@media print {
  @page { size: ${SLIDE_WIDTH}px ${SLIDE_HEIGHT}px; margin: 0; }
  html, body { background: var(--ink); }
  .deck, .deck * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
}
`;
