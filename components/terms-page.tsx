import { Fragment } from "react";
import { SiteHeader, EMAIL } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import type { TermsBlock, TermsDocument } from "@/lib/terms";

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

const LINK =
  "break-words border-b border-line-bright pb-px text-bone transition-colors hover:border-brand hover:text-brand";

/** Shared layout for every terms and conditions page. */
export function TermsPage({ doc }: { doc: TermsDocument }) {
  const hasPreamble = Boolean(doc.preamble?.length);
  return (
    <div className="min-h-screen overflow-x-clip bg-ink">
      <SiteHeader />

      <main>
        <header className="rule">
          <div className="mx-auto max-w-[1180px] px-6 pb-12 pt-16 lg:px-10 lg:pb-16 lg:pt-24">
            <p className="label mb-6 !text-teal">Legal</p>
            <h1 className="max-w-[22ch] font-display text-[2.25rem] leading-[1.02] tracking-[-0.02em] text-bone sm:text-display-sm lg:text-[3.25rem]">
              {doc.title}
            </h1>
            {hasPreamble ? (
              <div className="mt-8 max-w-measure space-y-4 text-base leading-relaxed text-bone">
                {doc.preamble!.map((block, j) => (
                  <Block key={j} block={block} />
                ))}
              </div>
            ) : (
              <p className="mt-6 max-w-measure text-lg leading-relaxed text-muted">
                {doc.summary}
              </p>
            )}
            {doc.updated ? (
              <p className="label mt-8">
                Last updated{" "}
                <time dateTime={doc.updated} className="text-bone">
                  {formatDate(doc.updated)}
                </time>
              </p>
            ) : null}
          </div>
        </header>

        <div className="rule">
          <div className="mx-auto grid max-w-[1180px] gap-12 px-6 py-16 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:gap-16 lg:px-10 lg:py-20">
            {doc.sections.length > 1 ? (
              <nav
                aria-label="Contents"
                className="lg:sticky lg:top-8 lg:max-h-[calc(100vh-4rem)] lg:self-start lg:overflow-y-auto"
              >
                <p className="label mb-4">Contents</p>
                <ol className="space-y-2.5 text-sm">
                  {doc.sections.map((section, i) => (
                    <li key={section.id} className="flex gap-3">
                      <span className="w-6 shrink-0 font-mono text-teal">
                        {i + 1}.
                      </span>
                      <a
                        href={`#${section.id}`}
                        className="text-muted transition-colors hover:text-bone"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            ) : (
              <div aria-hidden="true" />
            )}

            <article className="min-w-0 max-w-measure">
              {doc.sections.map((section, i) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-8 pb-12 last:pb-0"
                >
                  <h2 className="flex items-baseline gap-3 font-display text-xl leading-tight text-bone lg:text-2xl">
                    <span className="font-mono text-base text-teal">
                      {i + 1}.
                    </span>
                    {section.heading}
                  </h2>
                  <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
                    {section.blocks.map((block, j) => (
                      <Block key={j} block={block} />
                    ))}
                  </div>
                </section>
              ))}

              <p className="rule mt-4 pt-8 text-base text-muted">
                Questions about these terms?{" "}
                <a href={`mailto:${EMAIL}`} className={LINK}>
                  {EMAIL}
                </a>
              </p>
            </article>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

function Block({ block }: { block: TermsBlock }) {
  if (typeof block === "string") return <p>{linkify(block)}</p>;
  const List = block.ordered ? "ol" : "ul";
  return (
    <List
      className={`space-y-2 pl-6 marker:text-teal ${block.ordered ? "list-decimal" : "list-disc"}`}
    >
      {block.list.map((item, k) => (
        <li key={k}>{linkify(item)}</li>
      ))}
    </List>
  );
}

/**
 * Turns bare URLs into links without touching the surrounding text, so the
 * rendered wording stays identical to the source.
 */
function linkify(text: string) {
  const parts = text.split(/(https?:\/\/[^\s)]+[^\s).,;:])/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <a
        key={i}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className={LINK}
      >
        {part}
      </a>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
