import type { ReactNode } from "react";
import clsx from "clsx";
import {
  formatCount,
  formatNps,
  PEOPLE,
  type Quote,
  type Score,
  type Theme,
} from "@/lib/hackathon-report";

/**
 * The building blocks of a results report: sections, stat tiles, bar lists,
 * theme lists, score cards and quotes. They are server components; every bar
 * carries its exact figure in text, so nothing is read from colour or length
 * alone, and the hover title repeats it for pointer users.
 */

export function ReportSection({
  id,
  eyebrow,
  title,
  intro,
  raised = false,
  children,
}: {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  raised?: boolean;
  children?: ReactNode;
}) {
  return (
    <section
      id={id}
      className={clsx("rule scroll-mt-16", raised && "bg-ink-raised")}
    >
      <div className="mx-auto max-w-[1180px] px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <p className="label mb-6 !text-teal">{eyebrow}</p>
            <h2 className="max-w-[20ch] font-display text-display-sm text-bone md:text-display-md">
              {title}
            </h2>
          </div>
          {intro ? (
            <div className="max-w-measure space-y-4 text-lg leading-relaxed text-muted">
              {intro}
            </div>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}

export function SubHeading({
  children,
  note,
}: {
  children: ReactNode;
  note?: ReactNode;
}) {
  return (
    <div className="mb-6 mt-16 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
      <h3 className="font-display text-3xl leading-tight text-bone">{children}</h3>
      {note ? <p className="label">{note}</p> : null}
    </div>
  );
}

export function StatGrid({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <dl
      className={clsx(
        "grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-line bg-line min-[420px]:grid-cols-2 lg:grid-cols-4",
        className,
      )}
    >
      {children}
    </dl>
  );
}

export function StatTile({
  label,
  value,
  note,
  accent = false,
}: {
  label: string;
  value: string;
  note?: ReactNode;
  accent?: boolean;
}) {
  return (
    <div className="flex flex-col bg-[rgba(17,29,37,0.9)] p-5 lg:p-6">
      <dt className="label">{label}</dt>
      <dd
        className={clsx(
          "mt-2 font-display text-4xl leading-none lg:text-5xl",
          accent ? "text-brand" : "text-bone",
        )}
      >
        {value}
      </dd>
      {note ? (
        <dd className="mt-3 text-sm leading-snug text-muted">{note}</dd>
      ) : null}
    </div>
  );
}

type Tone = "brand" | "teal" | "amber" | "quiet";

const BAR_FILL: Record<Tone, string> = {
  brand: "bg-brand",
  teal: "bg-teal",
  amber: "bg-severity-minor",
  quiet: "bg-line-bright",
};

/** One horizontal bar: label, track, then the count and its share. */
function Bar({
  label,
  value,
  max,
  share,
  tone,
  detail,
  tag,
}: {
  label: ReactNode;
  value: number;
  max: number;
  share?: string;
  tone: Tone;
  detail?: string;
  tag?: string;
}) {
  const width = max > 0 ? Math.max((value / max) * 100, 0.8) : 0;
  return (
    <li className="py-4" title={share ? `${formatCount(value)} · ${share}` : formatCount(value)}>
      <div className="flex items-baseline justify-between gap-4">
        <p className="min-w-0 break-words text-base leading-snug text-bone">
          {label}
          {tag ? (
            <span className="label ml-3 whitespace-nowrap border border-line-bright px-1.5 py-0.5 align-middle !text-[0.625rem]">
              {tag}
            </span>
          ) : null}
        </p>
        <p className="shrink-0 font-mono text-sm tabular-nums text-bone">
          {formatCount(value)}
          {share ? <span className="ml-2 text-muted">{share}</span> : null}
        </p>
      </div>
      <div className="mt-2 h-2 w-full rounded-[4px] bg-[rgba(52,74,87,0.35)]">
        <div
          className={clsx("h-2 rounded-[4px]", BAR_FILL[tone])}
          style={{ width: `${width}%` }}
        />
      </div>
      {detail ? (
        <p className="mt-2 max-w-measure text-sm leading-relaxed text-muted">{detail}</p>
      ) : null}
    </li>
  );
}

export type BarRow = {
  label: ReactNode;
  value: number;
  detail?: string;
  tag?: string;
  key?: string;
};

/**
 * Horizontal bars sharing one scale. `total` turns each count into a share;
 * `max` fixes the scale so several lists can be compared side by side.
 */
export function BarList({
  rows,
  total,
  max,
  tone = "brand",
  className,
}: {
  rows: BarRow[];
  total?: number;
  max?: number;
  tone?: Tone;
  className?: string;
}) {
  const scale = max ?? Math.max(...rows.map((r) => r.value));
  return (
    <ul className={clsx("divide-y divide-line border-y border-line", className)}>
      {rows.map((row, i) => (
        <Bar
          key={row.key ?? (typeof row.label === "string" ? row.label : i)}
          label={row.label}
          value={row.value}
          max={scale}
          share={total ? `${Math.round((row.value / total) * 100)}%` : undefined}
          tone={tone}
          detail={row.detail}
          tag={row.tag}
        />
      ))}
    </ul>
  );
}

/**
 * Survey themes as bars, out of everyone who answered. The first `show` are
 * listed; the rest fold into a disclosure so the full table is still on the
 * page.
 */
export function ThemeList({
  themes,
  tone = "brand",
  show = 5,
  max,
  withTool = false,
}: {
  themes: Theme[];
  tone?: Tone;
  show?: number;
  max?: number;
  withTool?: boolean;
}) {
  const scale = max ?? Math.max(...themes.map((t) => t.people));
  const rows = (list: Theme[]): BarRow[] =>
    list.map((t) => ({
      key: t.id,
      label: t.label,
      value: t.people,
      detail: t.description,
      tag: withTool ? t.tool : undefined,
    }));
  const first = themes.slice(0, show);
  const rest = themes.slice(show);
  return (
    <div>
      <BarList rows={rows(first)} total={PEOPLE} max={scale} tone={tone} />
      {rest.length ? (
        <details className="group">
          <summary className="label flex cursor-pointer list-none items-center gap-2 py-4 !text-bone transition-colors hover:!text-brand [&::-webkit-details-marker]:hidden">
            <span
              aria-hidden="true"
              className="font-mono text-teal transition-transform group-open:rotate-45"
            >
              +
            </span>
            <span className="group-open:hidden">
              {rest.length} more {rest.length === 1 ? "theme" : "themes"}
            </span>
            <span className="hidden group-open:inline">Show fewer</span>
          </summary>
          <BarList
            rows={rows(rest)}
            total={PEOPLE}
            max={scale}
            tone={tone}
            className="!border-t-0"
          />
        </details>
      ) : null}
    </div>
  );
}

/**
 * One "would you recommend it?" question: the NPS with its number of answers,
 * and the 0–10 distribution as columns, shaded by band (brighter is higher).
 */
export function ScoreCard({ score }: { score: Score }) {
  const peak = Math.max(...score.dist);
  const band = (i: number) =>
    i >= 9 ? "bg-brand" : i >= 7 ? "bg-[rgba(154,244,123,0.45)]" : "bg-line-bright";
  return (
    <figure className="flex flex-col bg-ink-raised p-6 lg:p-8">
      <figcaption>
        <p className="label">{score.label}</p>
        <p className="mt-4 flex items-baseline gap-3">
          <span className="font-display text-6xl leading-none text-brand lg:text-7xl">
            {formatNps(score.nps)}
          </span>
          <span className="label">NPS</span>
        </p>
        {/* The NPS formula, spelled out: promoters minus detractors. */}
        <p className="mt-2 text-sm leading-snug text-bone">
          <span className="block">
            {Math.round((score.promoters / score.n) * 100)}% scored it 9–10
          </span>
          <span className="block">
            − {Math.round((score.detractors / score.n) * 100)}% scored it 0–6
          </span>
        </p>
        <p className="mt-5 flex items-baseline gap-3">
          <span className="font-display text-3xl leading-none text-bone">
            {score.mean.toFixed(1)}
            <span className="text-xl text-muted"> / 10</span>
          </span>
          <span className="label">Average score</span>
        </p>
        <p className="mt-3 text-sm text-muted">
          {formatCount(score.n)} answers · {formatNps(score.npsPerTeam)} with one
          vote per team
        </p>
      </figcaption>

      <div
        className="mt-8 flex h-28 items-end gap-[2px]"
        role="img"
        aria-label={`Scores from 0 to 10: ${score.dist.map((n, i) => `${i}: ${n}`).join(", ")}`}
      >
        {score.dist.map((count, i) => (
          <div
            key={i}
            title={`Score ${i}: ${count} ${count === 1 ? "person" : "people"}`}
            className="flex h-full flex-1 items-end"
          >
            <div
              className={clsx("w-full rounded-t-[4px]", band(i))}
              style={{ height: count ? `${Math.max((count / peak) * 100, 3)}%` : "0" }}
            />
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="mt-2 flex gap-[2px] border-t border-line pt-2">
        {score.dist.map((_, i) => (
          <span key={i} className="flex-1 text-center font-mono text-[0.625rem] text-muted">
            {i}
          </span>
        ))}
      </div>

      <dl className="mt-6 grid grid-cols-3 gap-3 text-sm">
        {(
          [
            ["9–10", score.promoters, "bg-brand"],
            ["7–8", score.passives, "bg-[rgba(154,244,123,0.45)]"],
            ["0–6", score.detractors, "bg-line-bright"],
          ] as const
        ).map(([range, n, swatch]) => (
          <div key={range}>
            <dt className="flex items-center gap-2 text-muted">
              <span aria-hidden="true" className={clsx("h-2.5 w-2.5 rounded-[2px]", swatch)} />
              {range}
            </dt>
            <dd className="mt-1 font-mono tabular-nums text-bone">{n}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

export type PieSlice = {
  label: string;
  value: number;
  /** Fill colour. Ordered answers use one ramp per side of a neutral middle. */
  color: string;
};

/** A point on the unit circle, starting at 12 o'clock and going clockwise. */
const pointAt = (turn: number) => {
  const a = turn * 2 * Math.PI - Math.PI / 2;
  return `${Math.cos(a).toFixed(5)} ${Math.sin(a).toFixed(5)}`;
};

/**
 * A pie for the answers to one single-choice question, with a legend that
 * carries every label, count and share, so the slices are never read from
 * colour alone. Slices keep the answer order given, clockwise from the top.
 */
export function PieChart({
  slices,
  total,
  label,
}: {
  slices: PieSlice[];
  total: number;
  /** What the chart shows, for screen readers. */
  label: string;
}) {
  const sum = slices.reduce((s, x) => s + x.value, 0);
  const share = (n: number) => `${Math.round((n / total) * 100)}%`;
  let start = 0;
  const arcs = slices.map((slice) => {
    const turn = slice.value / sum;
    const from = start;
    start += turn;
    const d =
      turn >= 1
        ? "M 0 -1 A 1 1 0 1 1 0 1 A 1 1 0 1 1 0 -1 Z"
        : `M 0 0 L ${pointAt(from)} A 1 1 0 ${turn > 0.5 ? 1 : 0} 1 ${pointAt(from + turn)} Z`;
    return { ...slice, d };
  });
  return (
    <figure className="flex flex-col items-center gap-8 sm:flex-row sm:items-center">
      <svg
        viewBox="-1.02 -1.02 2.04 2.04"
        role="img"
        aria-label={`${label}: ${slices.map((s) => `${s.label} ${s.value} (${share(s.value)})`).join(", ")}`}
        className="h-48 w-48 shrink-0 lg:h-56 lg:w-56"
      >
        {arcs.map((arc) => (
          <path
            key={arc.label}
            d={arc.d}
            fill={arc.color}
            // The 2px surface-coloured gap between slices.
            stroke="var(--ink-raised)"
            strokeWidth={2}
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            className="transition-opacity hover:opacity-80"
          >
            <title>{`${arc.label}: ${arc.value} people (${share(arc.value)})`}</title>
          </path>
        ))}
      </svg>
      <ul className="w-full divide-y divide-line border-y border-line">
        {slices.map((slice) => (
          <li key={slice.label} className="flex items-baseline gap-3 py-3">
            <span
              aria-hidden="true"
              className="h-3 w-3 shrink-0 translate-y-0.5 rounded-[3px]"
              style={{ backgroundColor: slice.color }}
            />
            <span className="min-w-0 flex-1 break-words text-base leading-snug text-bone">
              {slice.label}
            </span>
            <span className="shrink-0 font-mono text-sm tabular-nums text-bone">
              {formatCount(slice.value)}
              <span className="ml-2 inline-block w-9 text-right text-muted">
                {share(slice.value)}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export function PullQuote({ quote, note }: { quote: Quote; note?: string }) {
  return (
    <figure className="flex flex-col border-l-2 border-brand bg-ink p-6 lg:p-8">
      <blockquote
        lang={quote.language}
        className="font-display text-2xl leading-snug text-bone lg:text-[1.75rem]"
      >
        “{quote.text}”
      </blockquote>
      {quote.translation ? (
        <p className="mt-3 text-base italic text-muted">“{quote.translation}”</p>
      ) : null}
      <figcaption className="label mt-5">
        {note ?? "A participant"}
      </figcaption>
    </figure>
  );
}

export function QuoteGrid({ children }: { children: ReactNode }) {
  return (
    <div className="mt-10 grid gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-2">
      {children}
    </div>
  );
}

/** A short note on how to read the figures beside it. */
export function ReadingNote({ children }: { children: ReactNode }) {
  return (
    <aside className="mt-6 flex gap-4 border border-line-bright bg-ink p-5 text-sm leading-relaxed text-muted">
      <span aria-hidden="true" className="font-mono text-teal">
        i
      </span>
      <div>{children}</div>
    </aside>
  );
}
