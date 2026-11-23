import { TermsPage } from "@/components/terms-page";
import { BOUNTY_TERMS, termsMetadata } from "@/lib/terms";

export const metadata = termsMetadata(BOUNTY_TERMS);

export default function BountyTermsPage() {
  return <TermsPage doc={BOUNTY_TERMS} />;
}
