import type { ReactNode } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { SectionLabel } from "@/components/fx/section-label";
import type { Lang } from "@/lib/i18n";
import type { LegalBlock, LegalContent } from "@/lib/legal-content";

const INLINE = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|https?:\/\/[^\s)]+)/g;

/** Tiny inline renderer: **bold**, [label](url) and bare URLs. */
function renderInline(text: string): ReactNode[] {
  return text.split(INLINE).map((part, i) => {
    if (!part) return null;
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      );
    }
    const md = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (md) {
      const external = /^https?:/.test(md[2]);
      return (
        <a
          key={i}
          href={md[2]}
          className="underline underline-offset-2 hover:text-foreground"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {md[1]}
        </a>
      );
    }
    if (/^https?:\/\//.test(part)) {
      const trailing = part.match(/[.,;]+$/)?.[0] ?? "";
      const url = trailing ? part.slice(0, -trailing.length) : part;
      return (
        <span key={i}>
          <a
            href={url}
            className="break-all underline underline-offset-2 hover:text-foreground"
            target="_blank"
            rel="noopener noreferrer"
          >
            {url}
          </a>
          {trailing}
        </span>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

function Block({ b }: { b: LegalBlock }) {
  switch (b.t) {
    case "p":
      return <p className="text-base leading-relaxed text-soft">{renderInline(b.text)}</p>;
    case "h3":
      return <h3 className="pt-2 font-display text-lg text-foreground">{renderInline(b.text)}</h3>;
    case "ul":
      return (
        <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-soft">
          {b.items.map((it, i) => (
            <li key={i}>
              {renderInline(it.text)}
              {it.sub && it.sub.length > 0 && (
                <ul className="mt-2 list-[circle] space-y-1 pl-5">
                  {it.sub.map((s, j) => (
                    <li key={j}>{renderInline(s)}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="list-decimal space-y-2 pl-5 text-base leading-relaxed text-soft">
          {b.items.map((it, i) => (
            <li key={i}>{renderInline(it)}</li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm leading-relaxed text-soft">
            <thead>
              <tr>
                {b.head.map((h, i) => (
                  <th
                    key={i}
                    className="divider-bottom py-2 pr-4 align-top font-semibold text-foreground"
                  >
                    {renderInline(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) => (
                    <td key={j} className="divider-bottom py-2 pr-4 align-top">
                      {renderInline(c)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

/**
 * Document-style layout for legal pages (privacy, terms, credit purchase terms).
 * Deliberately calm: generous line-height, readable measure.
 */
export function LegalPage({ content, lang }: { content: LegalContent; lang: Lang }) {
  return (
    <div className="min-h-screen bg-bg text-foreground" lang={lang === "jp" ? "ja" : "pt-BR"}>
      <SiteHeader lang={lang} />
      <main className="mx-auto max-w-3xl px-5 py-14 md:py-20">
        <SectionLabel n={content.sectionCode}>{content.sectionLabel}</SectionLabel>
        <h1 className="mt-4 font-display text-3xl leading-tight md:text-4xl">{content.title}</h1>
        <p className="mt-3 font-mono-alt text-xs uppercase tracking-widest text-muted">
          {content.updatedLabel}: {content.updatedAt}
        </p>

        {content.intro.length > 0 && (
          <div className="mt-8 space-y-4">
            {content.intro.map((b, i) => (
              <Block key={i} b={b} />
            ))}
          </div>
        )}

        <div className="mt-10 space-y-10">
          {content.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="font-display text-xl text-foreground md:text-2xl">{s.heading}</h2>
              <div className="mt-3 space-y-4">
                {s.blocks.map((b, i) => (
                  <Block key={i} b={b} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}
