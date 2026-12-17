import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { SectionLabel } from "@/components/fx/section-label";
import { Reveal } from "@/components/fx/reveal";
import { BracketFrame } from "@/components/fx/bracket-frame";
import type { ContactContent, Lang } from "@/lib/i18n";

export function ContactPage({ content, lang }: { content: ContactContent; lang: Lang }) {
  const [sent, setSent] = useState(false);
  const [w1, w2, w3, w4] = content.titleParts;

  return (
    <div className="min-h-screen bg-bg text-foreground" lang={lang === "jp" ? "ja" : "pt-BR"}>
      <SiteHeader lang={lang} />
      <section className="relative overflow-hidden border-b-[3px] border-ink bg-sky">
        <div className="relative mx-auto max-w-5xl px-5 py-16 md:py-24">
          <Link
            to={lang === "jp" ? "/" : "/ptbr"}
            className="mb-6 inline-block text-sm font-semibold underline underline-offset-4"
          >
            {lang === "jp" ? "← ホームに戻る" : "← Voltar ao início"}
          </Link>
          <Reveal variant="fade">
            <SectionLabel n={content.sectionCode}>{content.sectionLabel}</SectionLabel>
          </Reveal>
          <Reveal delay={80} variant="clip">
            <h1 className="mt-4 font-display text-4xl leading-[1.05] md:text-6xl">
              <span className="inline-block whitespace-nowrap">{w1}</span>{" "}
              <span className="inline-block whitespace-nowrap text-cyan">{w2}</span>{" "}
              <span className="inline-block whitespace-nowrap text-violet">
                {w3}
                {w4}
              </span>
            </h1>
          </Reveal>
          <Reveal delay={140} variant="fade-up">
            <p className="mt-6 max-w-xl text-soft">{content.lead}</p>
          </Reveal>

          <div className="mt-12 grid gap-8 md:grid-cols-[1fr_320px]">
            <Reveal delay={160} variant="slide-left">
              <BracketFrame className="p-6">
                {(
                  <form
                    className="space-y-4"
                    onSubmit={(e) => {
                      e.preventDefault();
                      // No server sends the message yet: open the visitor's e-mail app
                      // with everything filled in. (To be replaced when e-mail sending exists.)
                      const f = new FormData(e.currentTarget);
                      const name = String(f.get("name") ?? "");
                      const email = String(f.get("email") ?? "");
                      const subject = String(f.get("subject") ?? "").trim() || "SpeakSquad";
                      const message = String(f.get("message") ?? "");
                      const body = `${message}\n\n--\n${name}\n${email}`;
                      window.location.href = `mailto:contact@speaksquad.co?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                      setSent(true);
                    }}
                  >
                    <label className="block">
                      <span className="font-mono-alt text-xs uppercase tracking-widest text-muted">
                        {content.fields.name}
                      </span>
                      <input
                        required
                        className="mt-2 w-full rounded-[4px] border border-hair bg-bg2 px-3 py-2 font-mono-alt text-sm text-foreground outline-none focus:border-cyan"
                        name="name"
                        placeholder={content.fields.namePlaceholder}
                      />
                    </label>
                    <label className="block">
                      <span className="font-mono-alt text-xs uppercase tracking-widest text-muted">
                        {content.fields.email}
                      </span>
                      <input
                        type="email"
                        required
                        className="mt-2 w-full rounded-[4px] border border-hair bg-bg2 px-3 py-2 font-mono-alt text-sm text-foreground outline-none focus:border-cyan"
                        name="email"
                        placeholder={content.fields.emailPlaceholder}
                      />
                    </label>
                    <label className="block">
                      <span className="font-mono-alt text-xs uppercase tracking-widest text-muted">
                        {content.fields.subject}
                      </span>
                      <input
                        className="mt-2 w-full rounded-[4px] border border-hair bg-bg2 px-3 py-2 font-mono-alt text-sm text-foreground outline-none focus:border-cyan"
                        name="subject"
                        placeholder={content.fields.subjectPlaceholder}
                      />
                    </label>
                    <label className="block">
                      <span className="font-mono-alt text-xs uppercase tracking-widest text-muted">
                        {content.fields.message}
                      </span>
                      <textarea
                        required
                        rows={6}
                        className="mt-2 w-full resize-y rounded-[4px] border border-hair bg-bg2 px-3 py-2 font-mono-alt text-sm text-foreground outline-none focus:border-cyan"
                        name="message"
                        placeholder={content.fields.messagePlaceholder}
                      />
                    </label>
                    <button type="submit" className="btn-primary w-full justify-center">
                      {content.submit}
                    </button>
                  </form>
                )}
              </BracketFrame>
            </Reveal>

            <Reveal delay={220} variant="slide-right">
              <div className="space-y-6 font-mono-alt text-sm">
                <div className="card-hair p-5">
                  <div className="text-xs uppercase tracking-widest text-violet">{content.info.emailLabel}</div>
                  <div className="mt-2 break-all text-soft">contact@speaksquad.co</div>
                </div>
                <div className="card-hair p-5">
                  <div className="text-xs uppercase tracking-widest text-violet">{content.info.hoursLabel}</div>
                  <div className="mt-2 text-soft">{content.info.hoursValue}</div>
                </div>
                <div className="card-hair p-5">
                  <div className="text-xs uppercase tracking-widest text-violet">{content.info.baseLabel}</div>
                  <div className="mt-2 text-soft">{content.info.baseValue}</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      {sent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-bg/80 p-5 backdrop-blur-sm">
          <BracketFrame className="w-full max-w-md bg-bg2 p-8 text-center">
            <div className="font-display text-2xl text-cyan">{content.sentTitle}</div>
            <p className="mt-4 text-sm text-soft">{content.sentNote}</p>
            <Link
              to={lang === "jp" ? "/" : "/ptbr"}
              className="btn-primary mt-8 w-full justify-center"
            >
              {content.sentHome}
            </Link>
          </BracketFrame>
        </div>
      )}
      <SiteFooter lang={lang} />
    </div>
  );
}
