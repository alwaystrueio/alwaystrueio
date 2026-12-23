/**
 * Everything on /hackathon that is still being decided lives here, so the page
 * layout never needs editing when a date or a prize split changes.
 */

/** The registration page on Luma. Registration is closed; kept for the record. */
export const SIGNUP_URL: string | null = "https://luma.com/nbz5nwo6";

/** The hackathon is hosted on alwaystrue's Discord server. */
export const DISCORD_URL = "https://discord.gg/DFQgWhMYmy";

/**
 * The public archive of every submission: each repository forked at the
 * deadline, with the judged commit tagged in the fork.
 */
export const SUBMISSIONS_INDEX_URL =
  "https://github.com/cardano-devx-hackathon/submissions-index";

/**
 * The two Google Forms teams fill in. While a URL is null the schedule names
 * the form without linking it.
 */
export const KICKOFF_FORM_URL: string | null =
  "https://docs.google.com/forms/d/e/1FAIpQLSegVWui6s4pAWd9X5dt6QIJjARy3jxmbyn_kNFPO9iVyn_aVw/viewform";
export const FINAL_FORM_URL: string | null =
  "https://docs.google.com/forms/d/e/1FAIpQLScbpZwX06FYik69ok_DODGKyIpzinC1sX8ifBPry3sJS5uJBQ/viewform";

export const HACKATHON = {
  name: "Cardano DevX Hackathon",
  edition: "2026",
  /**
   * The Hackathon Period, as set by the official rules: the Hacking Phase,
   * ending at the submission deadline. Use it wherever the rules are cited.
   */
  date: "10–13 December 2026",
  /** The whole run, Hacking and Business Phases. What the event is billed as. */
  span: "10–15 December 2026",
  shortDate: "10 Dec",
  shortSpan: "10–15 Dec",
  dateConfirmed: true,
  format: "Online",
  sponsor: "IOG",
  prizePool: 20_000,
  currency: "USD",
} as const;

export const PRIZES = [
  { place: "1st", amount: 10_000 },
  { place: "2nd", amount: 6_000 },
  { place: "3rd", amount: 4_000 },
] as const;

/**
 * The winning projects, in prize order: WINNERS[i] takes PRIZES[i]. The
 * tagline is the one-line product; the note is the judges' reasoning. The
 * demo is the hosted app, checked before each publish; set it to null if it
 * stops loading rather than link a broken page.
 */
export const WINNERS = [
  {
    name: "YieldLoan",
    code: "https://github.com/markolazic01/coredano",
    demo: "https://coredano.onrender.com/" as string | null,
    tagline: "Lending where staking rewards replace interest.",
    note: "YieldLoan is a new kind of lending that couldn't be built on most chains. Staking rewards replace interest, with no liquidation. A great Cardano-first project that solves a real problem. Plus, it fills the lending gap AlphaGrowth lists, and its engineering was among the strongest in the competition.",
  },
  {
    name: "Meridian",
    code: "https://github.com/jfiora/meridian",
    demo: "https://app.joinmeridian.xyz" as string | null,
    tagline: "Revenue-share notes only verified investors can hold.",
    note: "The most complete real-world-asset build. Revenue-share notes as CIP-113 tokens only verified investors can hold, with careful on-chain servicing (no double claims, a 1.10x cap, a vested reserve). This product replicates a successful business that eventually failed its users because their money was held by a bank that could move it, instead of enforcing liquidity on-chain.",
  },
  {
    name: "CAOption",
    code: "https://github.com/tuantqse90/caoption",
    demo: "https://caoption.nerfdev.com" as string | null,
    tagline: "Cardano's first working binary options market.",
    note: "Cardano's first working binary options market, where AlphaGrowth found none that satisfied their conditions. It handles eUTxO's shared-vault problem with a full reserve at open and a separate path for settling one position. Some aspects, like the oracle, need improvement, but its engineering is good overall. We know this product makes money in other ecosystems, and we believe it can make money on Cardano as well.",
  },
] as const;

/**
 * Rewards on top of the IOG prize pool, given by the hackathon's partners.
 * They are not part of the official rules' prize section.
 */
export const PERKS = [
  { from: "Demeter", title: "Flexible plan", who: "Every team that competes." },
  { from: "Demeter", title: "Pro I plan", who: "Every shortlisted team." },
  { from: "Demeter", title: "Pro II plan", who: "The winning teams." },
  {
    from: "Cardano Foundation",
    title: "$5,000 to ship",
    who: "One team, chosen by alwaystrue, to deliver its product on mainnet.",
  },
  {
    from: "alwaystrue",
    title: "Mainnet support",
    who: "Technical support for promising teams, all the way to mainnet.",
  },
] as const;

