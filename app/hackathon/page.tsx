import type { Metadata } from "next";
import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { CrtHero, GlitchText } from "@/components/crt-hero";
import { SiteHeader, EMAIL } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { DemeterLogo } from "@/components/demeter-logo";
import {
  CRITERIA,
  FAQ,
  HACKATHON,
  IDEAS,
  JUDGES,
  PRIZES,
  PERKS,
  PHASES,
  SCHEDULE,
  TOOLKIT,
  WINNERS,
  formatUsd,
} from "@/lib/hackathon";
import { X_HANDLE } from "@/lib/site";
import { formatCount, formatNps, PEOPLE, SCORES, stats } from "@/lib/hackathon-report";
import { HACKATHON_TERMS, termsPath } from "@/lib/terms";

const PRIZE_POOL = formatUsd(HACKATHON.prizePool);
const RULES_HREF = termsPath(HACKATHON_TERMS);
const INLINE_LINK =
  "border-b border-line-bright pb-px text-bone transition-colors hover:border-brand hover:text-brand";
const TITLE = `${HACKATHON.name} — Build DeFi on Cardano, ${PRIZE_POOL} in prizes`;
const DESCRIPTION = `An online hackathon, ${HACKATHON.span}, to build DeFi dApps and protocols on Cardano with cardano-init and ContractsLibrary. Run by alwaystrue, sponsored by ${HACKATHON.sponsor}. ${PRIZE_POOL} in prizes.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/hackathon" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/hackathon",
    siteName: "alwaystrue",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: X_HANDLE,
    creator: X_HANDLE,
    title: TITLE,
    description: DESCRIPTION,
  },
};

const TICKER = [
  `${PRIZE_POOL} in prizes`,
  "Build DeFi on Cardano",
  HACKATHON.span,
  HACKATHON.format,
  "Sponsored by IOG",
  "cardano-init",
  "ContractsLibrary",
  "Winners announced",
  "314 public entries",
  "Results report out",
];

const RESULTS_HREF = "/hackathon/results";

const CARDANO_INIT_HREF = TOOLKIT.find((t) => t.name === "cardano-init")!.href;

export default function HackathonPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-ink">
      <SiteHeader />

      <main>
        <Hero />
        <Ticker />
        <Winners />
        <Results />
        <PresentedBy />
        <Brief />
        <Toolkit />
        <Prizes />
        <Schedule />
        <Judging />
        <Faq />
        <Closing />
      </main>

      <SiteFooter />
    </div>
  );
}

function Hero() {
  return (
    <CrtHero>
      <div className="mx-auto max-w-[1180px] px-6 pb-16 pt-12 lg:px-10 lg:pb-24 lg:pt-20">
        <p className="label mb-8 flex flex-wrap items-center gap-x-3 gap-y-2 lg:mb-12">
          <span className="inline-flex items-center gap-2 border border-[rgba(154,244,123,0.4)] px-2.5 py-1 !text-brand">
            {HACKATHON.format} hackathon · Finished
          </span>
          <span>{HACKATHON.span}</span>
          <span aria-hidden="true" className="hidden sm:inline">·</span>
          <span className="hidden sm:inline">
            Hacking {PHASES.hacking.when} · Pitches {PHASES.business.when}
          </span>
        </p>

        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] lg:gap-16">
          <div>
            <GlitchText
              as="h1"
              className="font-display text-[3.25rem] leading-[0.95] tracking-[-0.03em] text-bone sm:text-display-md lg:text-display-lg"
            >
              Build DeFi on Cardano.
            </GlitchText>
            <p className="mt-8 max-w-[46ch] text-lg leading-relaxed text-muted">
              An online hackathon for DeFi dApps and protocols. Teams learned
              on the Developer Portal, scaffolded with{" "}
              <span className="font-mono text-base text-bone">cardano-init</span>,
              built on{" "}
              <span className="font-mono text-base text-bone">
                ContractsLibrary
              </span>
              , and competed for{" "}
              <span className="text-brand">{PRIZE_POOL} in prizes</span>.
            </p>
            <Actions className="mt-10" />
          </div>
          <Terminal />
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-line bg-line lg:mt-20 lg:grid-cols-4">
          <Stat label="Prize pool" value={PRIZE_POOL} accent />
          <Stat label="Ran" value={HACKATHON.shortSpan} />
          <Stat label="Format" value={HACKATHON.format} />
          <Stat label="Winners" value={String(WINNERS.length)} />
        </dl>
      </div>
    </CrtHero>
  );
}

function Stat({
  label,
  value,
  note,
  accent = false,
}: {
  label: string;
  value: string;
  note?: string;
  accent?: boolean;
}) {
  return (
    <div className="bg-[rgba(17,29,37,0.9)] p-5 lg:p-6">
      <dt className="label">{label}</dt>
      <dd
        className={`mt-2 flex items-baseline gap-2 font-display text-3xl lg:text-4xl ${accent ? "text-brand" : "text-bone"}`}
      >
        {value}
        {note ? (
          <span className="label !text-status-acknowledged">{note}</span>
        ) : null}
      </dd>
    </div>
  );
}

/** A stylised cardano-init session: the first ten minutes of the hackathon. */
function Terminal() {
  const choices = [
    ["On-chain", "Aiken"],
    ["Off-chain", "MeshJS"],
    ["Devnet", "Yaci DevKit"],
  ] as const;
  return (
    <figure
      aria-label="A cardano-init session scaffolding a DeFi project"
      className="overflow-hidden rounded-md border border-line-bright bg-[#0b141a] shadow-[0_0_80px_-20px_rgba(154,244,123,0.25)]"
    >
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-line-bright" />
        <span className="h-2.5 w-2.5 rounded-full bg-line-bright" />
        <span className="h-2.5 w-2.5 rounded-full bg-line-bright" />
        <span className="label ml-3 !tracking-[0.1em]">~/my-defi-protocol</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[0.8rem] leading-7 text-muted">
        <span className="text-teal">$</span>{" "}
        <span className="text-bone">cardano-init</span>
        {"\n"}
        {choices.map(([role, tool]) => (
          <span key={role}>
            <span className="text-teal">?</span> {role.padEnd(10)}
            <span className="text-bone">› {tool}</span>
            {"\n"}
          </span>
        ))}
        <span className="text-brand">✓</span> Project wired and tested
        {"\n\n"}
        <span className="text-teal">$</span>{" "}
        <span className="text-bone">just test</span>
        {"\n"}
        <span className="text-brand">✓</span> all tests passed
        {"\n\n"}
        <span className="text-teal">$</span>{" "}
        <span
          aria-hidden="true"
          className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-brand"
        />
      </pre>
    </figure>
  );
}

function Ticker() {
  // Two identical halves so the loop is seamless at -50%.
  const items = [...TICKER, ...TICKER];
  return (
    <div className="rule overflow-hidden border-b border-line bg-brand py-3">
      <ul
        aria-label="Hackathon highlights"
        className="flex w-max animate-marquee gap-10 whitespace-nowrap"
      >
        {items.map((item, i) => (
          <li
            key={i}
            aria-hidden={i >= TICKER.length || undefined}
            className="label flex items-center gap-10 !text-ink"
          >
            {item}
            <span aria-hidden="true">✦</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Winners() {
  return (
    <section id="winners" className="relative isolate scroll-mt-16 overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 -z-10 h-[28rem] w-[48rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[rgba(154,244,123,0.08)] blur-[120px]"
      />
      <div className="mx-auto max-w-[1180px] px-6 py-20 lg:px-10 lg:py-28">
        <p className="label mb-6 !text-teal">The winners</p>
        <h2 className="max-w-[22ch] font-display text-display-sm text-bone md:text-display-md">
          Three protocols built for Cardano.
        </h2>
        <ol className="mt-14 grid gap-px overflow-hidden rounded-sm border border-line bg-line lg:grid-cols-3">
          {WINNERS.map((winner, i) => (
            <li key={winner.name} className="flex flex-col bg-ink-raised p-6 lg:p-8">
              <div className="flex items-center justify-between gap-4">
                <p className={`label ${i === 0 ? "!text-brand" : ""}`}>
                  {PRIZES[i].place} place
                </p>
                <p className="font-mono text-sm text-bone">
                  {formatUsd(PRIZES[i].amount)}
                </p>
              </div>
              <h3
                className={`mt-8 font-display leading-none ${i === 0 ? "text-5xl text-brand lg:text-6xl" : "text-4xl text-bone lg:text-5xl"}`}
              >
                {winner.name}
              </h3>
              <p className="mt-4 text-lg leading-snug text-bone">{winner.tagline}</p>
              <p className="mt-4 flex-1 text-base leading-relaxed text-muted">{winner.note}</p>
              <p className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
                <a
                  href={winner.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label border-b border-line-bright pb-1 !text-bone transition-colors hover:border-brand hover:!text-brand"
                >
                  Code ↗
                </a>
                {winner.demo ? (
                  <a
                    href={winner.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="label border-b border-line-bright pb-1 !text-bone transition-colors hover:border-brand hover:!text-brand"
                  >
                    App ↗
                  </a>
                ) : null}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** A teaser for the results report: the headline numbers and a link to it. */
function Results() {
  const entries = stats.funnel.find((x) => x.stage.startsWith("Public entries"))!.count;
  const passed = stats.funnel.find((x) => x.stage.startsWith("Passed"))!.count;
  const init = SCORES.find((x) => x.key === "cardano-init")!;
  const keep = stats.survey.keep_building["Yes, this project"];
  return (
    <section className="rule">
      <div className="mx-auto max-w-[1180px] px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <p className="label mb-6 !text-teal">The results</p>
            <h2 className="max-w-[20ch] font-display text-display-sm text-bone md:text-display-md">
              {formatCount(entries)} projects, and what {PEOPLE} builders told us.
            </h2>
          </div>
          <p className="max-w-measure text-lg leading-relaxed text-muted">
            What teams built in 78 hours, how they scored the tools, and where
            building on Cardano still gets in the way. The full report, with
            every number and its caveats.
          </p>
        </div>
        <dl className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-line bg-line min-[420px]:grid-cols-2 lg:grid-cols-4">
          <Stat label="Public entries" value={formatCount(entries)} />
          <Stat label="Passed build and tests" value={formatCount(passed)} accent />
          <Stat label="Tests in repos" value={formatCount(stats.projects.tests_in_repositories.total)} />
          <Stat label="Will keep building" value={`${Math.round((keep / PEOPLE) * 100)}%`} />
        </dl>
        <p className="mt-4 text-sm text-muted">
          cardano-init NPS {formatNps(init.nps)} from {init.n} answers, in a
          survey that was part of the submission and was not anonymous.
        </p>
        <Link
          href={RESULTS_HREF}
          className="label mt-10 inline-block border border-brand bg-brand px-6 py-4 !text-ink transition-opacity hover:opacity-85"
        >
          Read the results report →
        </Link>
      </div>
    </section>
  );
}

function PresentedBy() {
  return (
    <section className="border-b border-line bg-ink-raised">
      <div className="mx-auto flex max-w-[1180px] flex-col items-center justify-center gap-8 px-6 py-8 text-center md:flex-row md:gap-12 lg:px-10">
        <div className="flex flex-col items-center gap-3">
          <p className="label">Run by</p>
          <Image
            src="/logo-solid-con-texto-verde.svg"
            alt="alwaystrue"
            width={168}
            height={36}
            className="h-7 w-auto sm:h-9"
          />
        </div>
        <span aria-hidden="true" className="hidden h-14 w-px bg-line-bright md:block" />
        <div className="flex flex-col items-center gap-3">
          <p className="label">Sponsored by</p>
          <div className="flex h-9 items-center">
            <Image
              src="/logos/iog.svg"
              alt="Input Output"
              width={140}
              height={23}
              className="h-5 w-auto sm:h-6"
            />
          </div>
        </div>
        <span aria-hidden="true" className="hidden h-14 w-px bg-line-bright md:block" />
        <div className="flex flex-col items-center gap-3">
          <p className="label">With support from</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:gap-x-10">
            <li>
              <Image
                src="/logos/cardano-foundation.svg"
                alt="Cardano Foundation"
                width={315}
                height={87}
                className="h-8 w-auto sm:h-9"
              />
            </li>
            <li>
              <DemeterLogo className="text-xl sm:text-2xl" />
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Brief() {
  return (
    <section className="relative isolate">
      <div className="mx-auto max-w-[1180px] px-6 py-20 lg:px-10 lg:py-28">
        <p className="label mb-6 !text-teal">The brief</p>
        <h2 className="max-w-[22ch] font-display text-display-sm text-bone md:text-display-md">
          Ship a DeFi dApp or protocol that holds up on mainnet.
        </h2>
        <p className="mt-8 max-w-measure text-lg leading-relaxed text-muted">
          Any DeFi idea qualifies. These are places to start, not a list to
          choose from.
        </p>
        <ul className="mt-10 flex flex-wrap gap-3">
          {IDEAS.map((idea) => (
            <li
              key={idea}
              className="rounded-full border border-line-bright px-4 py-2 text-sm text-bone transition-colors hover:border-brand hover:text-brand"
            >
              {idea}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Toolkit() {
  return (
    <section className="rule bg-ink-raised">
      <div className="mx-auto max-w-[1180px] px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <p className="label mb-6 !text-teal">The toolkit</p>
            <h2 className="font-display text-display-sm text-bone md:text-display-md">
              Learn. Scaffold. Compose.
            </h2>
          </div>
          <p className="max-w-measure text-lg leading-relaxed text-muted">
            The hackathon is built on alwaystrue&apos;s work for the ecosystem:
            the Cardano onboarding, created with the Cardano Foundation, and
            open-source tooling developed with Input Output. You learn the
            foundations, generate a working project in minutes, and spend the
            rest of the time on your idea.
          </p>
        </div>

        <ol className="relative mt-14 grid gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-3">
          {TOOLKIT.map((tool, i) => (
            <li key={tool.name} className="group relative flex flex-col bg-ink p-6 lg:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-brand font-mono text-xs text-brand">
                  {i + 1}
                </span>
                <span className="label !text-brand">{tool.step}</span>
                {i < TOOLKIT.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="ml-auto hidden font-mono text-muted md:block"
                  >
                    →
                  </span>
                ) : null}
              </div>
              <h3 className="mt-8 font-display text-3xl text-bone">{tool.name}</h3>
              <p className="mt-4 flex-1 text-base leading-relaxed text-muted">
                {tool.description}
              </p>
              <a
                href={tool.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 self-start break-all border-b border-line-bright pb-1 font-mono text-xs text-bone transition-colors hover:border-brand hover:text-brand"
              >
                {tool.linkLabel} ↗
              </a>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-muted">
          Read how we built them:{" "}
          <Link
            href="/case-studies/cardano-init"
            className="border-b border-line-bright text-bone transition-colors hover:border-brand hover:text-brand"
          >
            cardano-init
          </Link>{" "}
          and{" "}
          <Link
            href="/case-studies/contracts-library"
            className="border-b border-line-bright text-bone transition-colors hover:border-brand hover:text-brand"
          >
            ContractsLibrary
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

function Prizes() {
  return (
    <section id="prizes" className="rule relative isolate scroll-mt-16 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/3 -z-10 h-[32rem] w-[52rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[rgba(154,244,123,0.1)] blur-[120px]"
      />
      <div className="mx-auto max-w-[1180px] px-6 py-20 text-center lg:px-10 lg:py-28">
        <p className="label mb-6 !text-teal">Prize pool</p>
        <p className="font-display text-[5.5rem] leading-none tracking-[-0.04em] text-brand sm:text-[9rem] lg:text-[12rem]">
          {PRIZE_POOL}
        </p>
        <p className="label mt-6">
          {HACKATHON.currency}, funded by {HACKATHON.sponsor}
        </p>
        <ul className="mx-auto mt-14 grid max-w-3xl items-end gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-3">
          {PRIZES.map((prize, i) => (
            <li
              key={prize.place}
              className={`bg-ink-raised p-6 lg:p-8 ${i === 0 ? "sm:order-2 sm:pb-12 sm:pt-10" : i === 1 ? "sm:order-1" : "sm:order-3"}`}
            >
              <p className={`label ${i === 0 ? "!text-brand" : ""}`}>
                {prize.place} place
              </p>
              <p
                className={`mt-3 font-display ${i === 0 ? "text-5xl text-bone lg:text-6xl" : "text-4xl text-bone"}`}
              >
                {formatUsd(prize.amount)}
              </p>
            </li>
          ))}
        </ul>

        <p className="label mt-20 !text-teal">Beyond the prize pool</p>
        <ul className="mx-auto mt-8 grid max-w-3xl gap-px overflow-hidden rounded-sm border border-line bg-line text-left sm:grid-cols-2">
          {PERKS.map((perk) => (
            <li
              key={perk.title}
              className="bg-ink-raised p-6 last:sm:col-span-2 lg:p-8"
            >
              <p className="label !text-brand">{perk.from}</p>
              <p className="mt-3 font-display text-3xl text-bone">{perk.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{perk.who}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Schedule() {
  return (
    <section className="rule">
      <div className="mx-auto max-w-[1180px] px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <p className="label mb-6 !text-teal">How it runs</p>
            <h2 className="font-display text-display-sm text-bone md:text-display-md">
              Two phases: hack, then pitch.
            </h2>
          </div>
          <p className="max-w-measure text-lg leading-relaxed text-muted">
            The Hacking Phase ran from 12:00 on 10 December to 18:00 on 13 December, the
            submission deadline, and was for building. In the Business Phase, on 14 and 15
            December, teams prepared a pitch. The shortlisted teams presented it on a recorded call
            of about 20 minutes; the rest uploaded it to their repository as a PDF. Teams that
            stopped at the deadline could put their pitch in the final commit and stay in the
            running. All times are UTC.
          </p>
        </div>

        <ol className="relative mt-14 grid gap-0 border-l border-line-bright pl-8 md:ml-4">
          {SCHEDULE.map((step, i) => (
            <Fragment key={step.name}>
              {step.phase && step.phase !== SCHEDULE[i - 1]?.phase ? (
                <li className="relative pb-10">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.6rem] top-1 h-4 w-4 rotate-45 border-2 border-teal bg-ink"
                  />
                  <p className="label !text-teal">{PHASES[step.phase].when}</p>
                  <h3 className="mt-2 font-display text-3xl leading-tight text-bone md:text-4xl">
                    {PHASES[step.phase].name}
                  </h3>
                  <p className="mt-3 max-w-measure text-base leading-relaxed text-muted">
                    {PHASES[step.phase].summary}
                  </p>
                </li>
              ) : null}
              <li className="relative pb-10 last:pb-0">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[2.35rem] top-1.5 h-3 w-3 rounded-full border-2 ${step.tag ? "border-brand bg-brand shadow-[0_0_16px_rgba(154,244,123,0.6)]" : "border-line-bright bg-ink"}`}
                />
                <div className="grid gap-2 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-8">
                  <span className="font-mono text-sm text-bone">{step.when}</span>
                  <div>
                    <h3 className="flex flex-wrap items-center gap-3 font-display text-2xl leading-tight text-bone">
                      {step.name}
                      {step.tag ? (
                        <span className="label border border-[rgba(154,244,123,0.5)] px-2 py-0.5 !text-brand">
                          {step.tag}
                        </span>
                      ) : null}
                    </h3>
                    <p className="mt-3 max-w-measure text-base leading-relaxed text-muted">
                      {step.summary}
                    </p>
                    {step.form ? (
                      step.form.href ? (
                        <a
                          href={step.form.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="label mt-4 inline-block border-b border-line-bright pb-1 !text-bone transition-colors hover:border-brand hover:!text-brand"
                        >
                          {step.form.label} →
                        </a>
                      ) : (
                        <p className="label mt-4 !text-muted">
                          {step.form.label}: link posted here when it opens
                        </p>
                      )
                    ) : null}
                  </div>
                </div>
              </li>
            </Fragment>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Judging() {
  return (
    <section className="rule bg-ink-raised">
      <div className="mx-auto max-w-[1180px] px-6 py-20 lg:px-10 lg:py-28">
        <p className="label mb-6 !text-teal">Judging</p>
        <h2 className="max-w-[22ch] font-display text-display-sm text-bone md:text-display-md">
          What the judges look for.
        </h2>
        <p className="mt-8 max-w-measure text-lg leading-relaxed text-muted">
          A panel of three judges selected by AlwaysTrue
          evaluates every eligible entry against five criteria. Only new
          functionality built for the hackathon is judged.
        </p>
        <ul className="mt-14 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-3">
          {JUDGES.map((judge) => (
            <li key={judge.x} className="flex items-center gap-5 bg-ink p-6">
              <Image
                src={judge.photo}
                alt=""
                width={64}
                height={64}
                className="h-16 w-16 shrink-0 rounded-full border border-line-bright object-cover"
              />
              <div className="min-w-0">
                <p className="font-display text-2xl text-bone">{judge.name}</p>
                <p className="mt-1 text-sm text-muted">{judge.org}</p>
                <a
                  href={`https://x.com/${judge.x}`}
                  className="mt-1 inline-block font-mono text-sm text-bone underline decoration-line-bright underline-offset-4 transition-colors hover:text-brand"
                >
                  @{judge.x}
                </a>
              </div>
            </li>
          ))}
        </ul>
        <dl className="mt-6 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {CRITERIA.map((c, i) => (
            <div
              key={c.name}
              className="bg-ink p-6 last:sm:col-span-2 last:lg:col-span-1"
            >
              <span className="font-mono text-sm text-teal">
                {String(i + 1).padStart(2, "0")}
              </span>
              <dt className="mt-4 font-display text-2xl text-bone">{c.name}</dt>
              <dd className="mt-3 text-sm leading-relaxed text-muted">
                {c.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="rule">
      <div className="mx-auto max-w-[1180px] px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="label mb-6 !text-teal">FAQ</p>
            <h2 className="font-display text-display-sm text-bone">Questions</h2>
            <p className="mt-6 text-base text-muted">
              Something else?{" "}
              <a
                href={`mailto:${EMAIL}`}
                className="border-b border-line-bright pb-px text-bone transition-colors hover:border-brand hover:text-brand"
              >
                {EMAIL}
              </a>
            </p>
            <p className="mt-4 text-base text-muted">
              The{" "}
              <Link href={RULES_HREF} className={INLINE_LINK}>
                official rules
              </Link>{" "}
              govern the hackathon and take precedence over this page.
            </p>
          </div>
          <ul className="border-b border-line">
            {FAQ.map((item) => (
              <li key={item.q} className="rule">
                <details className="group py-6">
                  <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 font-display text-2xl leading-tight text-bone transition-colors hover:text-brand [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span
                      aria-hidden="true"
                      className="font-mono text-base text-teal transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-4 max-w-measure text-base leading-relaxed text-muted">
                    {item.a}
                  </p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="relative isolate overflow-hidden bg-brand">
      <div className="mx-auto max-w-[1180px] px-6 py-24 lg:px-10 lg:py-32">
        <p className="label mb-6 !text-[rgba(17,29,37,0.7)]">
          {HACKATHON.format} · {PRIZE_POOL} in prizes · Winners announced
        </p>
        <h2 className="max-w-[18ch] font-display text-display-sm text-ink md:text-display-md lg:text-display-lg">
          Your DeFi protocol starts with one command.
        </h2>
        <Actions className="mt-12" inverted />
      </div>
    </section>
  );
}

/**
 * The page's calls to action now that the hackathon is over: the hero points
 * to the winners, the closing band to cardano-init.
 */
function Actions({
  className = "",
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  const primary = inverted
    ? "border-ink bg-ink !text-brand"
    : "border-brand bg-brand !text-ink";
  const rules = inverted
    ? "border-[rgba(17,29,37,0.4)] !text-[rgba(17,29,37,0.7)] hover:border-ink hover:!text-ink"
    : "border-line hover:border-line-bright hover:text-bone";
  return (
    <div className={`flex flex-wrap items-center gap-x-6 gap-y-4 ${className}`}>
      {inverted ? (
        <a
          href={CARDANO_INIT_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className={`label inline-block border px-6 py-4 transition-opacity hover:opacity-85 ${primary}`}
        >
          Try cardano-init ↗
        </a>
      ) : (
        <a
          href="#winners"
          className={`label inline-block border px-6 py-4 transition-opacity hover:opacity-85 ${primary}`}
        >
          See the winners ↓
        </a>
      )}
      <Link
        href={RESULTS_HREF}
        className={`label border-b pb-1 transition-colors ${rules}`}
      >
        Results report →
      </Link>
      <Link
        href={RULES_HREF}
        className={`label border-b pb-1 transition-colors ${rules}`}
      >
        Official rules
      </Link>
    </div>
  );
}
