import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Reveal } from "@/components/fx/reveal";
import type { FaqAnswer, LandingContent } from "./landing-content";
import { LoopVideo } from "./loop-video";
import {
  CtaBackdrop,
  PixelCheck,
  PixelIcon,
  type PixelIconName,
} from "./pixel-art";

const FEATURE_ICONS: PixelIconName[] = ["teacher", "talk", "progress", "heart", "pad", "bolt"];
const PRICING_ICONS: PixelIconName[] = ["coin", "coins", "chest"];
const GAME_VIDEOS: Record<string, { webm: string; mp4: string; poster: string }> = {
  Minecraft: {
    webm: "/videos/minecraft-loop.webm",
    mp4: "/videos/minecraft-loop.mp4",
    poster: "/videos/minecraft-poster.webp",
  },
  Fortnite: {
    webm: "/videos/fortnite-loop.webm",
    mp4: "/videos/fortnite-loop.mp4",
    poster: "/videos/fortnite-poster.webp",
  },
};

export function LandingPage({ content, lang }: { content: LandingContent; lang: "pt" | "jp" }) {
  return (
    <div className="min-h-screen bg-bg text-foreground" lang={content.htmlLang}>
      <SiteHeader lang={lang} />
      <Hero content={content} />
      <Metodo content={content} />
      <Features content={content} />
      <Fluxo content={content} />
      <Games content={content} />
      <Sobre content={content} />
      <Pricing content={content} />
      <Requisitos content={content} />
      <Gratis content={content} />
      <CTA content={content} />
      <FAQ content={content} />
      <div className="[&>footer]:border-t-0">
        <SiteFooter lang={lang} />
      </div>
    </div>
  );
}

function SectionTitle({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="max-w-3xl">
      <h2 className="font-display text-3xl leading-tight md:text-5xl">{children}</h2>
      {sub && <p className="mt-3 text-base text-muted md:text-lg">{sub}</p>}
    </div>
  );
}

function PicturePlaceholder({
  number,
  label,
  large,
  className,
}: {
  number: string;
  label?: string;
  large?: boolean;
  className: string;
}) {
  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label}
      className={`flex items-center justify-center bg-[#e8f5fd] text-center ${className}`}
    >
      <span className={`font-display ${large ? "text-lg md:text-2xl" : "text-base md:text-lg"}`}>
        (NEED A PICTURE HERE {number})
      </span>
    </div>
  );
}

