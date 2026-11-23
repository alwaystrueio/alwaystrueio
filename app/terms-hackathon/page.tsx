import { TermsPage } from "@/components/terms-page";
import { HACKATHON_TERMS, termsMetadata } from "@/lib/terms";

export const metadata = termsMetadata(HACKATHON_TERMS);

export default function HackathonTermsPage() {
  return <TermsPage doc={HACKATHON_TERMS} />;
}
