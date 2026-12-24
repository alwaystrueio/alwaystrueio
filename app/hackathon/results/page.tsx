import type { Metadata } from "next";
import Link from "next/link";
import { CrtHero, GlitchText } from "@/components/crt-hero";
import { SiteHeader, EMAIL } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import {
  BarList,
  PieChart,
  PullQuote,
  QuoteGrid,
  ReadingNote,
  ReportSection,
  ScoreCard,
  StatGrid,
  StatTile,
  SubHeading,
  ThemeList,
} from "@/components/report";
import {
  HACKATHON,
  JUDGES,
  PRIZES,
  SUBMISSIONS_INDEX_URL,
  TOOLKIT,
  WINNERS,
  formatUsd,
} from "@/lib/hackathon";
import {
  PEOPLE,
  PUSHES_BY_HOUR,
  REGISTRANTS,
  SCORES,
  formatCount,
  formatNps,
  percentOfPeople,
  quote,
  stats,
  themesOf,
  type Theme,
} from "@/lib/hackathon-report";
import { X_HANDLE } from "@/lib/site";

const P = stats.projects;
const S = stats.survey;
const stage = (name: string) => stats.funnel.find((s) => s.stage.startsWith(name))!.count;

const REGISTRATIONS = stage("Luma");
const KICKOFF_FORMS = stage("Kickoff");
const SIGN_UPS = REGISTRANTS.sign_ups;
const REPOS = stage("Team repositories");
const ENTRIES = stage("Public entries");
const PASSED = stage("Passed");
const SHORTLISTED = stage("Shortlisted");
/** Entries that got the fuller technical check: categories, stack, preprod. */
const CHECKED = 239;
const HACKING_HOURS = PUSHES_BY_HOUR.length;

const INIT = SCORES.find((s) => s.key === "cardano-init")!;
const KEEP_THIS = S.keep_building["Yes, this project"];
const KEEP_OTHER = S.keep_building["Yes, a different project"];
const FIT_4_5 = S.scaffold_fit_1_to_5["4"] + S.scaffold_fit_1_to_5["5"];
const DOCTOR_RIGHT = S.dependency_doctor["Yes, it flagged the problem and suggested the right fix"];
const R = REGISTRANTS;
const pctOf = (n: number, total: number) => Math.round((n / total) * 100);
const CHAINS = R.chains_built_on;
const NEVER_CARDANO = pctOf(CHAINS.n - CHAINS.answers.Cardano, CHAINS.n);
const NEW_TO_CHAINS = pctOf(CHAINS.answers["None (new to blockchain)"], CHAINS.n);
const MATCHED = R.submitters_matched;
const YEARS = R.years_experience;
const OVER_5_YEARS = pctOf(
  YEARS.buckets["6–10"] + YEARS.buckets["11–20"] + YEARS.buckets["Over 20"],
  YEARS.n,
);
const LANGS = R.languages;
const DOCTOR_FLAGGED = DOCTOR_RIGHT + S.dependency_doctor["It flagged the problem but the fix didn't help"];

const agentTheme = (id: string) => themesOf("coding_agents").find((t) => t.id === id)!;
const eventTheme = (id: string) => themesOf("onboarding_and_event").find((t) => t.id === id)!;
const USED_AGENT = agentTheme("used-agent").people;
const AGENT_WENT_WELL = agentTheme("went-well").people;
const THANKS = eventTheme("thanks-organisers");
const bocTheme = (id: string) => themesOf("building_on_cardano").find((t) => t.id === id)!;
const TOOLS_SPED_UP = eventTheme("tools-accelerated");
const AGENTS_MD = agentTheme("agents-md-helped");
const BUILD_TEST_LOOP = agentTheme("build-test-loop");
const INTERFACE_CONTRACT = agentTheme("interface-contract");

/**
 * Pie colours for ordered answers: greens for the positive side, a neutral
 * grey middle, oranges for the negative side, and a separate blue for "don't
 * know". Checked for colour-blind separation against --ink-raised.
 */
const PIE = {
  best: "#9af47b",
  good: "#4e8f47",
  neutral: "#a3abaf",
  bad: "#c97f35",
  worst: "#f6c177",
  unknown: "#6f8fc4",
} as const;

const CL_MODULES = Object.entries(P.contracts_library.modules_on_chain).map(([name, n]) => ({
  label: <span className="font-mono text-sm">{name}</span>,
  key: name,
  value: n,
}));

const INLINE_LINK =
  "border-b border-line-bright pb-px text-bone transition-colors hover:border-brand hover:text-brand";

