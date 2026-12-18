import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/app-shell";
import { Reveal } from "@/components/fx/reveal";
import { Spinner } from "@/components/ui/spinner";
import type { Lang, ScheduleContent } from "@/lib/i18n";
import { getAvailableSlotsRange, bookLesson, getMyOverview, getMyProfile } from "@/lib/booking.functions";

function startOfWeekSunday(d: Date) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  x.setDate(x.getDate() - x.getDay());
  return x;
}
function addDays(d: Date, n: number) {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

type Slot = { id: string; starts_at: string; teacher_id: string };

export const PENDING_KEY = "speaksquad_pending_booking";
export type PendingBooking = { slot: Slot; mode: "minecraft" | "fortnite" };

export function SchedulePage({ content, lang }: { content: ScheduleContent; lang: Lang }) {
  const navigate = useNavigate();
  const today = useMemo(() => new Date(), []);
  const minWeekStart = useMemo(() => startOfWeekSunday(today), [today]);
  const [weekOffset, setWeekOffset] = useState(0);
  const weekStart = useMemo(() => addDays(minWeekStart, weekOffset * 7), [minWeekStart, weekOffset]);
  const weekEnd = useMemo(() => addDays(weekStart, 7), [weekStart]);
  const days = useMemo(() => Array.from({ length: 7 }, (_, i) => addDays(weekStart, i)), [weekStart]);

  const [slots, setSlots] = useState<Slot[]>([]);
  const [mode, setMode] = useState<"minecraft" | "fortnite">("minecraft");
  const [pickedSlot, setPickedSlot] = useState<Slot | null>(null);
  const [available, setAvailable] = useState<number>(0);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [needsProfile, setNeedsProfile] = useState(false);
  const [availableModes, setAvailableModes] = useState<Array<"minecraft" | "fortnite">>([
    "minecraft",
    "fortnite",
  ]);

  // Restore a booking interrupted by the profile checkpoint.
  useEffect(() => {
    const raw = sessionStorage.getItem(PENDING_KEY);
    if (!raw) return;
    sessionStorage.removeItem(PENDING_KEY);
    try {
      const pending = JSON.parse(raw) as PendingBooking;
      if (new Date(pending.slot.starts_at).getTime() < Date.now()) return;
      setMode(pending.mode);
      setPickedSlot(pending.slot);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    getMyOverview().then((o) => setAvailable(o.available)).catch(() => {});
  }, []);

  // Only offer the game mode(s) the student has actually filled a gamertag
  // for. If both or neither are filled, offer both (profile checkpoint on
  // booking already handles the "neither" case).
  useEffect(() => {
    getMyProfile()
      .then((p) => {
        if (!p) return;
        const modes: Array<"minecraft" | "fortnite"> = [];
        if (p.minecraft_gamertag) modes.push("minecraft");
        if (p.fortnite_nickname) modes.push("fortnite");
        if (modes.length === 0) return; // keep both, checkpoint will catch it
        setAvailableModes(modes);
        setMode((current) => (modes.includes(current) ? current : modes[0]));
      })
      .catch(() => {});
  }, []);

  const [slotsLoading, setSlotsLoading] = useState(true);

  useEffect(() => {
    setPickedSlot(null);
    setErr(null);
    setSlotsLoading(true);
    getAvailableSlotsRange({
      data: { from: weekStart.toISOString(), to: weekEnd.toISOString() },
    })
      .then((rows) => setSlots(rows as Slot[]))
      .catch((e) => setErr(e.message ?? String(e)))
      .finally(() => setSlotsLoading(false));
  }, [weekOffset]);

  // Hours actually offered this week, derived from the slots that came back
  // (not a fixed range) so the grid never shows a wall of empty rows.
  const hours = useMemo(() => {
    const set = new Set<number>();
    for (const s of slots) set.add(new Date(s.starts_at).getHours());
    return Array.from(set).sort((a, b) => a - b);
  }, [slots]);

  const slotsByDayHour = useMemo(() => {
    const map = new Map<string, Slot>();
    for (const s of slots) {
      const d = new Date(s.starts_at);
      map.set(`${d.toDateString()}_${d.getHours()}`, s);
    }
    return map;
  }, [slots]);

  // Mobile: one card per day, with the available times in that day.
  const slotsByDay = useMemo(() => {
    return days.map((d) =>
      slots
        .filter((s) => new Date(s.starts_at).toDateString() === d.toDateString())
        .sort((a, b) => new Date(a.starts_at).getTime() - new Date(b.starts_at).getTime()),
    );
  }, [days, slots]);

  const [bookedLessonId, setBookedLessonId] = useState<string | null>(null);
  const [slotTaken, setSlotTaken] = useState(false);

  async function confirmBooking() {
    if (!pickedSlot) return;
    setBusy(true);
    setErr(null);
    try {
      const res = await bookLesson({ data: { starts_at: pickedSlot.starts_at, mode } });
      setBookedLessonId(res.lessonId);
      // Remove the now-booked slot from the grid and refresh the credit
      // count, but keep the modal open to show the confirmation choice.
      setSlots((prev) => prev.filter((s) => s.id !== pickedSlot.id));
      getMyOverview().then((o) => setAvailable(o.available)).catch(() => {});
    } catch (e: any) {
      const msg = e?.message ?? String(e);
      if (String(msg).includes("PROFILE_INCOMPLETE")) {
        sessionStorage.setItem(
          PENDING_KEY,
          JSON.stringify({ slot: pickedSlot, mode } satisfies PendingBooking),
        );
        setNeedsProfile(true);
      } else if (String(msg).includes("Slot já reservado") || String(msg).includes("Slot indisponível")) {
        // Race with another student booking the same slot — this needs its
        // own screen, not the generic error line, since the slot itself is
        // now stale and the grid must be refreshed before retrying.
        setSlotTaken(true);
      } else {
        // Never show raw backend codes (e.g. NO_CREDITS_AVAILABLE) to the student.
        if (String(msg).includes("NO_CREDITS") || String(msg).includes("Sem créditos")) {
          setErr(m.noCredits);
        } else {
          setErr(m.genericError);
        }
        // The grid may be stale after a failed attempt; refresh it quietly.
        getAvailableSlotsRange({
          data: { from: weekStart.toISOString(), to: weekEnd.toISOString() },
        })
          .then((rows) => setSlots(rows as Slot[]))
          .catch(() => {});
        getMyOverview().then((o) => setAvailable(o.available)).catch(() => {});
      }
    } finally {
      setBusy(false);
    }
  }

  function pickAnotherTime() {
    setPickedSlot(null);
    setSlotTaken(false);
    setErr(null);
    setSlotsLoading(true);
    getAvailableSlotsRange({
      data: { from: weekStart.toISOString(), to: weekEnd.toISOString() },
    })
      .then((rows) => setSlots(rows as Slot[]))
      .catch((e) => setErr(e.message ?? String(e)))
      .finally(() => setSlotsLoading(false));
  }

  function bookAnother() {
    setPickedSlot(null);
    setBookedLessonId(null);
    setErr(null);
    setSlotsLoading(true);
    getAvailableSlotsRange({
      data: { from: weekStart.toISOString(), to: weekEnd.toISOString() },
    })
      .then((rows) => setSlots(rows as Slot[]))
      .catch((e) => setErr(e.message ?? String(e)))
      .finally(() => setSlotsLoading(false));
  }

  const locale = lang === "jp" ? "ja-JP" : "pt-BR";
  const rangeLabel = `${weekStart.toLocaleDateString(locale, { day: "2-digit", month: "short" })} – ${addDays(weekEnd, -1).toLocaleDateString(locale, { day: "2-digit", month: "short" })}`;

  const modalCopy = {
    pt: {
      title: "Confirmar agendamento",
      p1: "Você está reservando 1 crédito para esta aula.",
      p2: "Política: cancelamento com 6 horas ou mais de antecedência devolve o crédito. Após esse prazo ou no-show, o crédito é consumido. Se o professor cancelar, o crédito volta e ganha 30 dias extras de validade.",
      confirm: "Reservar aula",
      cancel: "Voltar",
      successTitle: "Tudo certo!",
      successBody: "Você pode acessar a aula pela sua dashboard ou pelo link que enviamos por email.",
      successCredits: (n: number) => n === 1 ? `Você tem 1 crédito restante.` : `Você tem ${n} créditos restantes.`,
      bookAnother: "Reservar outra aula",
      viewLesson: "Ver aula agendada",
      slotTakenTitle: "Sinto muito!",
      slotTakenBody: "Esse horário acabou de ser reservado por outro aluno. Poderia escolher outro horário.",
      pickAnother: "Escolher outro horário",
      noCredits: "Você não tem créditos disponíveis. Compre créditos para reservar esta aula.",
      genericError: "Não foi possível reservar agora. Tente novamente em instantes.",
    },
    jp: {
      title: "予約を確定",
      p1: "このレッスンに1クレジットを使用します。",
      p2: "ポリシー: 6時間前までのキャンセルはクレジット返却。それ以降または無断欠席は消費されます。講師都合の場合は常に返却され、有効期限が30日延長されます。",
      confirm: "予約する",
      cancel: "戻る",
      successTitle: "予約完了！",
      successBody: "レッスンにはダッシュボード、またはお送りしたメールのリンクからアクセスできます。",
      successCredits: (n: number) => `残りクレジット: ${n}`,
      bookAnother: "他のレッスンを予約する",
      viewLesson: "予約したレッスンを見る",
      slotTakenTitle: "申し訳ございません",
      slotTakenBody: "その時間枠はちょうど他の生徒が予約しました。別の時間をお選びください。",
      pickAnother: "他の時間を選ぶ",
      noCredits: "利用できるクレジットがありません。クレジットをご購入のうえ、もう一度お試しください。",
      genericError: "ただいま予約できませんでした。しばらくしてからもう一度お試しください。",
    },
  } as const;
  const m = modalCopy[lang];

  const profileCopy = {
    pt: {
      title: "Complete seu perfil",
      body: "Para agendar, precisamos da data de nascimento e do seu nome de jogador no jogo escolhido. Leva menos de um minuto — depois você volta e confirma este mesmo horário.",
      go: "Completar perfil",
      cancel: "Agora não",
    },
    jp: {
      title: "プロフィールを完成させてください",
      body: "予約には生年月日と選択したゲームのゲーマータグが必要です。1分もかかりません。入力後、この時間枠に戻って確定できます。",
      go: "プロフィールを入力",
      cancel: "あとで",
    },
  } as const;
  const pc = profileCopy[lang];
  const completeProfileTo = lang === "jp" ? "/complete-profile" : "/ptbr/complete-profile";

  return (
    <AppShell lang={lang} title={content.title} subtitle={content.subtitle} credits={available}>
      <Reveal>
        <div className="card-hair p-5">
          <div className="grid grid-cols-2 items-center gap-2 sm:flex sm:justify-between sm:gap-3">
            <button
              className="btn-outline whitespace-nowrap !py-1 text-xs"
              disabled={weekOffset <= 0}
              onClick={() => setWeekOffset((w) => Math.max(0, w - 1))}
            >
              ← {lang === "jp" ? "前週" : "Semana anterior"}
            </button>
            <div className="section-label order-last col-span-2 !text-center sm:order-none sm:col-span-1">
              {rangeLabel}
            </div>
            <button
              className="btn-outline whitespace-nowrap !py-1 text-xs"
              disabled={weekOffset >= 13}
              onClick={() => setWeekOffset((w) => Math.min(13, w + 1))}
            >
              {lang === "jp" ? "次週" : "Próxima semana"} →
            </button>
          </div>
        </div>
      </Reveal>

      {availableModes.length > 1 && (
        <Reveal delay={80}>
          <div className="card-hair mt-6 p-5">
            <div className="section-label">{content.modeLabel}</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {availableModes.map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setMode(k)}
                  className={`rounded-[4px] border px-3 py-2 font-mono-alt text-xs transition-colors ${
                    mode === k
                      ? "border-[color:var(--cyan)] bg-[color:var(--bg3)] text-cyan"
                      : "border-hair text-muted hover:text-foreground"
                  }`}
                >
                  {content.modes[k]}
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      )}

      <Reveal delay={160}>
        <div className="card-hair mt-6 p-5">
          <div className="section-label">{content.slotsLabel}</div>
          {slotsLoading ? (
            <div className="mt-6 flex items-center justify-center gap-2 py-8 font-mono-alt text-sm text-muted">
              <Spinner className="h-5 w-5" /> {lang === "jp" ? "読み込み中…" : "Carregando…"}
            </div>
          ) : hours.length === 0 ? (
            <p className="mt-4 font-mono-alt text-sm text-muted">{content.noSlots}</p>
          ) : (
            <>
              {/* Celular: um cartão por dia, sem rolagem horizontal. */}
              <div className="mt-4 space-y-3 md:hidden">
                {days.map((d, di) => {
                  const daySlots = slotsByDay[di];
                  return (
                    <div key={di} className="border-2 border-ink bg-bg p-4">
                      <div className="flex items-baseline justify-between gap-2 border-b-2 border-border pb-2">
                        <span className="font-display text-base text-foreground">
                          {d.toLocaleDateString(locale, { weekday: "short" })}
                        </span>
                        <span className="font-mono-alt text-xs text-muted">
                          {d.toLocaleDateString(locale, { month: "short", day: "numeric" })}
                        </span>
                      </div>
                      {daySlots.length > 0 ? (
                        <div className="mt-3 grid grid-cols-3 gap-2">
                          {daySlots.map((s) => {
                            const h = new Date(s.starts_at).getHours();
                            return (
                              <button
                                key={s.id}
                                type="button"
                                onClick={() => setPickedSlot(s)}
                                className="rounded-[4px] border-2 border-ink bg-white px-2 py-2 font-mono-alt text-sm text-foreground transition-colors hover:border-[color:var(--cyan)] hover:bg-[color:var(--sky)] hover:text-cyan active:scale-95"
                              >
                                {String(h).padStart(2, "0")}:00
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <p className="mt-2 font-mono-alt text-xs text-muted">{content.noSlots}</p>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Desktop: grade da semana. */}
              <table className="mt-4 hidden w-full table-fixed border-collapse font-mono-alt text-sm md:table">
                <thead>
                  <tr>
                    {days.map((d, i) => (
                      <th key={i} className="border-b border-hair p-1 text-center text-[12px] text-muted sm:p-2 sm:text-[13px]">
                        <div>{d.toLocaleDateString(locale, { weekday: "short" })}</div>
                        <div className="mt-1 font-display text-base text-foreground">{d.getDate()}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hours.map((h) => (
                    <tr key={h}>
                      {days.map((d, di) => {
                        const s = slotsByDayHour.get(`${d.toDateString()}_${h}`);
                        return (
                          <td key={di} className="border-b border-hair p-1">
                            {s ? (
                              <button
                                type="button"
                                onClick={() => setPickedSlot(s)}
                                className="block h-9 w-full rounded-[4px] border border-hair font-mono-alt text-xs text-muted transition-all duration-200 hover:scale-[1.04] hover:border-[color:var(--cyan)] hover:bg-[color:var(--sky)] hover:text-cyan active:scale-95 sm:h-10 sm:text-sm"
                              >
                                {String(h).padStart(2, "0")}:00
                              </button>
                            ) : (
                              <div className="h-9 w-full sm:h-10" />
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </div>
      </Reveal>

      {err && !pickedSlot && <div className="mt-4 text-sm text-magenta">{err}</div>}

      {pickedSlot && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[color:var(--ink)]/50 p-4"
          onClick={() => !busy && !bookedLessonId && !slotTaken && setPickedSlot(null)}
        >
          <div className="card-hair w-full max-w-md bg-bg2 p-6" onClick={(e) => e.stopPropagation()}>
            {slotTaken ? (
              <>
                <h2 className="font-display text-xl text-magenta">{m.slotTakenTitle}</h2>
                <p className="mt-3 text-sm text-muted">{m.slotTakenBody}</p>
                <div className="mt-6 flex justify-end">
                  <button type="button" onClick={pickAnotherTime} className="btn-primary !py-2 text-xs">
                    {m.pickAnother}
                  </button>
                </div>
              </>
            ) : bookedLessonId ? (
              <>
                <div className="section-label">{lang === "jp" ? "予約完了" : "AULA CONFIRMADA"}</div>
                <h2 className="mt-2 font-display text-xl text-cyan">✓ {m.successTitle}</h2>
                <p className="mt-3 text-sm text-muted">{m.successBody}</p>
                <p className="mt-2 font-mono-alt text-xs text-cyan">{m.successCredits(available)}</p>
                <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
                  <button type="button" onClick={bookAnother} className="btn-outline !py-2 text-xs">
                    {m.bookAnother}
                  </button>
                  <button
                    type="button"
                    className="btn-primary !py-2 text-xs"
                    onClick={() => {
                      const path = lang === "jp" ? `/lessons/${bookedLessonId}` : `/ptbr/lessons/${bookedLessonId}`;
                      navigate({ to: path });
                    }}
                  >
                    {m.viewLesson}
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="section-label">{m.title}</div>
                <h2 className="mt-2 font-display text-xl">
                  {new Date(pickedSlot.starts_at).toLocaleString(locale, {
                    weekday: "long",
                    day: "2-digit",
                    month: "short",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </h2>
                <div className="mt-1 font-mono-alt text-xs text-muted">
                  {content.modes[mode]} · 50 min
                </div>
                <p className="mt-3 text-sm">{m.p1}</p>
                <p className="mt-2 text-sm text-muted">{m.p2}</p>
                {err && <div className="mt-3 text-sm text-magenta">{err}</div>}
                <div className="mt-6 flex justify-end gap-2">
                  <button type="button" disabled={busy} onClick={() => setPickedSlot(null)} className="btn-outline !py-2 text-xs">
                    {m.cancel}
                  </button>
                  <button
                    type="button"
                    disabled={busy || available < 1}
                    onClick={confirmBooking}
                    className="btn-primary !py-2 text-xs disabled:opacity-40"
                  >
                    {busy ? (
                      <span className="flex items-center justify-center gap-2">
                        <Spinner /> {m.confirm}
                      </span>
                    ) : available < 1 ? (
                      lang === "jp" ? "クレジット不足" : "Sem créditos"
                    ) : (
                      m.confirm
                    )}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {needsProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[color:var(--ink)]/50 p-4">
          <div className="card-hair w-full max-w-md bg-bg2 p-6">
            <div className="section-label">{pc.title}</div>
            <p className="mt-3 text-sm text-muted">{pc.body}</p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                className="btn-outline !py-2 text-xs"
                onClick={() => {
                  sessionStorage.removeItem(PENDING_KEY);
                  setNeedsProfile(false);
                }}
              >
                {pc.cancel}
              </button>
              <button
                type="button"
                className="btn-primary !py-2 text-xs"
                onClick={() => navigate({ to: completeProfileTo })}
              >
                {pc.go}
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
