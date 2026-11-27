/** A paragraph, or a bulleted / numbered list of items. */
export type TermsBlock =
  | string
  | { list: readonly string[]; ordered?: boolean };

export type TermsSection = {
  /** Anchor for deep links and the table of contents, e.g. "eligibility". */
  id: string;
  heading: string;
  blocks: readonly TermsBlock[];
};

export type TermsDocument = {
  /** Route segment, without a leading slash. */
  slug: string;
  title: string;
  /** Short name for links, e.g. in the footer. */
  shortTitle: string;
  /**
   * One sentence for the meta description. Shown as the page lede only when
   * there is no preamble, so it never reads as part of the legal text.
   */
  summary: string;
  /** ISO date (YYYY-MM-DD) the terms were last changed, if one was given. */
  updated?: string;
  /** Unnumbered text between the title and the first section. */
  preamble?: readonly TermsBlock[];
  /**
   * False while the text is a placeholder: the page is served but kept out of
   * search engines and the sitemap.
   */
  published: boolean;
  sections: readonly TermsSection[];
};