const TITLE = `${HACKATHON.name} ${HACKATHON.edition}: results and developer feedback`;
const DESCRIPTION = `${formatCount(ENTRIES)} DeFi projects with public code in ${HACKING_HOURS} hours, ${formatCount(PASSED)} passing their build and tests, and what ${PEOPLE} participants said about building on Cardano. Run by AlwaysTrue, sponsored by ${HACKATHON.sponsor}.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/hackathon/results" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/hackathon/results",
    siteName: "alwaystrue",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    site: X_HANDLE,
    creator: X_HANDLE,
    title: TITLE,
    description: DESCRIPTION,
  },
};

const CONTENTS = [
  ["glance", "At a glance"],
  ["scores", "Scores"],
  ["cardano-init", "cardano-init"],
  ["contracts-library", "ContractsLibrary"],
  ["onboarding", "Onboarding"],
  ["coding-agents", "Coding agents"],
  ["what-teams-built", "What teams built"],
  ["winners", "Winners"],
  ["how-we-ran-it", "How we ran it"],
  ["participation", "Participation"],
  ["who-signed-up", "Who signed up"],
  ["building-on-cardano", "Building on Cardano"],
  ["what-builders-need", "What builders need next"],
  ["reading-the-numbers", "Reading the numbers"],
] as const;

export default function HackathonResultsPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-ink">
      <SiteHeader />
      <main>
        <Hero />
        <Glance />
        <Scores />
        <CardanoInit />
        <ContractsLibrary />
        <Onboarding />
        <CodingAgents />
        <WhatTeamsBuilt />
        <Winners />
        <HowWeRanIt />
        <Participation />
        <WhoSignedUp />
        <BuildingOnCardano />
        <WhatBuildersNeed />
        <ReadingTheNumbers />
        <CheckTheWork />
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
            Results report
          </span>
          <Link href="/hackathon" className="transition-colors hover:text-bone">
            {HACKATHON.name} {HACKATHON.edition}
          </Link>
          <span aria-hidden="true">·</span>
          <span>{HACKATHON.span}</span>
        </p>

        <GlitchText
          as="h1"
          className="max-w-[16ch] font-display text-[3.25rem] leading-[0.95] tracking-[-0.03em] text-bone sm:text-display-md lg:text-display-lg"
        >
          {`${formatCount(ENTRIES)} DeFi projects in ${HACKING_HOURS} hours.`}
        </GlitchText>
        <p className="mt-8 max-w-[58ch] text-lg leading-relaxed text-muted">
          Every entry started from cardano-init, the scaffold AlwaysTrue built
          with Input Output, and {P.contracts_library.percent}% built on
          ContractsLibrary, our contract library. Then {PEOPLE} participants
          rated the tools and told us exactly what worked and what got in the
          way. AlwaysTrue ran the event for {HACKATHON.sponsor}; registration
          drew {formatCount(SIGN_UPS)} sign-ups for{" "}
          {formatCount(REGISTRATIONS)} places. This is the full report.
        </p>

        <StatGrid className="mt-14 lg:mt-20">
          <StatTile
            label="Public entries"
            value={formatCount(ENTRIES)}
            note={`With code at the deadline, of ${REPOS} registered repositories`}
          />
          <StatTile
            label="Passed every check"
            value={formatCount(PASSED)}
            note="Build, tests and new work beyond the starter"
            accent
          />
          <StatTile
            label="cardano-init NPS"
            value={formatNps(INIT.nps)}
            note={`${INIT.n} answers, part of a non-anonymous submission form`}
          />
          <StatTile
            label="Built on ContractsLibrary"
            value={`${P.contracts_library.percent}%`}
            note={`${P.contracts_library.imported_in_team_code} of ${ENTRIES} entries import it in their own code`}
          />
        </StatGrid>

        <nav aria-label="Report contents" className="mt-12">
          <p className="label mb-4">In this report</p>
          <ol className="flex flex-wrap gap-2">
            {CONTENTS.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="inline-block rounded-full border border-line-bright px-3.5 py-1.5 text-sm text-bone transition-colors hover:border-brand hover:text-brand"
                >
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </CrtHero>
  );
}

function Glance() {
  const points = [
    {
      title: "Demand exceeded the plan.",
      body: `${formatCount(SIGN_UPS)} people signed up for ${formatCount(REGISTRATIONS)} places, and ${NEVER_CARDANO}% of those approved had never built on Cardano. Once registration closed, teams joined by sending the kickoff form directly. ${REPOS} team repositories were registered and ${ENTRIES} had public code at the deadline.`,
    },
    {
      title: "Teams shipped working software.",
      body: `${PASSED} of ${ENTRIES} entries passed the build, test and new-work checks. The median entry had ${P.commits_after_scaffold.median_per_entry} commits after the scaffold and ${P.tests_in_repositories.median} tests in its repository.`,
    },
    {
      title: "Developers would recommend the tools.",
      body: `cardano-init scored an NPS of ${formatNps(INIT.nps)}, the onboarding ${formatNps(SCORES[1].nps)}, building on Cardano ${formatNps(SCORES[2].nps)} and ContractsLibrary ${formatNps(SCORES[3].nps)}. Very few people gave any of them a low score.`,
    },
    {
      title: "Most plan to continue.",
      body: `${KEEP_THIS} of ${PEOPLE} (${percentOfPeople(KEEP_THIS)}%) will keep building the same project, and ${KEEP_OTHER} more will build a different one on Cardano. Two said no.`,
    },
    {
      title: "Cardano is not yet seen as easier.",
      body: "92 people find it harder than other ecosystems, 77 find it easier and 108 about the same. We report that as plainly as the praise.",
    },
    {
      title: "The hard part starts after the scaffold.",
      body: "People got a tested local project quickly. Time went on worked examples, local devnet setup (especially on Windows), wallets and frontends, moving to preprod, and chain data providers.",
    },
    {
      title: "Almost everyone built with a coding agent.",
      body: `${USED_AGENT} of ${PEOPLE} did, and ${AGENT_WENT_WELL} said it went well. Many credit the generated AGENTS.md and the single build-and-test command.`,
    },
  ];
  return (
    <ReportSection
      id="glance"
      eyebrow="At a glance"
      title="Seven things we learned."
      intro={
        <p>
          The event, the entries and a {PEOPLE}-person survey, in short. Every
          figure below is explained further down, with its caveats.
        </p>
      }
    >
      <ol className="mt-14 grid gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-2">
        {points.map((point, i) => (
          <li
            key={point.title}
            className="flex gap-5 bg-ink p-6 last:md:col-span-2 lg:p-8"
          >
            <span className="font-mono text-sm text-teal">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="font-display text-2xl leading-tight text-bone">
                {point.title}
              </h3>
              <p className="mt-3 max-w-measure text-base leading-relaxed text-muted">
                {point.body}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </ReportSection>
  );
}

function HowWeRanIt() {
  const work = [
    {
      step: "Tools",
      title: "We built what they built on.",
      body: `The hands-on onboarding on the Cardano Developer Portal, made with the Cardano Foundation, and cardano-init and ContractsLibrary, developed with Input Output. Every entry started from a cardano-init project.`,
      href: "/case-studies/cardano-init",
      link: "How we built cardano-init",
    },
    {
      step: "Format",
      title: "We designed the event to produce products.",
      body: `A brief, official rules and a two-phase format: ${HACKING_HOURS} hours of building with a scaffold as the first commit, devnet tests and a preprod deployment, then two days for pitches and recorded calls with the shortlist.`,
      href: "/hackathon",
      link: "The event page",
    },
    {
      step: "Support",
      title: "We were on Discord the whole time.",
      body: "The event ran on our Discord server. Organisers and mentors answered questions about the tools, the rules and Cardano itself as they came in, and participants named the speed of that support unprompted.",
      href: null,
      link: null,
    },
    {
      step: "Judging",
      title: "We checked every entry, then judged the best.",
      body: `All ${ENTRIES} public entries were checked for a passing build, passing tests and new work, ${CHECKED} got a fuller technical review, and a panel of ${JUDGES.length} judges from ${JUDGES.map((j) => j.org).join(", ")} chose ${WINNERS.length} winners from a shortlist of ${SHORTLISTED}.`,
      href: null,
      link: null,
    },
  ];
  return (
    <ReportSection
      id="how-we-ran-it"
      eyebrow="Run by AlwaysTrue"
      title="One team, end to end."
      raised
      intro={
        <>
          <p>
            AlwaysTrue designed the hackathon, built the tools it ran on,
            supported teams through it, reviewed the entries and wrote this
            report. Sponsored by {HACKATHON.sponsor}, with support from the
            Cardano Foundation and Demeter.
          </p>
          <p>
            Asked if there was anything else to say, {THANKS.people} people (
            {THANKS.percent}%) used the space to thank the organisers, without
            being asked.
          </p>
        </>
      }
    >
      <ol className="mt-14 grid gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
        {work.map((item, i) => (
          <li key={item.step} className="flex flex-col bg-ink p-6 lg:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-brand font-mono text-xs text-brand">
                {i + 1}
              </span>
              <span className="label !text-brand">{item.step}</span>
            </div>
            <h3 className="mt-8 font-display text-2xl leading-tight text-bone">
              {item.title}
            </h3>
            <p className="mt-4 flex-1 text-base leading-relaxed text-muted">{item.body}</p>
            {item.href ? (
              <Link
                href={item.href}
                className="label mt-6 self-start border-b border-line-bright pb-1 !text-bone transition-colors hover:border-brand hover:!text-brand"
              >
                {item.link} →
              </Link>
            ) : null}
          </li>
        ))}
      </ol>

      <SubHeading note={`Open question · ${PEOPLE} people`}>
        What people said about the event
      </SubHeading>
      <ThemeList
        themes={themesOf("onboarding_and_event", (t) => t.group === "hackathon")}
        show={4}
      />
      <QuoteGrid>
        <PullQuote quote={quote("pushed me to build a working protocol")} />
        <PullQuote quote={quote("the organizers were very active on Discord")} />
        <PullQuote quote={quote("allowed me, as a solo participant")} />
        <PullQuote quote={quote("The hackathon itself, run in this innovative")} />
      </QuoteGrid>
    </ReportSection>
  );
}

function Participation() {
  const entries = [
    { label: "Registered repositories", value: REPOS, note: "14 had no entry and 6 were not public." },
    { label: "Public with code", value: ENTRIES, note: "At the deadline. The “330+ projects” in the winners post counts registered repositories." },
    { label: "Passed every check", value: PASSED, note: `Build, tests and new work. Of the ${ENTRIES - PASSED} that did not, 54 failed to build or pass their tests and 22 had almost no new code.` },
    { label: "Shortlisted", value: SHORTLISTED, note: "Presented on a recorded call in the Business Phase." },
    { label: "Winners", value: WINNERS.length, note: `Sharing ${formatUsd(HACKATHON.prizePool)}.` },
  ];
  return (
    <ReportSection
      id="participation"
      eyebrow="Participation"
      title="More teams than we planned for."
      intro={
        <p>
          The figures count different things. Luma counts people: everyone
          signed up individually, team members included. The kickoff form was
          sent once per team. Entries are team repositories, and only those
          figures are subsets of one another.
        </p>
      }
    >
      <SubHeading note="Luma per person · kickoff per team">Interest</SubHeading>
      <StatGrid className="lg:!grid-cols-3">
        <StatTile
          label="Luma sign-ups"
          value={formatCount(SIGN_UPS)}
          note="One per person, team members included, between 18 November and 12 December."
        />
        <StatTile
          label="Approved people"
          value={formatCount(REGISTRATIONS)}
          note="Every place was taken; later teams joined through the kickoff form."
          accent
        />
        <StatTile
          label="Kickoff form responses"
          value={formatCount(KICKOFF_FORMS)}
          note="One per team, sent by a team contact. From 348 distinct emails, including resubmissions and invalid links."
        />
      </StatGrid>

      <SubHeading note="Team repositories · each a subset of the one before">
        Entries
      </SubHeading>
      <ol className="grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
        {entries.map((e, i) => (
          <li key={e.label} className="flex flex-col bg-ink p-5 lg:p-6">
            <p className="label">{e.label}</p>
            <p
              className={`mt-3 font-display text-4xl leading-none lg:text-5xl ${i === 2 ? "text-brand" : "text-bone"}`}
            >
              {formatCount(e.value)}
            </p>
            <p className="mt-3 text-sm leading-snug text-muted">{e.note}</p>
          </li>
        ))}
      </ol>
    </ReportSection>
  );
}

function WhoSignedUp() {
  const chains = Object.entries(CHAINS.answers).map(([label, value]) => ({ label, value }));
  const years = Object.entries(YEARS.buckets).map(([label, value]) => ({
    label: label === "Under 1" ? "Under 1 year" : `${label} years`,
    value,
  }));
  const languages = Object.entries(LANGS.answers).map(([label, value]) => ({ label, value }));
  const compare = [
    ["Never built on Cardano", MATCHED.percent.never_built_on_cardano],
    ["New to blockchain", MATCHED.percent.new_to_blockchain],
    ["Built on Ethereum or EVM chains", MATCHED.percent.ethereum_evm],
    ["Built on Solana", MATCHED.percent.solana],
  ] as const;
  return (
    <ReportSection
      id="who-signed-up"
      eyebrow="Who signed up"
      title="Most had never built on Cardano."
      intro={
        <p>
          From the Luma registration form, answered by the{" "}
          {formatCount(CHAINS.n)} approved people before the event started.
          The answers are self-reported and partly free text, so read them as
          a rough profile of the field, not as precise figures. They describe
          everyone who got a place, not only the {PEOPLE} who answered the
          survey.
        </p>
      }
    >
      <StatGrid className="mt-14">
        <StatTile
          label="Never built on Cardano"
          value={`${NEVER_CARDANO}%`}
          note={`${Math.round(MATCHED.percent.never_built_on_cardano.submitted)}% of those who went on to submit.`}
          accent
        />
        <StatTile
          label="New to blockchain"
          value={`${NEW_TO_CHAINS}%`}
          note={`Had never built on any chain. ${Math.round(MATCHED.percent.new_to_blockchain.submitted)}% of those who submitted.`}
        />
        <StatTile
          label="Median experience"
          value={`${YEARS.median} yrs`}
          note={`Professional, of ${YEARS.n} usable answers. ${OVER_5_YEARS}% had more than 5 years.`}
        />
        <StatTile
          label="Named Aiken"
          value={`${pctOf(LANGS.answers.Aiken, LANGS.n)}%`}
          note={`${LANGS.answers.Aiken} of ${LANGS.n} who listed languages. All ${CHECKED} checked entries have Aiken contracts.`}
        />
      </StatGrid>

      <div className="grid gap-x-12 lg:grid-cols-2">
        <div>
          <SubHeading note={`${formatCount(CHAINS.n)} people · several allowed`}>
            Chains they had built on
          </SubHeading>
          <BarList rows={chains} total={CHAINS.n} />
        </div>
        <div>
          <SubHeading note={`${YEARS.n} answers`}>Professional experience</SubHeading>
          <BarList tone="teal" rows={years} total={YEARS.n} />
          <p className="mt-4 text-sm text-muted">
            Answers given in months count as under a year.
          </p>
        </div>
      </div>

      <SubHeading note={`${MATCHED.n} matched to a submission`}>
        Those who went on to submit
      </SubHeading>
      <div className="grid gap-x-12 gap-y-6 lg:grid-cols-2 lg:items-start">
        <table className="w-full border-y border-line text-left text-sm">
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="py-3 pr-4 font-normal">
                <span className="sr-only">Background</span>
              </th>
              <th scope="col" className="label py-3 pr-4 text-right font-normal">
                All approved
              </th>
              <th scope="col" className="label py-3 text-right font-normal">
                Submitted
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {compare.map(([label, p]) => (
              <tr key={label}>
                <th scope="row" className="py-3 pr-4 font-normal text-bone">
                  {label}
                </th>
                <td className="py-3 pr-4 text-right font-mono text-muted">
                  {Math.round(p.all)}%
                </td>
                <td className="py-3 text-right font-mono text-bone">
                  {Math.round(p.submitted)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="max-w-measure space-y-4 text-base leading-relaxed text-muted">
          <p>
            People who went on to submit had more blockchain experience than
            the field as a whole. Most of them still had never built on
            Cardano, and one in four had never built on any chain.
          </p>
          <p className="text-sm">
            We matched {MATCHED.n} registrants to the submission form by email
            or GitHub handle, so this is a minimum: anyone who used different
            details in each form is missed.
          </p>
        </div>
      </div>

      <SubHeading note={`${LANGS.n} answers · several allowed`}>Main languages</SubHeading>
      <div className="grid gap-x-12 lg:grid-cols-2">
        <BarList tone="quiet" rows={languages.slice(0, 7)} total={LANGS.n} max={languages[0].value} />
        <BarList
          tone="quiet"
          rows={languages.slice(7)}
          total={LANGS.n}
          max={languages[0].value}
          className="max-lg:border-t-0"
        />
      </div>
      <p className="mt-4 max-w-measure text-sm leading-relaxed text-muted">
        Few came in knowing Cardano&apos;s contract languages: {LANGS.answers.Aiken}{" "}
        named Aiken and {LANGS.answers.Haskell} Haskell. cardano-init set every
        project up with Aiken, and all {CHECKED} entries we checked kept it.
      </p>
    </ReportSection>
  );
}

function Winners() {
  return (
    <ReportSection
      id="winners"
      eyebrow="The winners"
      title="Three protocols built for Cardano."
      raised
      intro={
        <p>
          Chosen by {JUDGES.map((j) => j.name).join(", ")} on technical
          execution, innovation, completion, security and use of the tools.
          Prizes depend on {HACKATHON.sponsor}&apos;s terms and identity checks;
          if a team does not qualify, its prize goes to the next team on the
          list.
        </p>
      }
    >
      <ol className="mt-14 grid gap-px overflow-hidden rounded-sm border border-line bg-line lg:grid-cols-3">
        {WINNERS.map((winner, i) => (
          <li key={winner.name} className="flex flex-col bg-ink p-6 lg:p-8">
            <div className="flex items-center justify-between gap-4">
              <p className={`label ${i === 0 ? "!text-brand" : ""}`}>
                {PRIZES[i].place} place
              </p>
              <p className="font-mono text-sm text-bone">{formatUsd(PRIZES[i].amount)}</p>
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
    </ReportSection>
  );
}

function PushesChart() {
  const peak = PUSHES_BY_HOUR.reduce((a, b) => (b.pushes > a.pushes ? b : a));
  const peakIndex = PUSHES_BY_HOUR.indexOf(peak);
  const max = peak.pushes;
  const hourLabel = (iso: string) => {
    const d = new Date(iso);
    const day = d.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
    const h = String(d.getUTCHours()).padStart(2, "0");
    return `${day} ${h}:00`;
  };
  const ticks = PUSHES_BY_HOUR.flatMap((p, i) =>
    p.hour.endsWith("T00:00Z") ? [{ i, label: hourLabel(p.hour).replace(" 00:00", "") }] : [],
  );
  return (
    <figure className="mt-6 rounded-sm border border-line bg-ink p-5 lg:p-8">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <p className="font-display text-2xl text-bone">Pushes per hour, UTC</p>
        <p className="label">
          {formatCount(P.pushes_during_event)} pushes over {HACKING_HOURS} hours
        </p>
      </figcaption>
      <div className="relative mt-10">
        <p
          className="label absolute -top-7 whitespace-nowrap !text-bone"
          style={{
            left: `${(peakIndex / PUSHES_BY_HOUR.length) * 100}%`,
            transform: "translateX(-50%)",
          }}
        >
          Peak · {peak.pushes}
        </p>
        <div
          role="img"
          aria-label={`Pushes per hour from 12:00 UTC on 10 December to 18:00 UTC on 13 December. The busiest hour was 19:00 to 20:00 UTC on 12 December, with ${peak.pushes} pushes.`}
          className="flex h-44 items-end gap-px"
        >
          {PUSHES_BY_HOUR.map((p, i) => (
            <div
              key={p.hour}
              title={`${hourLabel(p.hour)} UTC · ${p.pushes} pushes`}
              className="group flex h-full flex-1 items-end"
            >
              <div
                className={`w-full rounded-t-[2px] transition-colors group-hover:bg-bone ${i === peakIndex ? "bg-brand" : "bg-[rgba(154,244,123,0.45)]"}`}
                style={{ height: `${(p.pushes / max) * 100}%` }}
              />
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="relative mt-2 h-5 border-t border-line">
          <span className="label absolute left-0 top-2 !text-[0.625rem]">10 Dec 12:00</span>
          {ticks.map((t) => (
            <span
              key={t.i}
              className="label absolute top-2 hidden -translate-x-1/2 !text-[0.625rem] sm:block"
              style={{ left: `${(t.i / PUSHES_BY_HOUR.length) * 100}%` }}
            >
              {t.label}
            </span>
          ))}
          <span className="label absolute right-0 top-2 !text-[0.625rem]">Deadline 18:00</span>
        </div>
      </div>
    </figure>
  );
}

function WhatTeamsBuilt() {
  const tags = [
    ["AI agents", stats.project_tags["ai-agents"]],
    ["DAO or team treasuries", stats.project_tags["dao-treasury"]],
    ["Stablecoins", stats.project_tags.stablecoins],
    ["Real-world assets", stats.project_tags.rwa],
    ["Staking rewards", stats.project_tags["staking-rewards"]],
  ] as const;
  return (
    <ReportSection
      id="what-teams-built"
      eyebrow="What teams built"
      title="Real code, with real tests."
      intro={
        <p>
          Measured across the {ENTRIES} public entries. Every repository
          started from a cardano-init project, so the figures count what teams
          added after that first commit.
        </p>
      }
    >
      <StatGrid className="mt-14">
        <StatTile
          label="Commits after the scaffold"
          value={formatCount(P.commits_after_scaffold.total)}
          note={`Median ${P.commits_after_scaffold.median_per_entry} per entry`}
        />
        <StatTile
          label="Pushes in the Hacking Phase"
          value={formatCount(P.pushes_during_event)}
          note={`Over ${HACKING_HOURS} hours`}
        />
        <StatTile
          label="Tests in the repositories"
          value={formatCount(P.tests_in_repositories.total)}
          note={`Median ${P.tests_in_repositories.median} per entry, starter tests included. ${P.entries_with_zero_tests} entries had none.`}
          accent
        />
        <StatTile
          label="New lines per entry"
          value={formatCount(P.new_lines.median)}
          note="Median, excluding generated files, lockfiles and library copies"
        />
      </StatGrid>

      <PushesChart />

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div>
          <SubHeading note={`${CHECKED} entries · one main category each`}>
            Project categories
          </SubHeading>
          <BarList
            tone="teal"
            total={CHECKED}
            rows={stats.project_categories.map((c) => ({
              label: c.label,
              value: c.projects,
              detail: c.description,
            }))}
          />
        </div>
        <div>
          <SubHeading note="Across categories">Recurring themes</SubHeading>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-line bg-line">
            {tags.map(([label, n]) => (
              <li key={label} className="bg-ink-raised p-5 last:col-span-2">
                <p className="font-display text-4xl leading-none text-bone">{n}</p>
                <p className="mt-2 text-sm text-muted">{label}</p>
              </li>
            ))}
          </ul>

          <SubHeading>Patterns worth noting</SubHeading>
          <ul className="space-y-4 text-base leading-relaxed text-muted">
            <li>
              <span className="text-bone">Spending limits for AI agents</span>{" "}
              were built independently many times, with similar caps,
              allow-lists and kill switches.
            </li>
            <li>
              <span className="text-bone">Linear vesting</span> from
              ContractsLibrary was one of the most common starting points, for
              payroll, grants, token launches and reward campaigns.
            </li>
            <li>
              <span className="text-bone">Tradable vesting positions</span>{" "}
              appeared in several teams&apos; work: selling a future payout
              before it unlocks.
            </li>
            <li>
              <span className="text-bone">Rotating savings circles</span> came
              from several regions, under local names such as tanda, arisan,
              stokvel and kixikila.
            </li>
            <li>
              <span className="text-bone">Unusual ideas</span> included crop
              cover, a stablecoin depeg guard, a shared keeper network, proof of
              funds for visas, a post-quantum treasury and an inheritance vault
              designed for screen readers.
            </li>
          </ul>
        </div>
      </div>

      <SubHeading note="Of the entries checked">Tools and deployment</SubHeading>
      <StatGrid>
        <StatTile
          label="Use ContractsLibrary"
          value={`${P.contracts_library.percent}%`}
          note={`${P.contracts_library.imported_in_team_code} of ${ENTRIES} import it in code the team wrote or changed: ${P.contracts_library.on_chain} on-chain, ${P.contracts_library.off_chain} off-chain.`}
          accent
        />
        <StatTile
          label="Found on preprod"
          value={String(P.preprod_of_239.all_listed_ids_found)}
          note={`Of ${CHECKED}, every listed address and policy ID was on preprod. For ${P.preprod_of_239.some_found} more, some were.`}
        />
        <StatTile
          label="Hosted site loaded"
          value={String(P.hosted_site_loaded_of_239)}
          note={`Of ${CHECKED}, checked after the deadline.`}
        />
        <StatTile
          label="Aiken contracts"
          value={String(P.stack_of_239.on_chain.Aiken)}
          note={`Of ${CHECKED}. ${P.stack_of_239.off_chain.MeshJS} used MeshJS and ${P.stack_of_239.devnet["Yaci DevKit"]} Yaci DevKit: the starter's defaults, kept.`}
        />
      </StatGrid>
      <p className="mt-6 text-sm text-muted">
        Frontends: {P.stack_of_239.frontend.React} used React,{" "}
        {P.stack_of_239.frontend.Vite} Vite and {P.stack_of_239.frontend["Next.js"]}{" "}
        Next.js, out of {CHECKED}; a project can use more than one.
      </p>
    </ReportSection>
  );
}