/** The three tools the hackathon is built around, in the order a participant meets them. */
export const TOOLKIT = [
  {
    step: "Learn",
    name: "Cardano onboarding",
    description:
      "The new hands-on onboarding on the Cardano Developer Portal, built by alwaystrue with the Cardano Foundation: from UTxOs and validators to testing, security and production.",
    href: "https://developers.cardano.org/docs/developers/onboarding/introduction/overview/",
    linkLabel: "developers.cardano.org",
  },
  {
    step: "Scaffold",
    name: "cardano-init",
    description:
      "One command generates a complete protocol monorepo, on-chain, off-chain and a local devnet, already wired together and passing its tests.",
    href: "https://github.com/input-output-hk/cardano-init",
    linkLabel: "input-output-hk/cardano-init",
  },
  {
    step: "Compose",
    name: "ContractsLibrary",
    description:
      "Standardised, reusable contracts with off-chain builders and specifications. Deploy them, compose them, or fork them instead of starting from zero.",
    href: "https://github.com/input-output-hk/contracts-library",
    linkLabel: "input-output-hk/contracts-library",
  },
] as const;

/** Directions to start from. Any DeFi dApp or protocol qualifies. */
export const IDEAS = [
  "DEXs and AMMs",
  "Lending and borrowing",
  "Stablecoins",
  "Token launches and vesting",
  "DAO treasuries",
  "Multisig smart wallets",
  "Yield and staking",
  "Payments and escrow",
] as const;

/**
 * The two phases the schedule is split into, so teams know what to work on
 * when: code during the Hacking Phase, the business case during the Business
 * Phase.
 */
export const PHASES = {
  hacking: {
    name: "Hacking Phase",
    when: "10–13 Dec",
    summary: "Build the project: the code comes first, the pitch later.",
  },
  business: {
    name: "Business Phase",
    when: "14–15 Dec",
    summary:
      "Turn the project into a business: prepare the pitch, and show that it can be profitable. Optional for teams whose pitch is already in their final commit.",
  },
} as const;

/**
 * Dates and times follow the official rules (/terms-hackathon), which take
 * precedence over anything on this page. All times are UTC.
 */
export const SCHEDULE = [
  {
    phase: "hacking",
    when: "10 Dec · 12:00",
    name: "Hackathon opens",
    summary:
      "The Hackathon Period starts. Every team member registers individually. Create a public GitHub repository whose first commit is a project generated by cardano-init, and start building with ContractsLibrary.",
    tag: null,
    form: null,
  },
  {
    phase: "hacking",
    when: "10 Dec",
    name: "Kickoff form",
    summary:
      "Between 12:00 and 23:59, fill in the kickoff form with your team name, the name and email of every member, and the URL of your public GitHub repository.",
    tag: null,
    form: { label: "Kickoff form", href: KICKOFF_FORM_URL },
  },
  {
    phase: "hacking",
    when: "10–13 Dec",
    name: "Build",
    summary:
      "Build your project on the toolkit: validators on preprod, tests and a frontend. Focus on the code; the pitch can wait for the Business Phase.",
    tag: null,
    form: null,
  },
  {
    phase: "hacking",
    when: "13 Dec · 18:00",
    name: "Submission deadline",
    summary:
      "Fill in the final form with your repository URL, the final commit SHA and, optionally, a hosted frontend URL. Only that commit is judged. Want to stop here? Include your pitch as a PDF in that commit and you are still in the running to win.",
    tag: null,
    form: { label: "Final form", href: FINAL_FORM_URL },
  },
  {
    phase: "business",
    when: "14 Dec",
    name: "Pitch preparation",
    summary:
      "Teams whose pitch is not in their final commit prepare one that shows their project's possible profitability. Meanwhile the judges pre-screen the submissions and choose the shortlist.",
    tag: null,
    form: null,
  },
  {
    phase: "business",
    when: "15 Dec",
    name: "Shortlist presentations",
    summary:
      "Only the teams we ask present their project and pitch to the judges, on a recorded video call of about 20 minutes. Every other team uploads its pitch as a PDF to its repository by 18:00, unless it is already in the final commit, for a chance to win support from key ecosystem players to build it for real.",
    tag: "Recorded call",
    form: null,
  },
  {
    phase: null,
    when: "By 20 Dec · 18:00",
    name: "Winners notified",
    summary:
      "Winners are contacted through the details they registered with, and have until 12:00 on 28 December to complete verification and claim their prize.",
    tag: null,
    form: null,
  },
] as const;

