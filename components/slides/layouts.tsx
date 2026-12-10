import type { ReactNode } from "react";
import clsx from "clsx";

/**
 * The standard slide layouts. Every deck is built from these, so slides share
 * one type scale, one grid and one set of margins. Sizes are in px on the
 * 1920×1080 canvas that <Deck> scales to the window.
 *
 *   TitleSlide      Opening slide: eyebrow, huge title, subtitle, meta row.
 *   SectionSlide    Chapter divider: number, title, one-line summary.
 *   ContentSlide    The workhorse: eyebrow, title, optional intro, body.
 *   StatementSlide  One big sentence or number, centred.
 *
 * Bodies for ContentSlide:
 *   CardGrid        Numbered cells in the site's hairline grid.
 *   Checklist       Ticked lines, for requirements and next steps.
 *   Timeline        Time on the left, what happens on the right.
 */

export const SLIDE_WIDTH = 1920;
export const SLIDE_HEIGHT = 1080;

/** Eyebrows and labels: the site's .label, sized for the canvas. */
export const EYEBROW = "font-mono text-[20px] font-medium uppercase tracking-[0.18em]";

export function TitleSlide({
  eyebrow,
  title,
  subtitle,
  meta = [],
  footer,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  meta?: string[];
  footer?: ReactNode;
}) {
  return (
    <div className="relative isolate flex h-full flex-col justify-between px-[120px] py-[96px]">
      <div
        aria-hidden="true"
        className="absolute right-[-200px] top-[-200px] -z-10 h-[900px] w-[900px] rounded-full bg-[rgba(154,244,123,0.08)] blur-[160px]"
      />
      <p className={clsx(EYEBROW, "flex items-center gap-4 text-brand")}>
        <span aria-hidden="true" className="h-[12px] w-[12px] rounded-full bg-brand" />
        {eyebrow}
      </p>
      <div>
        <h1 className="max-w-[16ch] font-display text-[176px] leading-[0.92] tracking-[-0.03em] text-bone">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-[48px] max-w-[48ch] text-[40px] leading-snug text-muted">
            {subtitle}
          </p>
        ) : null}
      </div>
      <div className="flex items-end justify-between gap-12">
        <ul className={clsx(EYEBROW, "flex gap-[48px] text-bone")}>
          {meta.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {footer}
      </div>
    </div>
  );
}

export function SectionSlide({
  number,
  title,
  summary,
}: {
  number: number;
  title: ReactNode;
  summary?: ReactNode;
}) {
  return (
    <div className="flex h-full flex-col justify-center">
      <span className="font-mono text-[32px] text-teal">
        {String(number).padStart(2, "0")}
      </span>
      <h2 className="mt-[32px] max-w-[18ch] font-display text-[160px] leading-[0.95] tracking-[-0.03em] text-bone">
        {title}
      </h2>
      {summary ? (
        <p className="mt-[48px] max-w-[52ch] text-[36px] leading-snug text-muted">{summary}</p>
      ) : null}
    </div>
  );
}