function Scores() {
  const compare = [
    ["Much easier", S.compared_with_other_ecosystems["Much easier"], PIE.best],
    ["Easier", S.compared_with_other_ecosystems.Easier, PIE.good],
    ["About the same", S.compared_with_other_ecosystems["About the same"], PIE.neutral],
    ["Harder", S.compared_with_other_ecosystems.Harder, PIE.bad],
    ["Much harder", S.compared_with_other_ecosystems["Much harder"], PIE.worst],
    ["Nothing to compare with, or don't know", S.compared_with_other_ecosystems["I have nothing to compare it with / I don't know"], PIE.unknown],
  ] as const;
  const keep = [
    ["Yes, this project", S.keep_building["Yes, this project"], PIE.best],
    ["Yes, a different project", S.keep_building["Yes, a different project"], PIE.good],
    ["Maybe", S.keep_building.Maybe, PIE.neutral],
    ["No", S.keep_building["No (please say why in the next question)"], PIE.bad],
  ] as const;
  const byCompare = S.score_breakdowns["cardano score by vs_other"];
  return (
    <ReportSection
      id="scores"
      eyebrow="The survey"
      title="Would you recommend it?"
      raised
      intro={
        <p>
          The feedback questions were part of the final submission form. We
          received {S.responses} responses from {PEOPLE} people across roughly{" "}
          {S.team_names_approx} teams, and count each person&apos;s latest
          answer. Scores run from 0 to 10; NPS is the share scoring 9 or 10
          minus the share scoring 0 to 6.
        </p>
      }
    >
      <ReadingNote>
        <strong className="font-medium text-bone">
          The survey was part of the submission and was not anonymous.
        </strong>{" "}
        People rated the organisers&apos; tools while competing for a prize, so
        scores probably lean positive, and people who dropped out are mostly
        missing. The written criticism further down is more informative than
        the averages. The onboarding question was only for people who used it.
      </ReadingNote>
      <div className="mt-6 grid gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-2 xl:grid-cols-4">
        {SCORES.map((score) => (
          <ScoreCard key={score.key} score={score} />
        ))}
      </div>
      <p className="mt-4 text-sm text-muted">
        “One vote per team” averages each team into a single vote, to show that
        large teams did not skew the result.
      </p>

      <div className="grid gap-x-12 lg:grid-cols-2">
        <div>
          <SubHeading note={`${PEOPLE} people`}>
            Compared with other ecosystems, Cardano is…
          </SubHeading>
          <PieChart
            label="Compared with other ecosystems, developing on Cardano is"
            total={PEOPLE}
            slices={compare.map(([label, value, color]) => ({ label, value, color }))}
          />
          <p className="mt-4 text-sm leading-relaxed text-muted">
            People who find Cardano easier give it an NPS of{" "}
            {formatNps(byCompare.Easier.nps)} ({byCompare.Easier.n} answers).
            Those who find it harder still give it {formatNps(byCompare.Harder.nps)}{" "}
            ({byCompare.Harder.n} answers).
          </p>
        </div>
        <div>
          <SubHeading note={`${PEOPLE} people`}>
            Will you keep building on Cardano?
          </SubHeading>
          <PieChart
            label="Will you keep building on Cardano after the hackathon"
            total={PEOPLE}
            slices={keep.map(([label, value, color]) => ({ label, value, color }))}
          />
        </div>
      </div>
    </ReportSection>
  );
}

