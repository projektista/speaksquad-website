import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { SectionLabel } from "@/components/fx/section-label";
import { Reveal } from "@/components/fx/reveal";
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
          className="inline-block whitespace-nowrap underline underline-offset-2 hover:text-foreground"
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
        <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-soft marker:text-ink">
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
        <ol className="list-decimal space-y-2 pl-5 text-base leading-relaxed text-soft marker:font-bold marker:text-ink">
          {b.items.map((it, i) => (
            <li key={i}>{renderInline(it)}</li>
          ))}
        </ol>
      );
    case "table":
      return (
        <>
          {/* Desktop: tabela normal, sem largura mínima. */}
          <div className="hidden md:block">
            <table className="w-full border-collapse text-left text-sm leading-relaxed text-soft">
              <thead>
                <tr className="border-b-[3px] border-ink">
                  {b.head.map((h, i) => (
                    <th key={i} className="py-2.5 pr-5 align-top font-display text-sm text-foreground last:pr-0">
                      {renderInline(h)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r, i) => (
                  <tr key={i} className="border-b-2 border-border last:border-b-0">
                    {r.map((c, j) => (
                      <td key={j} className="py-3 pr-5 align-top last:pr-0">
                        {renderInline(c)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Celular: cada linha vira um cartão, sem rolagem horizontal. */}
          <div className="space-y-3 md:hidden">
            {b.rows.map((r, i) => (
              <div key={i} className="border-2 border-ink bg-bg p-4">
                <dl className="space-y-3">
                  {r.map((c, j) => (
                    <div key={j}>
                      {b.head[j] && (
                        <dt className="text-xs font-bold text-violet">{renderInline(b.head[j])}</dt>
                      )}
                      <dd className="mt-0.5 text-sm leading-relaxed text-soft">{renderInline(c)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </>
      );
  }
}

/**
 * Document-style layout for legal pages (privacy, terms, credit purchase terms).
 * Uses the same pastel band, pixel frame and footer as the other public pages.
 */
export function LegalPage({ content, lang }: { content: LegalContent; lang: Lang }) {
  const jp = lang === "jp";
  return (
    <div
      className="flex min-h-screen flex-col bg-bg text-foreground"
      lang={jp ? "ja" : "pt-BR"}
    >
      <SiteHeader lang={lang} />
      <section className="border-b-[3px] border-ink bg-sky">
        <div className="mx-auto max-w-4xl px-5 py-12 md:py-16">
          <Link
            to={jp ? "/" : "/ptbr"}
            className="mb-6 inline-block text-sm font-semibold underline underline-offset-4"
          >
            {jp ? "← ホームに戻る" : "← Voltar ao início"}
          </Link>
          <Reveal variant="fade">
            <SectionLabel n={content.sectionCode}>{content.sectionLabel}</SectionLabel>
          </Reveal>
          <Reveal delay={80} variant="fade-up">
            <h1 className="mt-4 font-display text-3xl leading-tight sm:text-4xl md:text-6xl">{content.title}</h1>
            <p className="mt-4 flex flex-wrap items-center gap-x-1 font-mono-alt text-xs text-muted">
              <span className="whitespace-nowrap">{content.updatedLabel}:</span>
              <span className="whitespace-nowrap">{content.updatedAt}</span>
            </p>
          </Reveal>
        </div>
      </section>

      <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-10 md:py-14">
        <div className="card-hair px-shadow p-5 sm:p-7 md:p-10">
          {content.intro.length > 0 && (
            <div className="space-y-4">
              {content.intro.map((b, i) => (
                <Block key={i} b={b} />
              ))}
            </div>
          )}

          <div className="mt-10 space-y-10">
            {content.sections.map((s) => (
              <section key={s.heading}>
                <h2 className="flex items-start gap-2.5 font-display text-xl text-foreground md:text-2xl">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 inline-block h-3 w-3 flex-none border-2 border-ink bg-lav"
                  />
                  <span>{s.heading}</span>
                </h2>
                <div className="mt-3 space-y-4">
                  {s.blocks.map((b, i) => (
                    <Block key={i} b={b} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}
