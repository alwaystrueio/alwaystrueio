import type { Metadata } from "next";
import { X_HANDLE } from "@/lib/site";
import { HACKATHON_TERMS } from "./hackathon";
import { BOUNTY_TERMS } from "./bounties";
import type { TermsDocument } from "./types";

export type { TermsDocument, TermsSection, TermsBlock } from "./types";
export { HACKATHON_TERMS, BOUNTY_TERMS };

export const TERMS_DOCUMENTS = [HACKATHON_TERMS, BOUNTY_TERMS] as const;

export function termsPath(doc: TermsDocument) {
  return `/${doc.slug}`;
}

export function termsMetadata(doc: TermsDocument): Metadata {
  const title = `${doc.title} — alwaystrue`;
  const path = termsPath(doc);
  return {
    title,
    description: doc.summary,
    alternates: { canonical: path },
    robots: doc.published ? undefined : { index: false, follow: true },
    openGraph: {
      title,
      description: doc.summary,
      url: path,
      siteName: "alwaystrue",
      type: "website",
    },
    twitter: {
      card: "summary",
      site: X_HANDLE,
      title,
      description: doc.summary,
    },
  };
}