function CardanoInit() {
  const byDoctor = S.score_breakdowns["init score by doctor"];
  const doctorRight = byDoctor["Yes, it flagged the problem and suggested the right fix"];
  return (
    <ReportSection
      id="cardano-init"
      eyebrow="Tool feedback · Scaffold"
      title="cardano-init"
      intro={
        <p>
          <span className="text-bone">One command to a tested project.</span>{" "}
          cardano-init generates contracts, off-chain code and a local devnet,
          already connected and passing their tests. It scored the highest of
          the four: an NPS of {formatNps(INIT.nps)} from {INIT.n} answers.
        </p>
      }
    >
      <StatGrid className="mt-14">
        <StatTile
          label="NPS"
          value={formatNps(INIT.nps)}
          note={`Highest of the four. ${INIT.n} answers; only ${INIT.detractors} people (${Math.round((INIT.detractors / INIT.n) * 100)}%) scored it 6 or lower.`}
          accent
        />
        <StatTile
          label="Fit what they built"
          value={`${Math.round((FIT_4_5 / PEOPLE) * 100)}%`}
          note={`${FIT_4_5} of ${PEOPLE} rated the generated project 4 or 5 out of 5.`}
        />
        <StatTile
          label="Doctor: right fix"
          value={`${Math.round((DOCTOR_RIGHT / DOCTOR_FLAGGED) * 100)}%`}
          note={`${DOCTOR_RIGHT} of the ${DOCTOR_FLAGGED} people it flagged a problem for. They rate cardano-init ${formatNps(doctorRight.nps)} (${doctorRight.n} answers).`}
        />
        <StatTile
          label="Passed every check"
          value={formatCount(PASSED)}
          note={`Entries whose build and tests passed, all started from cardano-init. Used one-shot by ${S.cardano_init_mode["One-shot"]}, guided by ${S.cardano_init_mode.Guided}, both by ${S.cardano_init_mode.Both}.`}
        />
      </StatGrid>

      <Evidence
        title="cardano-init came up in other answers too"
        items={[
          [bocTheme("cardano-init-fast-start"), "named the working, tested project it generates when asked what they like about building on Cardano in general."],
          [AGENTS_MD, "said the AGENTS.md that cardano-init generates got their coding agent productive from the first prompt."],
          [BUILD_TEST_LOOP, "said its one-command build and tests gave their agent a feedback loop to check its own changes."],
          [INTERFACE_CONTRACT, "said the blueprint and .env contract kept components separate, even with several agents working at once."],
        ]}
      />

      <div className="grid gap-x-12 lg:grid-cols-2">
        <div>
          <SubHeading note={`${PEOPLE} people`}>What people like about cardano-init</SubHeading>
          <ThemeList themes={themesOf("cardano_init", (t) => t.polarity === "praise")} show={4} />
        </div>
        <div>
          <SubHeading note={`${PEOPLE} people`}>What to improve in cardano-init</SubHeading>
          <ThemeList
            tone="amber"
            themes={themesOf("cardano_init", (t) => t.polarity !== "praise")}
            show={5}
          />
        </div>
      </div>

      <QuoteGrid>
        <PullQuote quote={quote("One command gave me on-chain")} />
        <PullQuote quote={quote("My first own validator with tests")} />
        <PullQuote quote={quote("The generated project stops at the off-chain code")} />
        <PullQuote
          quote={quote("It's a five-minute fix")}
          note="On the first devnet download timing out"
        />
      </QuoteGrid>
    </ReportSection>
  );
}

