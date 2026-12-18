import { Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/layout/app-shell";
import { Reveal } from "@/components/fx/reveal";
import { Spinner } from "@/components/ui/spinner";
import type { DashboardContent, Lang } from "@/lib/i18n";
import { getMyOverview, getSuggestedSlots, type SuggestedSlot } from "@/lib/booking.functions";
import { PENDING_KEY, type PendingBooking } from "@/components/pages/schedule-page";
import { trackLoadError, trackLoadStart, trackLoadSuccess } from "@/lib/telemetry";

function formatDateTime(iso: string, lang: Lang) {
  const d = new Date(iso);
  const locale = lang === "jp" ? "ja-JP" : "pt-BR";
  const date = d.toLocaleDateString(locale, {
    weekday: "short",
    day: "2-digit",
    month: "short",
    timeZone: "Asia/Tokyo",
  });
  const time = d.toLocaleTimeString(locale, {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Tokyo",
  });
  return { date, time };
}

const CARD = "card-hair flex h-full flex-col p-5";
const CARD_TITLE = "mt-2 font-display text-2xl";
const CARD_ACTION = "mt-auto pt-5";

export function DashboardPage({ content, lang }: { content: DashboardContent; lang: Lang }) {
  const p = (path: string) => (lang === "jp" ? path : `/ptbr${path}`);
  const navigate = useNavigate();
  const { data, isLoading } = useQuery({
    queryKey: ["dashboard-overview"],
    queryFn: async () => {
      const startedAt = trackLoadStart("student-dashboard");
      try {
        const result = await getMyOverview();
        trackLoadSuccess("student-dashboard", startedAt);
        return result;
      } catch (e) {
        trackLoadError("student-dashboard", e, { source: "getMyOverview", lang }, startedAt);
        throw e;
      }
    },
  });
  const suggestions = useQuery({
    queryKey: ["suggested-slots"],
    queryFn: () => getSuggestedSlots(),
  });

  const available = data?.available ?? 0;
  const totalCompleted = data?.totalCompleted ?? 0;
  const next = data?.nextLesson ?? null;
  const nextFmt = next ? formatDateTime(next.scheduled_at, lang) : null;
  const lowCredits = !isLoading && available <= 1;
  const suggested = suggestions.data?.slots ?? [];

  function pickSlot(slot: SuggestedSlot) {
    sessionStorage.setItem(
      PENDING_KEY,
      JSON.stringify({ slot, mode: "minecraft" } satisfies PendingBooking),
    );
    navigate({ to: p("/schedule") });
  }

  return (
    <AppShell lang={lang} title={content.title} subtitle={content.subtitle} credits={available}>
      <div className="grid gap-4 md:grid-cols-3">
        {/* Next lesson card */}
        <Reveal className="h-full">
          <div className={CARD}>
            <div className="section-label">{content.nextLessonLabel}</div>
            {next && nextFmt ? (
              <>
                <div className={CARD_TITLE}>{nextFmt.date}</div>
                <div className="font-mono-alt text-sm text-cyan">{nextFmt.time}</div>
                <div className={CARD_ACTION}>
                  <Link to={p(`/lessons/${next.id}`)} className="btn-primary w-full">
                    {content.viewLessonDetailsCta}
                  </Link>
                </div>
              </>
            ) : (
              <>
                <div className={CARD_TITLE}>{content.noNextLessonTitle}</div>
                <p className="mt-1 text-sm text-muted">{content.noNextLessonLead}</p>
                <div className={CARD_ACTION}>
                  <Link to={p("/schedule")} className="btn-primary w-full">
                    {content.scheduleFromEmptyCta}
                  </Link>
                </div>
              </>
            )}
          </div>
        </Reveal>

        {/* Total completed card */}
        <Reveal delay={80} className="h-full">
          <div className={CARD}>
            <div className="section-label">{content.totalLabel}</div>
            <div className={`${CARD_TITLE} text-4xl`}>{isLoading ? "—" : totalCompleted}</div>
            <div className={CARD_ACTION}>
              <Link to={p("/lessons")} className="btn-primary w-full">
                {content.history}
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Credits card */}
        <Reveal delay={160} className="h-full">
          <div
            className={`${CARD} ${
              lowCredits
                ? "border-[color:var(--magenta)] shadow-[4px_4px_0_var(--magenta)]"
                : ""
            }`}
          >
            <div className="section-label">{content.creditsLabel}</div>
            <div className="mt-2 flex flex-wrap items-baseline gap-2">
              <span
                className={`font-display text-4xl ${lowCredits ? "text-magenta" : "text-cyan"}`}
              >
                {isLoading ? "—" : available}
              </span>
              {lowCredits && <span className="badge-pulse">{content.lowCreditsAlert}</span>}
            </div>
            <div className={CARD_ACTION}>
              <Link
                to={p("/credits")}
                className="btn-primary w-full !bg-[#9adbc0] hover:!bg-[#8ad3b5]"
              >
                {content.buyCreditsCta}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Suggested slots card */}
      <Reveal delay={200}>
        <div
          className="card-hair mt-8 p-5 md:p-6"
          role="region"
          aria-labelledby="suggested-slots-title"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <div className="section-label">{content.nextStepCode}</div>
              <h2 id="suggested-slots-title" className="mt-2 font-display text-2xl">{content.nextStepTitle}</h2>
              <p className="mt-1 text-sm text-muted">
                {suggestions.data?.pattern ? content.nextStepLead : content.nextStepLeadNew}
              </p>
            </div>
            <Link
              to={p("/schedule")}
              className="btn-primary w-full shrink-0 md:mt-1 md:w-auto"
            >
              {content.scheduleCta}
            </Link>
          </div>

          {suggestions.isLoading ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-5 flex items-center gap-2 text-sm text-muted"
            >
              <Spinner className="h-5 w-5" />{" "}
              {lang === "jp" ? "読み込み中…" : "Carregando…"}
            </div>
          ) : suggested.length === 0 ? (
            <p className="mt-5 text-base text-muted">{content.noSuggestedSlots}</p>
          ) : (
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {suggested.map((slot) => {
                const fmt = formatDateTime(slot.starts_at, lang);
                const label =
                  lang === "jp"
                    ? `${fmt.date} ${fmt.time} を予約`
                    : `${fmt.date} ${fmt.time} — agendar aula`;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    aria-label={label}
                    onClick={() => pickSlot(slot)}
                    className="btn-primary w-full"
                  >
                    <span>
                      {fmt.date} · {fmt.time}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </Reveal>
    </AppShell>
  );
}
