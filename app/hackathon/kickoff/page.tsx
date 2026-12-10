import type { Metadata } from "next";
import Image from "next/image";
import clsx from "clsx";
import { Deck, type DeckSlide } from "@/components/slides/deck";
import {
  CardGrid,
  Checklist,
  ContentSlide,
  EYEBROW,
  Mono,
  SectionSlide,
  StatementSlide,
  Timeline,
  TitleSlide,
} from "@/components/slides/layouts";
import { DemeterLogo } from "@/components/demeter-logo";
import { EMAIL } from "@/components/site-header";
import {
  CRITERIA,
  DISCORD_URL,
  HACKATHON,
  JUDGES,
  PERKS,
  PHASES,
  PRIZES,
  SCHEDULE,
  TOOLKIT,
  formatUsd,
} from "@/lib/hackathon";
import { HACKATHON_TERMS, termsPath } from "@/lib/terms";
import { SITE_URL } from "@/lib/site";

/** The partners giving perks, in the order their perks are listed. */
const PERK_GIVERS = [...new Set(PERKS.map((perk) => perk.from))];

function PerkLogo({ from }: { from: (typeof PERKS)[number]["from"] }) {
  switch (from) {
    case "Demeter":
      return <DemeterLogo className="text-[44px]" />;
    case "Cardano Foundation":
      return (
        <Image
          src="/logos/cardano-foundation.svg"
          alt="Cardano Foundation"
          width={315}
          height={87}
          className="h-[60px] w-auto"
        />
      );
    case "alwaystrue":
      return (
        <Image
          src="/logo-solid-con-texto-verde.svg"
          alt="alwaystrue"
          width={168}
          height={36}
          className="h-[48px] w-auto"
        />
      );
  }
}

