/**
 * Everything on /hackathon that is still being decided lives here, so the page
 * layout never needs editing when a date or a prize split changes.
 */

/**
 * The external sign-up form (Google Forms, Tally, Typeform...). While this is
 * null the page shows "Registration opens soon" and offers an email update.
 */
export const SIGNUP_URL: string | null = "https://luma.com/nbz5nwo6";

export const HACKATHON = {
  name: "Cardano DevX Hackathon",
  edition: "2026",
  /** The Hackathon Period, as set by the official rules. */
  date: "10–13 December 2026",
  shortDate: "10 Dec",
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

/** The three tools the hackathon is built around, in the order a participant meets them. */
export const TOOLKIT = [
  {
    step: "Learn",
    name: "Developer Portal",
    description:
      "Start with the onboarding on the Cardano Developer Portal: the extended UTxO model, validators, transactions, and the tools that build them.",
    href: "https://developers.cardano.org",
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
 * Dates and times follow the official rules (/terms-hackathon), which take
 * precedence over anything on this page. All times are UTC.
 */
export const SCHEDULE = [
  {
    when: "10 Dec · 12:00",
    name: "Hackathon opens",
    summary:
      "The Hackathon Period starts. Register, every team member individually, fill in the form alwaystrue shares, and start building with cardano-init and ContractsLibrary.",
    tag: null,
  },
  {
    when: "10–13 Dec",
    name: "Build and interview",
    summary:
      "Build your project on the toolkit. At least one member of each team has a recorded interview with alwaystrue, during or after the hackathon.",
    tag: "Recorded interview",
  },
  {
    when: "13 Dec · 18:00",
    name: "Submission deadline",
    summary:
      "Submit a public GitHub repository to contact@alwaystrue.io, with the team members and an overview of the project in the README. Changes after the deadline are not considered.",
    tag: null,
  },
  {
    when: "14 Dec",
    name: "Pre-screening",
    summary:
      "The judges review every submission and choose the shortlist. Shortlisted teams are notified with the details of their presentation.",
    tag: null,
  },
  {
    when: "15 Dec",
    name: "Shortlist presentations",
    summary:
      "Shortlisted teams present their project to the judges on a recorded video call.",
    tag: "Recorded call",
  },
  {
    when: "By 18 Dec · 18:00",
    name: "Winners notified",
    summary:
      "Winners are contacted through the details they registered with, and have until 12:00 on 23 December to complete verification and claim their prize.",
    tag: null,
  },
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
    a: "Anyone aged 18 or over, alone or in a team. Students, independent developers and teams from existing companies are all welcome, and you do not need prior Cardano experience. Residents and citizens of Singapore, people in sanctioned jurisdictions, and employees of IOG and alwaystrue and their families cannot enter. The official rules have the full eligibility terms.",
  },
  {
    q: "Where does it happen?",
    a: "Online. Building, interviews and presentations all happen remotely.",
  },
  {
    q: "What do I submit?",
    a: "A public GitHub repository, sent to contact@alwaystrue.io before 18:00 UTC on 13 December. Its README must list the team members and give an overview of the project. Changes made after the deadline are not considered.",
  },
  {
    q: "What are the interviews?",
    a: "At least one member of each team has a recorded interview with alwaystrue, during or after the hackathon. It is a conversation about what you are building, not an exam. Submissions are pre-screened on 14 December, and shortlisted teams then present their project on a recorded video call on 15 December.",
  },
  {
    q: "Do I have to use cardano-init and ContractsLibrary?",
    a: "Yes. Projects must be created with cardano-init and ContractsLibrary, and using them correctly is one of the judging criteria. You can bring in other open-source work, but identify it clearly: only new functionality built for the hackathon is judged.",
  },
  {
    q: "Can I enter as a team?",
    a: "Yes. Every team member registers individually and fills in the form alwaystrue shares. Each individual or team can submit one entry, and the team decides how to split any prize among its members.",
  },
  {
    q: "How are prizes paid?",
    a: "Prizes are set in USD and paid in digital currency of IOG's choosing, likely ADA or a Cardano stablecoin. Winners need a Cardano wallet, must complete identity and tax verification by 23 December, and are responsible for their own taxes and fees.",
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