export function ContentSlide({
  eyebrow,
  title,
  intro,
  children,
  align = "bottom",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  /**
   * Pin the body to the bottom of the slide, start it under the title for short
   * bodies, or centre it in the space left under the title.
   */
  align?: "bottom" | "top" | "center";
}) {
  return (
    <div className="flex h-full flex-col">
      {eyebrow ? <p className={clsx(EYEBROW, "mb-[24px] text-teal")}>{eyebrow}</p> : null}
      <h2 className="max-w-[24ch] font-display text-[96px] leading-[1] tracking-[-0.025em] text-bone">
        {title}
      </h2>
      {intro ? (
        <p className="mt-[32px] max-w-[60ch] text-[32px] leading-snug text-muted">{intro}</p>
      ) : null}
      {children ? (
        <div
          className={clsx(
            align === "bottom" && "mt-auto pt-[48px]",
            align === "top" && "pt-[64px]",
            align === "center" && "flex flex-1 flex-col justify-center pt-[48px]",
          )}
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}

export function StatementSlide({
  eyebrow,
  children,
  note,
}: {
  eyebrow?: string;
  children: ReactNode;
  note?: ReactNode;
}) {
  return (
    <div className="relative isolate flex h-full flex-col items-center justify-center text-center">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 h-[600px] w-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[rgba(154,244,123,0.1)] blur-[140px]"
      />
      {eyebrow ? <p className={clsx(EYEBROW, "mb-[40px] text-teal")}>{eyebrow}</p> : null}
      <div className="font-display text-[120px] leading-[1] tracking-[-0.03em] text-bone">
        {children}
      </div>
      {note ? <p className={clsx(EYEBROW, "mt-[48px] text-muted")}>{note}</p> : null}
    </div>
  );
}

export function CardGrid({
  items,
  columns = 3,
  numbered = true,
  compact = false,
}: {
  items: { kicker?: string; title: ReactNode; body?: ReactNode }[];
  columns?: 2 | 3 | 4 | 5;
  numbered?: boolean;
  /** Tighter cells and a smaller title, for two rows of cards under an intro. */
  compact?: boolean;
}) {
  return (
    <ol
      className="grid gap-px overflow-hidden rounded-sm border border-line bg-line"
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {items.map((item, i) => (
        <li
          key={i}
          className={clsx("flex flex-col bg-ink-raised", compact ? "p-[32px]" : "p-[40px]")}
        >
          <div className="flex items-center gap-[16px]">
            {numbered ? (
              <span className="font-mono text-[22px] text-teal">
                {String(i + 1).padStart(2, "0")}
              </span>
            ) : null}
            {item.kicker ? (
              <span className={clsx(EYEBROW, "text-brand")}>{item.kicker}</span>
            ) : null}
          </div>
          <h3
            className={clsx(
              "font-display leading-[1.05] text-bone",
              compact ? "mt-[16px] text-[38px]" : "mt-[24px] text-[48px]",
            )}
          >
            {item.title}
          </h3>
          {item.body ? (
            <p className="mt-[16px] text-[26px] leading-snug text-muted">{item.body}</p>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

export function Checklist({
  items,
  columns = 1,
  large = false,
}: {
  items: ReactNode[];
  columns?: 1 | 2;
  /** Bigger type and spacing, for a short list that has the slide to itself. */
  large?: boolean;
}) {
  return (
    <ul
      className={clsx("grid gap-x-[64px]", large ? "gap-y-[44px]" : "gap-y-[28px]")}
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {items.map((item, i) => (
        <li
          key={i}
          className={clsx(
            "flex gap-[24px] leading-snug text-bone",
            large ? "text-[38px]" : "text-[30px]",
          )}
        >
          <span aria-hidden="true" className="font-mono text-brand">
            ✓
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Timeline({
  items,
}: {
  items: { when: string; title: ReactNode; body?: ReactNode; highlight?: boolean }[];
}) {
  return (
    <ol className="border-l-2 border-line-bright pl-[56px]">
      {items.map((item, i) => (
        <li key={i} className="relative pb-[28px] last:pb-0">
          <span
            aria-hidden="true"
            className={clsx(
              "absolute left-[-67px] top-[10px] h-[20px] w-[20px] rounded-full border-2",
              item.highlight
                ? "border-brand bg-brand shadow-[0_0_24px_rgba(154,244,123,0.6)]"
                : "border-line-bright bg-ink",
            )}
          />
          <div className="grid grid-cols-[280px_minmax(0,1fr)] gap-[40px]">
            <span className="pt-[6px] font-mono text-[24px] text-bone">{item.when}</span>
            <div>
              <h3 className="font-display text-[44px] leading-[1.05] text-bone">{item.title}</h3>
              {item.body ? (
                <p className="mt-[8px] max-w-[60ch] text-[24px] leading-snug text-muted">
                  {item.body}
                </p>
              ) : null}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Inline code-ish emphasis for tool names, at slide size. */
export function Mono({ children }: { children: ReactNode }) {
  return <span className="font-mono text-[0.8em] text-bone">{children}</span>;
}