/**
 * Where a tool came up in answers to other questions, which were not about
 * it: the strongest sign that it mattered to people.
 */
function Evidence({
  title,
  items,
}: {
  title: string;
  items: [Theme, string][];
}) {
  return (
    <div className="mt-6 rounded-sm border border-line bg-ink p-6 lg:p-8">
      <p className="label !text-teal">{title}</p>
      <ul className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-2">
        {items.map(([theme, text]) => (
          <li key={theme.id} className="flex gap-5">
            <span className="w-16 shrink-0 font-display text-4xl leading-none text-brand">
              {theme.people}
            </span>
            <p className="text-base leading-relaxed text-muted">
              <span className="text-bone">
                people ({theme.percent}%)
              </span>{" "}
              {text}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ContractsLibrary() {
  const cl = SCORES.find((s) => s.key === "ContractsLibrary")!;
  const clTheme = (id: string) => themesOf("contracts_library").find((t) => t.id === id)!;
  const CL_SAVES_TIME = clTheme("saves-time");
  const CL_COMPOSES = clTheme("composes-cleanly");
  return (
    <ReportSection
      id="contracts-library"
      eyebrow="Tool feedback · Compose"
      title="ContractsLibrary"
      raised
      intro={
        <>
          <p>
            <span className="text-bone">Days of validator work, saved.</span>{" "}
            Reusable contracts with matching off-chain builders. {P.contracts_library.percent}%
            of entries used it in their own code, and it scored an NPS of{" "}
            {formatNps(cl.nps)} from {cl.n} answers.
          </p>
          <p>
            It is pre-release and has not been audited. That was the most
            common reason people gave for a lower score.
          </p>
        </>
      }
    >
      <StatGrid className="mt-14">
        <StatTile
          label="Entries built on it"
          value={`${P.contracts_library.percent}%`}
          note={`${P.contracts_library.imported_in_team_code} of ${ENTRIES} import it in code the team wrote or changed: ${P.contracts_library.on_chain} on-chain, ${P.contracts_library.off_chain} off-chain.`}
          accent
        />
        <StatTile
          label="NPS"
          value={formatNps(cl.nps)}
          note={`${cl.n} answers; only ${cl.detractors} people (${Math.round((cl.detractors / cl.n) * 100)}%) scored it 6 or lower.`}
        />
        <StatTile
          label="Say it saved time"
          value={`${CL_SAVES_TIME.percent}%`}
          note={`${CL_SAVES_TIME.people} of ${PEOPLE}: reused code they did not have to write and test from scratch.`}
        />
        <StatTile
          label="Used it unmodified"
          value={`${CL_COMPOSES.percent}%`}
          note={`${CL_COMPOSES.people} of ${PEOPLE} said its pieces plugged into their own validators without forking.`}
        />
      </StatGrid>

      <Evidence
        title="ContractsLibrary came up in other answers too"
        items={[
          [bocTheme("contracts-library-reuse"), "named its building blocks, for saving days of validator work, when asked what they like about building on Cardano in general."],
          [TOOLS_SPED_UP, "used the open “anything else?” question to say cardano-init and ContractsLibrary sped up their build."],
        ]}
      />

      <SubHeading note={`Of ${ENTRIES} entries · an entry can use several`}>
        Modules teams used on-chain
      </SubHeading>
      <BarList rows={CL_MODULES} total={ENTRIES} />

      <div className="grid gap-x-12 lg:grid-cols-2">
        <div>
          <SubHeading note={`${PEOPLE} people`}>What people like about ContractsLibrary</SubHeading>
          <ThemeList
            themes={themesOf(
              "contracts_library",
              (t) => t.group === "opinion" && t.polarity === "praise",
            )}
            show={4}
          />
        </div>
        <div>
          <SubHeading note={`${PEOPLE} people`}>What held ContractsLibrary back</SubHeading>
          <ThemeList
            tone="amber"
            themes={themesOf(
              "contracts_library",
              (t) => t.group === "opinion" && t.polarity !== "praise",
            )}
            show={5}
          />
        </div>
      </div>

      <SubHeading note={`${PEOPLE} people`}>
        Contracts people needed that were not in the library
      </SubHeading>
      <p className="-mt-2 mb-6 max-w-measure text-base leading-relaxed text-muted">
        Some answers describe a team&apos;s own product rather than a gap, so
        read this as interest in each kind of contract. The most specific
        request was a spending limit for native assets: the library&apos;s
        period limit counts ADA only.
      </p>
      <ThemeList
        tone="teal"
        themes={themesOf("contracts_library", (t) => t.group === "missing-contract")}
        show={6}
      />

      <QuoteGrid>
        <PullQuote quote={quote("It let me build much more")} />
        <PullQuote quote={quote("it's the piece we'd least want to write")} />
        <PullQuote quote={quote("the library is a box of parts")} />
        <PullQuote quote={quote("No le pongo más")} />
      </QuoteGrid>
    </ReportSection>
  );
}

function Onboarding() {
  const ob = SCORES.find((s) => s.key === "Developer Portal onboarding")!;
  const onboarding = TOOLKIT.find((t) => t.step === "Learn")!;
  return (
    <ReportSection
      id="onboarding"
      eyebrow="Tool feedback · Learn"
      title="Developer Portal onboarding"
      intro={
        <p>
          <span className="text-bone">Where people learned Cardano.</span> The
          hands-on{" "}
          <a href={onboarding.href} target="_blank" rel="noopener noreferrer" className={INLINE_LINK}>
            onboarding on the Cardano Developer Portal
          </a>
          , built by AlwaysTrue with the Cardano Foundation. {ob.n} people
          rated it, with a mean of {ob.mean} and an NPS of {formatNps(ob.nps)}.
          These are the topics they want added next.
        </p>
      }
    >
      <SubHeading note={`Percentages of all ${PEOPLE} people`}>
        Topics people want added to the onboarding
      </SubHeading>
      <ThemeList
        tone="teal"
        themes={themesOf("onboarding_and_event", (t) => t.group === "onboarding-missing")}
        show={6}
      />
      <QuoteGrid>
        <PullQuote quote={quote("there is a gap between")} />
        <PullQuote quote={quote("how to get and read a node")} />
      </QuoteGrid>
    </ReportSection>
  );
}

function BuildingOnCardano() {
  return (
    <ReportSection
      id="building-on-cardano"
      eyebrow="Building on Cardano"
      title="Strong foundations, rough edges."
      raised
      intro={
        <p>
          What people said about the platform itself: Aiken, eUTxO, the
          libraries and the infrastructure around them.
        </p>
      }
    >
      <div className="grid gap-x-12 lg:grid-cols-2">
        <div>
          <SubHeading note={`${PEOPLE} people`}>What people like</SubHeading>
          <ThemeList
            themes={themesOf("building_on_cardano", (t) => t.polarity === "praise")}
            show={4}
          />
        </div>
        <div>
          <SubHeading note={`${PEOPLE} people`}>What gets in the way</SubHeading>
          <ThemeList
            tone="amber"
            themes={themesOf("building_on_cardano", (t) => t.polarity !== "praise")}
            show={4}
          />
        </div>
      </div>
      <QuoteGrid>
        <PullQuote quote={quote("The eUTxO model removes whole classes")} />
        <PullQuote quote={quote("Reading chain data was the pain")} />
      </QuoteGrid>
    </ReportSection>
  );
}

function CodingAgents() {
  const named = themesOf("coding_agents", (t) => t.group === "agent-named");
  return (
    <ReportSection
      id="coding-agents"
      eyebrow="Coding agents"
      title={`${Math.round((USED_AGENT / PEOPLE) * 100)}% built with a coding agent.`}
      intro={
        <p>
          {USED_AGENT} of {PEOPLE} people used one on their project.{" "}
          {AGENT_WENT_WELL} said it went well, 12 had a mixed experience and
          nobody said it went badly. cardano-init generates an AGENTS.md and a
          single build-and-test command for exactly this.
        </p>
      }
    >
      <div className="grid gap-x-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div>
          <SubHeading note={`${PEOPLE} people`}>What worked and what didn&apos;t</SubHeading>
          <ThemeList themes={themesOf("coding_agents", (t) => t.group === "detail")} show={6} />
        </div>
        <div>
          <SubHeading note="Mentions, not market share">Agents people named</SubHeading>
          <BarList tone="quiet" rows={named.map((t) => ({ key: t.id, label: t.label, value: t.people }))} />
          <p className="mt-4 text-sm text-muted">
            Many people did not name one, and some named several.
          </p>
        </div>
      </div>
      <QuoteGrid>
        <PullQuote quote={quote("every agent — and there were several")} />
        <PullQuote quote={quote("the most important bug only showed up")} />
      </QuoteGrid>
    </ReportSection>
  );
}

function WhatBuildersNeed() {
  const asks = [
    ["One complete worked example.", "From starter project to custom contract, transaction code, tests, frontend and a preprod deployment, showing how to combine ContractsLibrary modules."],
    ["A devnet that works on Windows, or says clearly that it won't.", "Some Windows users saw tests pass that had been skipped, and a doctor that reported everything was fine."],
    ["A frontend starter with wallet connection.", "The generated project stops at the off-chain code."],
    ["A guided path to preprod.", "A network option, a deploy command, and help with wallets and test ADA."],
    ["A chain data provider that works by default.", "Participants reported that Blockfrost had closed sign-ups, that Koios blocks browser requests, and that the template's Demeter address was out of date."],
    ["Versions that match.", "The template paired ContractsLibrary's Aiken package v0.1.0 with its MeshJS package 0.2.0, which are meant to move together."],
  ] as const;
  const noBugs = themesOf("bugs_and_doc_gaps").find((t) => t.id === "none")!;
  return (
    <ReportSection
      id="what-builders-need"
      eyebrow="What builders need next"
      title="The hard part starts after the scaffold."
      intro={
        <p>
          People raised the same problems under different questions. Counting
          each person once, these are the issues that came up most, and what
          they asked for. It is the clearest list we have of where Cardano
          developer experience goes next.
        </p>
      }
    >
      <div className="grid gap-x-12 lg:grid-cols-2">
        <div>
          <SubHeading note={`${PEOPLE} people`}>The issues that came up most</SubHeading>
          <BarList
            tone="amber"
            total={PEOPLE}
            rows={stats.cross_question_issues.map((i) => ({ label: i.issue, value: i.people }))}
          />
        </div>
        <div>
          <SubHeading>What people asked for</SubHeading>
          <ol className="divide-y divide-line border-y border-line">
            {asks.map(([title, body], i) => (
              <li key={title} className="flex gap-4 py-4">
                <span className="font-mono text-sm text-teal">{i + 1}</span>
                <p className="text-base leading-relaxed text-muted">
                  <span className="text-bone">{title}</span> {body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <SubHeading note={`${noBugs.people} of ${PEOPLE} (${noBugs.percent}%) hit none`}>
        Bugs, confusing APIs and documentation gaps
      </SubHeading>
      <p className="-mt-2 mb-6 max-w-measure text-base leading-relaxed text-muted">
        What participants reported, by tool. These reports have not been
        verified; the individual ones go to the maintainers.
      </p>
      <ThemeList
        tone="amber"
        withTool
        themes={themesOf("bugs_and_doc_gaps", (t) => t.id !== "none")}
        show={6}
      />
    </ReportSection>
  );
}

function ReadingTheNumbers() {
  const caveats = [
    ["The survey was part of the submission, and it was not anonymous.", "People were rating the organisers' tools while competing for a prize, so scores probably lean positive. The written criticism is more informative than the averages."],
    ["Most respondents are people who submitted a project.", "Those who dropped out are mostly missing, and they may have had a harder time."],
    ["Theme counts are approximate.", `Each written answer was read once and tagged with every theme it mentioned. A person can appear under several themes, so percentages do not add up to 100. Percentages are of all ${PEOPLE} people, including those who left an optional question blank.`],
    ["Some teammates submitted the same text.", "This affects a handful of answers and inflates some themes slightly."],
    ["Many answers appear to be drafted with coding agents,", "and repeat wording from the tools' own documentation."],
    ["Bug reports have not been verified.", "They are what participants reported."],
  ] as const;
  return (
    <ReportSection
      id="reading-the-numbers"
      eyebrow="Method"
      title="How to read these numbers."
      raised
      intro={
        <p>
          Quotes are unattributed on purpose and are reproduced exactly as
          written; Spanish answers include a translation.
        </p>
      }
    >
      <ul className="mt-14 grid gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
        {caveats.map(([title, body]) => (
          <li key={title} className="bg-ink p-6">
            <p className="font-display text-xl leading-snug text-bone">{title}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{body}</p>
          </li>
        ))}
      </ul>
    </ReportSection>
  );
}

/** The public archive of every entry, so readers can check the claims. */
function CheckTheWork() {
  return (
    <section className="rule">
      <div className="mx-auto grid max-w-[1180px] gap-10 px-6 py-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:px-10 lg:py-24">
        <div>
          <p className="label mb-6 !text-teal">The evidence</p>
          <h2 className="max-w-[20ch] font-display text-display-sm text-bone md:text-display-md">
            Every submission, in public.
          </h2>
          <p className="mt-6 max-w-measure text-lg leading-relaxed text-muted">
            Every repository was forked at the deadline, with the judged commit
            tagged. Open any of them to see the cardano-init first commit, the
            ContractsLibrary imports and the tests behind the numbers in this
            report.
          </p>
        </div>
        <a
          href={SUBMISSIONS_INDEX_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="label inline-block self-start border border-brand bg-brand px-6 py-4 !text-ink transition-opacity hover:opacity-85 lg:self-end"
        >
          Browse the submissions ↗
        </a>
      </div>
    </section>
  );
}

function Closing() {
  const cardanoInit = TOOLKIT.find((t) => t.name === "cardano-init")!;
  return (
    <section className="relative isolate overflow-hidden bg-brand">
      <div className="mx-auto max-w-[1180px] px-6 py-24 lg:px-10 lg:py-32">
        <p className="label mb-6 !text-[rgba(17,29,37,0.7)]">
          {formatCount(REGISTRATIONS)} people registered · {formatCount(ENTRIES)} entries ·{" "}
          {PEOPLE} people heard
        </p>
        <h2 className="max-w-[20ch] font-display text-display-sm text-ink md:text-display-md lg:text-display-lg">
          Building developer tools or a developer program?
        </h2>
        <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-[rgba(17,29,37,0.8)]">
          We build the tools, run the event, support the builders and measure
          what happened, honestly. Talk to us about the next one.
        </p>
        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href={`mailto:${EMAIL}`}
            className="label inline-block border border-ink bg-ink px-6 py-4 !text-brand transition-opacity hover:opacity-85"
          >
            {EMAIL}
          </a>
          <a
            href={cardanoInit.href}
            target="_blank"
            rel="noopener noreferrer"
            className="label border-b border-[rgba(17,29,37,0.4)] pb-1 !text-[rgba(17,29,37,0.7)] transition-colors hover:border-ink hover:!text-ink"
          >
            Try cardano-init ↗
          </a>
          <Link
            href="/hackathon"
            className="label border-b border-[rgba(17,29,37,0.4)] pb-1 !text-[rgba(17,29,37,0.7)] transition-colors hover:border-ink hover:!text-ink"
          >
            The hackathon page
          </Link>
        </div>
      </div>
    </section>
  );
}