/** The judging panel. Photos are their X profile pictures, kept in public/judges. */
export const JUDGES = [
  { name: "Robertino Martinez", org: "alwaystrue", x: "theroberm", photo: "/judges/theroberm.jpg" },
  { name: "Bora Oben", org: "Cardano Foundation", x: "boraonchain", photo: "/judges/boraonchain.jpg" },
  { name: "Santiago Carmuega", org: "TxPipe", x: "santicarmuega", photo: "/judges/santicarmuega.jpg" },
] as const;

/** The judging criteria, in the order the official rules list them. */
export const CRITERIA = [
  {
    name: "Technical execution",
    description: "Architecture, code quality and engineering.",
  },
  {
    name: "Innovation",
    description: "How new the idea is, and how well it applies in the real world.",
  },
  {
    name: "Completion",
    description: "Is the project complete?",
  },
  {
    name: "Security",
    description: "Is the protocol secure?",
  },
  {
    name: "Tools",
    description:
      "Does the protocol use cardano-init and ContractsLibrary correctly?",
  },
] as const;

export const FAQ = [
  {
    q: "Who can take part?",
    a: "Anyone aged 18 or over, alone or in a team. Students, independent developers and teams from existing companies are all welcome, and you do not need prior Cardano experience. Residents and citizens of Singapore, people in sanctioned jurisdictions, employees of IOG and alwaystrue and their families, and anyone who has previously won a prize in a Cardano-based hackathon cannot enter. The official rules have the full eligibility terms.",
  },
  {
    q: "Where does it happen?",
    a: "Online. Building, pitches and presentations all happen remotely.",
  },
  {
    q: "What do I submit?",
    a: "Two Google Forms. Between 12:00 and 23:59 UTC on 10 December, the kickoff form: team name, every member's name and email, and your public GitHub repository URL. By 18:00 UTC on 13 December, the final form: the repository URL, the final commit SHA, and optionally a hosted frontend URL. Only that commit is judged.",
  },
  {
    q: "What must the repository contain?",
    a: "A new project, started during the hackathon: projects begun before it are not accepted, even in a fresh repository. The repository must be public from the start and created after 12:00 UTC on 10 December. Its first commit must be a project generated by cardano-init. “just build” and “just test” must pass, devnet end-to-end tests included, and you add tests for your own validators. Deploy the validators to preprod and list the script addresses and policy IDs in the README, alongside the team members and an overview of the project. The frontend must run against preprod with one documented command (for example “just frontend”), ship a “.env.example”, and accept a preprod provider key supplied by whoever runs it (for example from Demeter).",
  },
  {
    q: "Can I leave notes for the reviewers in the repository?",
    a: "Write for people, not for tools. Any attempt to manipulate automated or human review, such as instructions aimed at automated reviewers, disqualifies the entry.",
  },
  {
    q: "What happens after the code is submitted?",
    a: "The Business Phase, on 14 and 15 December. It is optional: a team that does not want to keep working after the submission deadline can include its pitch as a PDF in its final commit and is still in the running to win. On 14 December the other teams prepare a pitch showing their project’s possible profitability, while the judges pre-screen the submissions. On 15 December the teams we ask present their project and pitch to the judges, on a recorded video call of about 20 minutes; every other team that has not yet included its pitch uploads it as a PDF to its repository by 18:00 UTC, and can win support from key ecosystem players to build the project for real.",
  },
  {
    q: "Is there anything to win besides the prize pool?",
    a: "Yes. Demeter gives every competing team its Flexible plan, every shortlisted team its Pro I plan, and the winners its Pro II plan. The Cardano Foundation adds USD 5,000 for one team, chosen by alwaystrue, to deliver its product on mainnet. And alwaystrue will choose promising teams and give them technical support to reach mainnet.",
  },
  {
    q: "Do I have to use cardano-init and ContractsLibrary?",
    a: "Yes. Projects must be created with cardano-init and ContractsLibrary, and using them correctly is one of the judging criteria. You can bring in other open-source work, but identify it clearly: only new functionality built for the hackathon is judged.",
  },
  {
    q: "Can I enter as a team?",
    a: "Yes. Every team member registers individually, and the team fills in the kickoff form once with all its members. Each individual or team can submit one entry, and the team decides how to split any prize among its members.",
  },
  {
    q: "How are prizes paid?",
    a: "Prizes are set in USD and paid in digital currency of IOG's choosing, likely ADA or a Cardano stablecoin. Winners need a Cardano wallet, must complete identity and tax verification by 28 December, and are responsible for their own taxes and fees.",
  },
  {
    q: "Does it cost anything?",
    a: "No. Entry is free and no purchase is necessary.",
  },
  {
    q: "Who owns what I build?",
    a: "You do. By submitting, you grant IOG and alwaystrue a licence to use and show your entry for promotional purposes.",
  },
] as const;

export const formatUsd = (amount: number) =>
  `$${amount.toLocaleString("en-US")}`;