const DECK_TITLE = `${HACKATHON.name} ${HACKATHON.edition} · Kick-off`;
const PRIZE_POOL = formatUsd(HACKATHON.prizePool);
const SITE_HOST = new URL(SITE_URL).host;
const DISCORD_LINK = DISCORD_URL.replace(/^https:\/\//, "");

export const metadata: Metadata = {
  title: DECK_TITLE,
  description: `The kick-off presentation for the ${HACKATHON.name}, ${HACKATHON.span}.`,
  // Presented live and shared by link; the /hackathon page is the one to find.
  robots: { index: false, follow: false },
};

/**
 * Slide-length versions of the schedule summaries. The /hackathon page keeps
 * the full wording; times and names still come from SCHEDULE.
 */
const SCHEDULE_ON_SLIDE: Record<(typeof SCHEDULE)[number]["name"], string> = {
  "Hackathon opens":
    "Register individually. Create a public repo whose first commit is a cardano-init project.",
  "Kickoff form": "Until 23:59: team name, every member's name and email, the repo URL.",
  Build: "Validators on preprod, tests and a frontend. Code first, pitch later.",
  "Submission deadline":
    "Final form: repo URL, final commit SHA, optional hosted frontend. Stopping here? Put your pitch PDF in that commit.",
  "Pitch preparation":
    "Teams continuing prepare a pitch showing their project's possible profitability. Judges pick the shortlist.",
  "Shortlist presentations":
    "Shortlisted teams present on a recorded ~20 minute call. Everyone else has the pitch PDF in the repo by 18:00.",
  "Winners notified": "Winners verify and claim their prize by 12:00 on 28 December.",
};

/**
 * AlphaGrowth's Cardano DeFi Ecosystem Audit (Sept 2026), the Phase 1
 * deliverable of Cardano PRIME: 25 production categories scored out of 100
 * with the same framework applied to Ethereum and Sui. Only the low-scoring
 * categories that ContractsLibrary's contracts can serve are listed.
 */
const DEFI_AUDIT = {
  scores: { cardano: 51.3, ethereum: 96.3, sui: 72.3 },
  categories: {
    incentives: { name: "Incentives & points", score: 28.8 },
    rwa: { name: "RWA & tokenization", score: 42.5 },
    treasury: { name: "Multisig & treasury", score: 43.8 },
    wallets: { name: "Wallets", score: 50.0 },
  },
} as const;

/**
 * dApp directions for the gap slide: each sits in a weak audit category and is
 * built from contracts ContractsLibrary ships today (vesting, DAO, settings,
 * smart wallet, event-triggered assets).
 */
const DAPP_IDEAS: {
  category: keyof typeof DEFI_AUDIT.categories;
  title: string;
  contracts: string;
}[] = [
  {
    category: "incentives",
    title: "Vested reward campaigns",
    contracts: "Vesting · Event-triggered assets",
  },
  {
    category: "incentives",
    title: "On-chain loyalty points",
    contracts: "Event-triggered assets",
  },
  {
    category: "rwa",
    title: "Tokenised revenue shares",
    contracts: "Event-triggered assets · Vesting",
  },
  {
    category: "treasury",
    title: "Team treasury and payroll",
    contracts: "Smart wallet · Vesting",
  },
  {
    category: "treasury",
    title: "Community-run protocol",
    contracts: "DAO · Settings",
  },
  {
    category: "wallets",
    title: "Business smart accounts",
    contracts: "Smart wallet · Settings",
  },
];

const scheduleFor =(phase: "hacking" | "business" | null) =>
  SCHEDULE.filter((step) => step.phase === phase).map((step) => ({
    when: step.when,
    title: step.name,
    body: SCHEDULE_ON_SLIDE[step.name],
    highlight: step.tag !== null || step.name === "Submission deadline",
  }));

const SLIDES: DeckSlide[] = [
  {
    section: "Welcome",
    bare: true,
    content: (
      <TitleSlide
        eyebrow={`${HACKATHON.format} hackathon · Kick-off`}
        title="Build DeFi on Cardano."
        subtitle={
          <>
            {HACKATHON.name} {HACKATHON.edition}. Learn, scaffold with{" "}
            <Mono>cardano-init</Mono>, compose with <Mono>ContractsLibrary</Mono>.
          </>
        }
        meta={[
          `${PHASES.hacking.when} · Hack`,
          `${PHASES.business.when} · Pitch`,
          "Hosted on Discord",
          `${PRIZE_POOL} in prizes`,
        ]}
        footer={
          <Image
            src="/logo-solid-con-texto-verde.svg"
            alt="alwaystrue"
            width={168}
            height={36}
            className="h-[48px] w-auto"
          />
        }
      />
    ),
  },
  {
    section: "Who's behind it",
    content: (
      <ContentSlide eyebrow="Who's behind it" title="Thank you to the people making this happen.">
        <div className="grid grid-cols-3 gap-px overflow-hidden rounded-sm border border-line bg-line">
          <Partner label="Run by">
            <Image
              src="/logo-solid-con-texto-verde.svg"
              alt="alwaystrue"
              width={168}
              height={36}
              className="h-[64px] w-auto"
            />
          </Partner>
          <Partner label="Sponsored by">
            <Image
              src="/logos/iog.svg"
              alt="Input Output"
              width={140}
              height={23}
              className="h-[48px] w-auto"
            />
          </Partner>
          <Partner label="With support from">
            <div className="flex items-center gap-[48px]">
              <Image
                src="/logos/cardano-foundation.svg"
                alt="Cardano Foundation"
                width={315}
                height={87}
                className="h-[64px] w-auto"
              />
              <DemeterLogo className="text-[44px]" />
            </div>
          </Partner>
        </div>
      </ContentSlide>
    ),
  },

  { section: "The challenge", content: <SectionSlide number={1} title="The challenge" summary="What to build, and what to build it with." /> },
  {
    section: "The challenge",
    content: (
      <ContentSlide
        eyebrow="The brief"
        title="Build a business, not a demo."
        intro="We are looking for projects that can be profitable on mainnet. On Cardano today that most likely means DeFi, and in the Business Phase your pitch has to show where the money comes from."
      >
        <CardGrid
          items={[
            {
              kicker: "Who pays",
              title: "A real customer",
              body: "Name the users, and why they would choose you over what already exists.",
            },
            {
              kicker: "How it earns",
              title: "A revenue model",
              body: "Fees, spreads, subscriptions: show how the protocol makes money, and when it covers its costs.",
            },
            {
              kicker: "Why now",
              title: "A measured gap",
              body: "Build what the Cardano DeFi ecosystem is missing, not a copy of what it already has.",
            },
          ]}
        />
      </ContentSlide>
    ),
  },
  {
    section: "The challenge",
    content: (
      <ContentSlide
        eyebrow="dApps to build · AlphaGrowth DeFi audit"
        title="Build where Cardano DeFi is short."
        intro={`AlphaGrowth's DeFi audit scored Cardano ${DEFI_AUDIT.scores.cardano} / 100 (Ethereum ${DEFI_AUDIT.scores.ethereum}, Sui ${DEFI_AUDIT.scores.sui}). Each dApp below sits in one of its weakest categories, built from contracts ContractsLibrary already ships.`}
      >
        <CardGrid
          compact
          numbered={false}
          items={DAPP_IDEAS.map((idea) => {
            const category = DEFI_AUDIT.categories[idea.category];
            return {
              kicker: `${category.name} · ${category.score.toFixed(1)}`,
              title: idea.title,
              body: <span className="font-mono text-[20px] text-bone">{idea.contracts}</span>,
            };
          })}
        />
      </ContentSlide>
    ),
  },
  {
    section: "The challenge",
    content: (
      <ContentSlide eyebrow="The toolkit" title="Learn. Scaffold. Compose." align="center">
        <CardGrid
          items={TOOLKIT.map((tool) => ({
            kicker: tool.step,
            title: tool.name,
            body: (
              <>
                {tool.description}
                <span className="mt-[24px] block font-mono text-[20px] text-bone">
                  {tool.linkLabel}
                </span>
              </>
            ),
          }))}
        />
      </ContentSlide>
    ),
  },

  {
    section: "How it runs",
    content: (
      <SectionSlide
        number={2}
        title="Two phases: hack, then pitch."
        summary={`${PHASES.hacking.name}, ${PHASES.hacking.when}: build it. ${PHASES.business.name}, ${PHASES.business.when}: turn it into a business, or stop at the deadline with your pitch in the final commit.`}
      />
    ),
  },
  {
    section: "How it runs",
    content: (
      <ContentSlide
        eyebrow={`${PHASES.hacking.name} · ${PHASES.hacking.when} · All times UTC`}
        title={PHASES.hacking.summary}
      >
        <Timeline items={scheduleFor("hacking")} />
      </ContentSlide>
    ),
  },
  {
    section: "How it runs",
    content: (
      <ContentSlide
        eyebrow={`${PHASES.business.name} · ${PHASES.business.when} · All times UTC`}
        title="Show that it can be a business."
        intro="Optional: teams that stop at the deadline with their pitch in the final commit are still in the running to win."
      >
        <Timeline items={[...scheduleFor("business"), ...scheduleFor(null)]} />
      </ContentSlide>
    ),
  },
  {
    section: "How it runs",
    content: (
      <ContentSlide eyebrow="Your repository" title="What the judged commit must contain.">
        <Checklist
          columns={2}
          items={[
            <>
              A new project, public from the start, created after 12:00 on 10 Dec
            </>,
            <>
              First commit generated by <Mono>cardano-init</Mono>
            </>,
            <>
              <Mono>just build</Mono> and <Mono>just test</Mono> pass, devnet end-to-end tests
              included
            </>,
            <>Tests for your own validators</>,
            <>Validators on preprod; script addresses and policy IDs in the README</>,
            <>README lists the team and gives an overview of the project</>,
            <>
              Frontend runs against preprod with one documented command, e.g.{" "}
              <Mono>just frontend</Mono>
            </>,
            <>
              Ships a <Mono>.env.example</Mono> and takes a preprod provider key, e.g. from Demeter
            </>,
          ]}
        />
      </ContentSlide>
    ),
  },

  { section: "Winning", content: <SectionSlide number={3} title="Winning" summary="What's on the table, and how the judges decide." /> },
  {
    section: "Winning",
    content: (
      <StatementSlide
        eyebrow="Prize pool"
        note={
          <span className="inline-flex items-center gap-[20px]">
            {HACKATHON.currency}, funded by
            <Image
              src="/logos/iog.svg"
              alt={HACKATHON.sponsor}
              width={140}
              height={23}
              className="h-[32px] w-auto"
            />
          </span>
        }
      >
        <p className="text-[240px] leading-none tracking-[-0.04em] text-brand">{PRIZE_POOL}</p>
        <ul className="mt-[56px] flex justify-center gap-[96px]">
          {PRIZES.map((prize) => (
            <li key={prize.place} className="flex flex-col items-center gap-[12px]">
              <span className={clsx(EYEBROW, "text-muted")}>{prize.place} place</span>
              <span className="text-[72px]">{formatUsd(prize.amount)}</span>
            </li>
          ))}
        </ul>
      </StatementSlide>
    ),
  },
  {
    section: "Winning",
    content: (
      <ContentSlide
        eyebrow="Beyond the prize pool"
        title="Everyone who competes takes something home."
      >
        <div className="grid grid-cols-3 gap-px overflow-hidden rounded-sm border border-line bg-line">
          {PERK_GIVERS.map((from) => (
            <div key={from} className="flex flex-col bg-ink-raised">
              <div className="flex h-[120px] items-center justify-center border-b border-line bg-ink px-[32px]">
                <PerkLogo from={from} />
              </div>
              <ul className="flex flex-1 flex-col divide-y divide-line">
                {PERKS.filter((perk) => perk.from === from).map((perk) => (
                  <li key={perk.title} className="px-[32px] py-[24px]">
                    <h3 className="font-display text-[38px] leading-[1.05] text-bone">{perk.title}</h3>
                    <p className="mt-[8px] text-[26px] leading-snug text-muted">{perk.who}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </ContentSlide>
    ),
  },
  {
    section: "Winning",
    content: (
      <ContentSlide eyebrow="Judging" title="Meet the judges.">
        <ul className="grid grid-cols-3 gap-px overflow-hidden rounded-sm border border-line bg-line">
          {JUDGES.map((judge) => (
            <li key={judge.x} className="flex flex-col items-center bg-ink-raised px-[40px] py-[56px] text-center">
              <Image
                src={judge.photo}
                alt=""
                width={240}
                height={240}
                className="h-[240px] w-[240px] rounded-full border-2 border-line-bright object-cover"
              />
              <p className="mt-[40px] font-display text-[56px] leading-[1.05] text-bone">{judge.name}</p>
              <p className={clsx(EYEBROW, "mt-[20px] text-brand")}>{judge.org}</p>
              <p className="mt-[16px] font-mono text-[24px] text-muted">@{judge.x}</p>
            </li>
          ))}
        </ul>
      </ContentSlide>
    ),
  },
  {
    section: "Winning",
    content: (
      <ContentSlide
        eyebrow="Judging"
        title="What the judges look for."
        intro="Every eligible entry is scored on five criteria. Only new functionality built for the hackathon is judged."
      >
        <CardGrid
          columns={5}
          items={CRITERIA.map((c) => ({ title: c.name, body: c.description }))}
        />
      </ContentSlide>
    ),
  },
  {
    section: "Winning",
    content: (
      <ContentSlide eyebrow="Fair play" title="Rules worth repeating." align="top">
        <Checklist
          large
          items={[
            "Projects begun before the hackathon are not accepted, even in a fresh repository.",
            "Bring in other open-source work if you like, but identify it clearly.",
            "Write for people, not for tools: instructions aimed at automated reviewers disqualify the entry.",
            "One entry per individual or team. The team decides how to split a prize.",
            <>
              The official rules at{" "}
              <Mono>
                {SITE_HOST}
                {termsPath(HACKATHON_TERMS)}
              </Mono>{" "}
              take precedence over these slides.
            </>,
          ]}
        />
      </ContentSlide>
    ),
  },

  { section: "Getting started", content: <SectionSlide number={4} title="Your first hour" summary="Five things to do before anything else." /> },
  {
    section: "Getting started",
    content: (
      <ContentSlide eyebrow="Right now" title="Get set up today." align="center">
        <CardGrid
          columns={5}
          items={[
            {
              kicker: "Join",
              title: "Discord",
              body: (
                <>
                  The hackathon lives there: announcements, questions and help.
                  <span className="mt-[16px] block font-mono text-[18px] text-bone">
                    {DISCORD_LINK}
                  </span>
                </>
              ),
            },
            {
              kicker: "Register",
              title: "Every member",
              body: "Each team member registers individually.",
            },
            {
              kicker: "Scaffold",
              title: <Mono>cardano-init</Mono>,
              body: "Generate the project. That is your repository's first commit.",
            },
            {
              kicker: "Publish",
              title: "Public repo",
              body: "Push it to a public GitHub repository straight away.",
            },
            {
              kicker: "Submit",
              title: "Kickoff form",
              body: "By 23:59 today: team name, every member's name and email, the repo URL.",
            },
          ]}
        />
      </ContentSlide>
    ),
  },
  {
    section: "Questions",
    bare: true,
    content: (
      <div className="flex h-full flex-col justify-between bg-brand px-[120px] py-[96px] text-ink">
        <p className={clsx(EYEBROW, "text-[rgba(17,29,37,0.7)]")}>
          {HACKATHON.format} · {PRIZE_POOL} in prizes · {HACKATHON.span}
        </p>
        <h2 className="max-w-[16ch] font-display text-[176px] leading-[0.92] tracking-[-0.03em]">
          Questions? Then go build.
        </h2>
        <dl className="grid grid-cols-2 gap-x-[112px] gap-y-[40px]">
          <ClosingLink label="Hackathon hub · Discord" value={DISCORD_LINK} />
          <ClosingLink label="Everything on one page" value={`${SITE_HOST}/hackathon`} />
          <ClosingLink
            label="Official rules"
            value={`${SITE_HOST}${termsPath(HACKATHON_TERMS)}`}
          />
          <ClosingLink label="Anything else" value={EMAIL} />
        </dl>
      </div>
    ),
  },
];

export default function KickoffDeckPage() {
  return <Deck title={DECK_TITLE} slides={SLIDES} />;
}

function Partner({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex h-[360px] flex-col items-center justify-center gap-[40px] bg-ink-raised">
      <p className={clsx(EYEBROW, "text-muted")}>{label}</p>
      <div className="flex h-[80px] items-center">{children}</div>
    </div>
  );
}

function ClosingLink({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className={clsx(EYEBROW, "text-[rgba(17,29,37,0.7)]")}>{label}</dt>
      <dd className="mt-[12px] whitespace-nowrap font-mono text-[28px]">{value}</dd>
    </div>
  );
}
