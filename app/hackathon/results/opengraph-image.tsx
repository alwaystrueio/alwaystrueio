import { renderShareImage, SHARE_IMAGE_SIZE } from "@/lib/share-image";
import { HACKATHON } from "@/lib/hackathon";
import { formatCount, formatNps, PEOPLE, SCORES, stats } from "@/lib/hackathon-report";

const entries = stats.funnel.find((s) => s.stage.startsWith("Public entries"))!.count;
const init = SCORES.find((s) => s.key === "cardano-init")!;

export const alt = `${HACKATHON.name} ${HACKATHON.edition}: results and developer feedback`;
export const size = SHARE_IMAGE_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderShareImage({
    eyebrow: `${HACKATHON.name} ${HACKATHON.edition} · Results`,
    title: `${formatCount(entries)} DeFi projects in 78 hours.`,
    subtitle: `What teams built, and what ${PEOPLE} participants told us.`,
    facts: [
      "1,000 registrations, sold out",
      `${formatCount(stats.projects.tests_in_repositories.total)} tests`,
      `cardano-init NPS ${formatNps(init.nps)} (${init.n} answers)`,
    ],
  });
}