function Hero({ content }: { content: LandingContent }) {
  const { hero, signupPath } = content;
  return (
    <section id="hero" className="relative overflow-hidden bg-sky">
      {/* Mobile: foto de fundo atrás do texto do hero */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 md:hidden">
        <img
          src="/1kids.webp"
          alt=""
          width={1280}
          height={720}
          className="ss-hero-bg h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(207,234,251,0.78)_0%,rgba(214,239,252,0.68)_45%,rgba(207,234,251,0.86)_100%)]" />
      </div>
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 md:grid-cols-[1.05fr_0.95fr] md:py-20">
        <div>
          <h1 className="font-display text-[2.75rem] leading-[1.15] md:text-7xl">
            {hero.titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-5 max-w-xl text-xl leading-relaxed md:text-2xl">{hero.lead}</p>
          <div className="mt-6 grid max-w-xl grid-cols-3 gap-2">
            {hero.stats.map((s) => (
              <div key={s.v} className="border-[3px] border-ink bg-white p-2 text-center">
                <div className="font-display text-xl md:text-2xl">{s.v}</div>
                <div className="text-balance text-xs leading-snug text-muted">{s.l}</div>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link to={signupPath} className="btn-primary px-7 py-3.5 text-lg">
              {hero.ctaPrimary}
            </Link>
          </div>
          <p className="mt-4 max-w-xl text-sm leading-relaxed">
            {hero.noCard} {hero.requirementsNote}{" "}
            <a href="#requirements" className="whitespace-nowrap font-bold underline underline-offset-4">
              {hero.requirementsLink}
            </a>
          </p>
        </div>
        <div className="px-shadow hidden aspect-video overflow-hidden border-[3px] border-ink bg-[#e8f5fd] md:block">
          <img
            src="/1kids.webp"
            alt={hero.heroPhotoAlt}
            width={1280}
            height={720}
            className="block h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function Metodo({ content }: { content: LandingContent }) {
  const { metodo } = content;
  return (
    <section id="method" className="bg-[linear-gradient(to_bottom,var(--sky)_0,var(--mint)_2.5rem)]">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-20">
        <Reveal className="order-2 md:order-1">
          <div className="px-shadow border-[3px] border-ink bg-[#e8f5fd]">
            <img
              src="/hero-controllers.webp"
              alt={content.hero.imageAlt}
              width={1152}
              height={864}
              className="block h-auto w-full"
            />
          </div>
        </Reveal>
        <Reveal delay={80} className="order-1 md:order-2">
          <h2 className="font-display text-3xl md:text-5xl">{metodo.title}</h2>
          <p className="mt-4 font-display text-xl md:text-2xl">{metodo.headline}</p>
          <div className="mt-5 space-y-4 text-base leading-relaxed md:text-lg">
            {metodo.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Features({ content }: { content: LandingContent }) {
  const { features } = content;
  return (
    <section id="features" className="bg-[linear-gradient(to_bottom,var(--mint)_0,var(--bg)_2.5rem)]">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <Reveal>
          <SectionTitle sub={features.intro}>{features.title}</SectionTitle>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.items.map((f, i) => (
            <Reveal key={f.t} delay={i * 60}>
              <div className="card-hair card-lift flex h-full gap-4 p-5">
                <div className="flex h-14 w-14 flex-none items-center justify-center border-[3px] border-ink bg-mint">
                  <PixelIcon name={FEATURE_ICONS[i % FEATURE_ICONS.length]} size={34} />
                </div>
                <div>
                  <h3 className="font-display text-lg leading-snug">{f.t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{f.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Fluxo({ content }: { content: LandingContent }) {
  const { fluxo } = content;
  return (
    <section id="flow" className="bg-[linear-gradient(to_bottom,var(--bg)_0,var(--lav)_2.5rem)]">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <Reveal>
          <SectionTitle sub={fluxo.intro}>{fluxo.title}</SectionTitle>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {fluxo.items.map((it, i) => (
            <Reveal key={it.t} delay={i * 80}>
              <div className="card-hair flex h-full flex-col overflow-hidden">
                <div className="flex-1 p-5">
                  <h3 className="font-display text-xl">{it.t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{it.d}</p>
                </div>
                <PicturePlaceholder
                  number={String(i + 2).padStart(2, "0")}
                  className="aspect-[4/3] border-t-[3px] border-ink px-3"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Games({ content }: { content: LandingContent }) {
  const { games } = content;
  return (
    <section id="games" className="bg-[linear-gradient(to_bottom,var(--lav)_0,var(--sky)_2.5rem)]">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <Reveal>
          <SectionTitle sub={games.intro}>{games.title}</SectionTitle>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {games.items.map((g, i) => {
            const video = GAME_VIDEOS[g.name];
            return (
              <Reveal key={g.name} delay={i * 100}>
                <div className="card-hair h-full p-4">
                  <h3
                    className={`mb-3 text-center text-ink ${
                      g.name === "Minecraft"
                        ? "font-game-minecraft text-2xl leading-[1.5] md:text-[1.75rem]"
                        : "font-game-fortnite text-3xl uppercase md:text-4xl"
                    }`}
                  >
                    {g.name}
                  </h3>
                  <div className="border-[3px] border-ink bg-white">
                    <div
                      className={`flex items-center gap-1.5 border-b-[3px] border-ink px-2.5 py-1.5 ${
                        i % 2 === 0 ? "bg-mint" : "bg-lav"
                      }`}
                    >
                      <span className="h-2.5 w-2.5 border-2 border-ink bg-magenta" />
                      <span className="h-2.5 w-2.5 border-2 border-ink bg-[#ffd966]" />
                      <span className="h-2.5 w-2.5 border-2 border-ink bg-success" />
                    </div>
                    <div className="relative aspect-[1260/926] overflow-hidden bg-sky">
                      {video ? <LoopVideo {...video} /> : null}
                    </div>
                  </div>
                  <p className="mt-4 text-sm font-bold text-violet">{g.tag}</p>
                  <p className="mt-2 text-base leading-relaxed">{g.d}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Sobre({ content }: { content: LandingContent }) {
  const { sobre } = content;
  return (
    <section id="about" className="bg-[linear-gradient(to_bottom,var(--sky)_0,var(--bg)_2.5rem)]">
      <div className="mx-auto max-w-5xl px-5 py-16 md:py-20">
        <Reveal>
          <h2 className="font-display text-3xl md:text-5xl">{sobre.title}</h2>
        </Reveal>
        <div className="card-hair mt-8 grid overflow-hidden md:grid-cols-[260px_1fr]">
          {sobre.photoSrc ? (
            <img
              src={sobre.photoSrc}
              alt={sobre.photoLabel}
              className="h-56 w-full border-b-[3px] border-ink object-cover md:h-full md:border-b-0 md:border-r-[3px]"
            />
          ) : (
            <PicturePlaceholder
              number="05"
              label={sobre.photoLabel}
              className="aspect-[4/3] w-full border-b-[3px] border-ink px-3 md:aspect-auto md:h-full md:border-b-0 md:border-r-[3px]"
            />
          )}
          <div className="p-5 md:p-8">
            <div className="font-display text-2xl">{sobre.name}</div>
            <div className="text-sm font-bold text-violet">{sobre.role}</div>
            <div className="mt-4 space-y-3 text-base leading-relaxed">
              {sobre.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pricing({ content }: { content: LandingContent }) {
  const { pricing, signupPath } = content;
  return (
    <section id="pricing" className="bg-[linear-gradient(to_bottom,var(--bg)_0,var(--lav)_2.5rem)]">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <Reveal>
          <SectionTitle sub={pricing.intro}>{pricing.title}</SectionTitle>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {pricing.tiers.map((p, i) => (
            <Reveal key={p.name} delay={i * 100}>
              <div className="card-hair relative flex h-full flex-col p-6">
                {p.featured && (
                  <div className="absolute -top-4 left-4 border-[3px] border-ink bg-mint px-3 py-0.5 text-xs font-black">
                    {pricing.popularBadge}
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <div
                    className={`relative flex h-12 w-12 flex-none items-center justify-center border-[3px] border-ink ${
                      p.featured ? "bg-mint" : "bg-sky"
                    }`}
                  >
                    <PixelIcon name={PRICING_ICONS[i % PRICING_ICONS.length]} size={34} />
                    {p.featured && (
                      <>
                        <PixelIcon
                          name="sparkle"
                          size={14}
                          className="absolute -right-2 -top-2"
                        />
                        <PixelIcon
                          name="sparkle"
                          size={10}
                          className="absolute -bottom-1.5 -left-1.5"
                        />
                      </>
                    )}
                  </div>
                  <div className="font-display text-xl">{p.name}</div>
                </div>
                <div className="mt-4 font-display text-4xl">{p.price}</div>
                <div className="mt-1 text-sm">
                  <span className="font-bold text-success">{p.per}</span>
                  {p.save && <span className="ml-2 font-bold text-violet">{p.save}</span>}
                </div>
                <ul className="mt-5 flex-1 space-y-2 text-sm">
                  {p.features.map((it) => (
                    <li key={it} className="flex items-start gap-2 border-b-2 border-dotted border-border pb-2">
                      <PixelCheck size={14} className="mt-1 flex-none" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
                <Link to={signupPath} className={`mt-6 w-full ${p.featured ? "btn-primary" : "btn-outline"}`}>
                  {pricing.buyCta}
                </Link>
                <div className="mt-3 text-center text-xs text-muted">{p.footer}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Requisitos({ content }: { content: LandingContent }) {
  const { requisitos, hero, signupPath } = content;
  return (
    <section id="requirements" className="bg-[linear-gradient(to_bottom,var(--lav)_0,var(--bg)_2.5rem)]">
      <div className="mx-auto max-w-4xl px-5 py-16 md:py-20">
        <Reveal>
          <h2 className="font-display text-3xl md:text-5xl">{requisitos.title}</h2>
        </Reveal>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {requisitos.items.map((it) => (
            <div key={it.t} className="card-hair flex items-center gap-3 p-4">
              <PixelIcon name="check" size={30} className="flex-none" />
              <div>
                <div className="font-display text-base leading-snug">{it.t}</div>
                <div className="text-sm text-muted">{it.o}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-col items-center gap-4 text-center">
          <p className="text-base">
            {requisitos.ctaLine1} <span className="font-bold">{requisitos.ctaLine2}</span>
          </p>
          <Link to={signupPath} className="btn-primary ss-btn-pulse">
            {hero.ctaPrimary}
          </Link>
        </div>
      </div>
    </section>
  );
}

function Gratis({ content }: { content: LandingContent }) {
  const { gratis } = content;
  return (
    <section id="how" className="bg-[linear-gradient(to_bottom,var(--bg)_0,var(--mint)_2.5rem)]">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <Reveal>
          <SectionTitle sub={gratis.banner}>{gratis.title}</SectionTitle>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {gratis.steps.map((s, i) => (
            <Reveal key={s.t} delay={i * 80}>
              <div className="card-hair h-full p-5">
                <div className="inline-flex h-14 w-16 items-center justify-center border-[3px] border-ink bg-lav text-center font-display text-sm leading-tight">
                  {gratis.stepWord}
                  <br />
                  {i + 1}
                </div>
                <h3 className="mt-3 font-display text-lg">{s.t}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA({ content }: { content: LandingContent }) {
  const { cta, signupPath } = content;
  return (
    <section id="cta" className="bg-[linear-gradient(to_bottom,var(--mint)_0,var(--sky)_2.5rem)]">
      <div className="mx-auto max-w-3xl px-5 pt-16 text-center md:pt-20">
        <Reveal>
          <h2 className="font-display text-4xl leading-tight md:text-6xl">{cta.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed md:text-lg">{cta.lead}</p>
          <div className="mt-8">
            <Link to={signupPath} className="btn-primary px-8 py-4 text-lg">
              {cta.button}
            </Link>
          </div>
          <p className="mt-3 text-sm text-muted">{cta.caption}</p>
        </Reveal>
        <div className="relative mt-6">
          <CtaBackdrop className="ss-cta-mask pointer-events-none absolute inset-0 h-full w-full" />
          <div className="relative flex items-end justify-center gap-4 pb-8 sm:gap-8 sm:pb-10 md:pb-12">
            <img
              src="/leftplayer.png"
              alt=""
              width={531}
              height={568}
              draggable={false}
              className="ss-cta-pulse h-44 w-auto select-none sm:h-56 md:h-64"
            />
            <img
              src="/rightplayer.png"
              alt=""
              width={466}
              height={587}
              draggable={false}
              className="ss-cta-pulse ss-cta-pulse--alt h-44 w-auto select-none sm:h-56 md:h-64"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ({ content }: { content: LandingContent }) {
  const { faq } = content;
  const [open, setOpen] = useState<string | null>("0-0");
  const [openCats, setOpenCats] = useState<number[]>([]);
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const categories = faq.categories
    .map((cat, ci) => ({
      cat,
      ci,
      items: q
        ? cat.items.filter(
            (f) => f.q.toLowerCase().includes(q) || answerToText(f.a).toLowerCase().includes(q),
          )
        : cat.items,
    }))
    .filter((c) => c.items.length > 0);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.categories.flatMap((cat) =>
      cat.items.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: answerToText(f.a) },
      })),
    ),
  };

  return (
    <section id="faq" className="bg-[linear-gradient(to_bottom,var(--sky)_0,var(--bg)_2.5rem)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-4xl px-5 py-16 md:py-20">
        <Reveal>
          <h2 className="font-display text-3xl md:text-5xl">{faq.label}</h2>
          <p className="mt-3 text-base text-muted md:text-lg">{faq.intro}</p>
        </Reveal>
        <div className="mt-6">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={faq.searchPlaceholder}
            aria-label={faq.searchPlaceholder}
            className="focus-ring w-full border-[3px] border-ink bg-white px-4 py-3 text-base text-foreground placeholder:text-muted"
          />
        </div>
        {categories.length === 0 && <p className="mt-8 text-sm text-muted">{faq.noResults}</p>}
        <div className="mt-10 space-y-6">
          {categories.map(({ cat, ci, items }) => {
            const catOpen = q.length > 0 || openCats.includes(ci);
            return (
              <div key={cat.title}>
                <button
                  type="button"
                  onClick={() =>
                    setOpenCats((prev) => (prev.includes(ci) ? prev.filter((x) => x !== ci) : [...prev, ci]))
                  }
                  aria-expanded={catOpen}
                  className="focus-ring flex w-full items-center justify-between gap-4 border-[3px] border-ink bg-lav px-4 py-3 text-left"
                >
                  <h3 className="font-display text-lg md:text-xl">{cat.title}</h3>
                  <span className={`font-display text-2xl transition-transform duration-200 ${catOpen ? "rotate-45" : ""}`}>+</span>
                </button>
                <div
                  className="grid transition-[grid-template-rows] duration-300"
                  style={{ gridTemplateRows: catOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <div className="mt-3 space-y-2">
                      {items.map((f, i) => {
                        const key = `${ci}-${i}`;
                        const isOpen = open === key;
                        return (
                          <div key={f.q} className="card-hair overflow-hidden">
                            <button
                              type="button"
                              onClick={() => setOpen(isOpen ? null : key)}
                              aria-expanded={isOpen}
                              className="focus-ring flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                            >
                              <span className="text-balance font-display text-base">
                                <Highlighted text={f.q} query={q} />
                              </span>
                              <span className={`font-display text-xl transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}>+</span>
                            </button>
                            <div
                              className="grid transition-[grid-template-rows] duration-300"
                              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                            >
                              <div className="overflow-hidden">
                                <div className="text-pretty px-5 pb-4 text-sm leading-relaxed text-muted">
                                  <FaqAnswerText answer={f.a} query={q} />
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function answerToText(answer: FaqAnswer): string {
  if (typeof answer === "string") return answer;
  return answer.map((p) => (typeof p === "string" ? p : p.text)).join("");
}

function Highlighted({ text, query }: { text: string; query: string }) {
  const term = query.trim();
  if (!term) return <>{text}</>;
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "gi"));
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === term.toLowerCase() ? (
          <mark key={i} className="bg-lav px-0.5 text-ink">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

function FaqAnswerText({ answer, query = "" }: { answer: FaqAnswer; query?: string }) {
  if (typeof answer === "string") return <Highlighted text={answer} query={query} />;
  return (
    <>
      {answer.map((part, i) =>
        typeof part === "string" ? (
          <span key={i}>
            <Highlighted text={part} query={query} />
          </span>
        ) : (
          <Link
            key={i}
            to={part.to}
            className="inline-block whitespace-nowrap font-bold text-cyan underline underline-offset-4"
          >
            <Highlighted text={part.text} query={query} />
          </Link>
        ),
      )}
    </>
  );
}
