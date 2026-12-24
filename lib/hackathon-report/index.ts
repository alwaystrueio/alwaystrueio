/**
 * The results of the Cardano DevX Hackathon 2026: what teams built, and what
 * participants said in the feedback questions of the final submission form.
 *
 * stats.json, themes.json and quotes.json are copied unchanged from the
 * report package, so every figure and quote on /hackathon/results can be
 * traced to its source. Event facts (dates, prizes, winners, judges) stay in
 * lib/hackathon.ts; where the two disagree, that file wins.
 *
 * Publishing rules that come with the data:
 * - Quotes are unattributed on purpose and must not be reworded.
 * - Survey counts are "people", out of 328 unless stated otherwise.
 * - Every NPS is shown with its number of answers.
 * - The participation stages are not a conversion funnel.
 * - ContractsLibrary is not audited; never describe it as audited.
 * - Prizes depend on terms and identity checks; never say they have been paid.
 */
import stats from "./stats.json";
import themes from "./themes.json";
import quotes from "./quotes.json";
import registrants from "./participants.json";

export { stats };

export type Polarity = "praise" | "complaint" | "request" | "neutral";

export type Theme = {
  id: string;
  label: string;
  description: string;
  polarity: Polarity;
  people: number;
  percent: number;
  group?: string;
  tool?: string;
};

export type Quote = {
  topic: string;
  theme: string;
  polarity: Polarity;
  text: string;
  language?: string;
  translation?: string;
};

export type ThemeTopic = keyof typeof themes;

export const THEMES = themes as Record<ThemeTopic, Theme[]>;
export const QUOTES = quotes as Quote[];

/** Everyone who answered the survey. Percentages are of this number. */
export const PEOPLE = stats.survey.people;

/** Themes of one topic, optionally narrowed, largest first. */
export function themesOf(
  topic: ThemeTopic,
  where: (theme: Theme) => boolean = () => true,
): Theme[] {
  return THEMES[topic].filter(where).sort((a, b) => b.people - a.people);
}

/**
 * Looks a quote up by its opening words, so the page can choose quotes
 * without copying their text. Throws at build time if the wording ever
 * changes, instead of quietly showing nothing.
 */
export function quote(startsWith: string): Quote {
  const found = QUOTES.find((q) => q.text.startsWith(startsWith));
  if (!found) throw new Error(`No quote starts with: ${startsWith}`);
  return found;
}

export type Score = {
  key: keyof typeof stats.survey.recommend;
  /** How the page names the question. */
  label: string;
  n: number;
  mean: number;
  nps: number;
  npsPerTeam: number;
  promoters: number;
  passives: number;
  detractors: number;
  /** People per score, 0 to 10. */
  dist: number[];
};

/** "Would you recommend it?", in the order the page shows the scores. */
export const SCORES: Score[] = (
  [
    ["cardano-init", "cardano-init"],
    ["Developer Portal onboarding", "Onboarding"],
    ["building on Cardano", "Building on Cardano"],
    ["ContractsLibrary", "ContractsLibrary"],
  ] as const
).map(([key, label]) => {
  const s = stats.survey.recommend[key];
  const dist = s.dist as Record<string, number>;
  return {
    key,
    label,
    n: s.n,
    mean: s.mean,
    nps: s.nps,
    npsPerTeam: stats.survey.recommend_one_vote_per_team[key].nps,
    promoters: s.promoters,
    passives: s.passives,
    detractors: s.detractors,
    dist: Array.from({ length: 11 }, (_, i) => dist[String(i)] ?? 0),
  };
});

export const formatNps = (nps: number) => (nps > 0 ? `+${nps}` : String(nps));
export const formatCount = (n: number) => n.toLocaleString("en-US");
export const percentOfPeople = (n: number) => Math.round((n / PEOPLE) * 100);

/** Pushes per hour across the Hacking Phase, in time order. */
export const PUSHES_BY_HOUR = Object.entries(stats.projects.pushes_by_hour)
  .map(([hour, pushes]) => ({ hour, pushes }))
  .sort((a, b) => a.hour.localeCompare(b.hour));

/**
 * Who signed up, from the Luma registration form: answered by the 1,000
 * approved registrants before the event, in free text for experience and
 * languages. It is self-reported and less reliable than stats.json; where the
 * two disagree, stats.json wins.
 */
export const REGISTRANTS = registrants;
