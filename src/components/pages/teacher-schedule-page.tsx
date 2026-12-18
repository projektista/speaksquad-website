import { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { getTeacherAvailabilityRange, setSlot } from "@/lib/teacher.functions";

type State = "off" | "available" | "blocked" | "booked";

const DAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const HOURS = Array.from({ length: 18 }, (_, i) => i + 6); // 06:00 → 23:00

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
function fmtDay(d: Date) {
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
}
function fmtRange(a: Date, b: Date) {
  return `${a.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" })} – ${b.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" })}`;
}
function toIso(day: Date, hour: number) {
  const x = new Date(day);
  x.setHours(hour, 0, 0, 0);
  return x.toISOString();
}

function stateColor(s: State): string {
  if (s === "booked") return "bg-[color:var(--magenta)]/40 border-[color:var(--magenta)] text-foreground";
  if (s === "available") return "bg-[color:var(--cyan)]/25 border-[color:var(--cyan)] text-cyan";
  if (s === "blocked") return "bg-[color:var(--violet)]/25 border-[color:var(--violet)] text-violet-300";
  return "bg-transparent border-hair text-muted";
}

function nextState(s: State): State {
  if (s === "off") return "available";
  if (s === "available") return "blocked";
  return "off";
}

const STATE_LABEL: Record<State, string> = {
  off: "indisponível",
  available: "disponível",
  blocked: "bloqueado",
  booked: "reservado",
};

export function TeacherSchedulePage() {
  const today = useMemo(() => new Date(), []);
  const minWeekStart = useMemo(() => startOfWeekSunday(today), [today]);
  const [weekOffset, setWeekOffset] = useState(0);
  const weekStart = useMemo(() => addDays(minWeekStart, weekOffset * 7), [minWeekStart, weekOffset]);
  const weekEnd = useMemo(() => addDays(weekStart, 7), [weekStart]);
  const days = useMemo(() => Array.from({ length: 7 }, (_, i) => addDays(weekStart, i)), [weekStart]);

  const [slotMap, setSlotMap] = useState<Record<string, "available" | "blocked">>({});
  const [bookedSet, setBookedSet] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  // Celular: um dia por vez, com os horários em grade de 3 colunas.
  // Sem escolha manual, abre no dia de hoje (ou no domingo, em outra semana).
  const todayIndex = days.findIndex((d) => d.toDateString() === today.toDateString());
  const [pickedDay, setPickedDay] = useState<number | null>(null);
  const mobileDay = pickedDay ?? (todayIndex >= 0 ? todayIndex : 0);
  const mobileDate = days[mobileDay];

  async function refresh() {
    const res = await getTeacherAvailabilityRange({
      data: { from: weekStart.toISOString(), to: weekEnd.toISOString() },
    });
    const map: Record<string, "available" | "blocked"> = {};
    for (const s of res.slots) {
      if (s.status === "available" || s.status === "blocked") {
        map[new Date(s.starts_at).toISOString()] = s.status;
      }
    }
    setSlotMap(map);
    setBookedSet(new Set(res.lessons.map((l) => new Date(l.scheduled_at).toISOString())));
  }

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError(false);
    setSaveError(null);
    refresh()
      .then(() => {
        if (!cancelled) setLoading(false);
      })
      .catch(() => {
        if (!cancelled) {
          setLoadError(true);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [weekOffset, attempt]);

  function cellState(day: Date, hour: number): State {
    const iso = toIso(day, hour);
    if (bookedSet.has(iso)) return "booked";
    return (slotMap[iso] as State) ?? "off";
  }

  async function toggle(day: Date, hour: number) {
    const iso = toIso(day, hour);
    const cur = cellState(day, hour);
    if (loading || loadError) return;
    if (cur === "booked") return;
    if (new Date(iso).getTime() <= Date.now()) return;
    const next = nextState(cur) as "off" | "available" | "blocked";
    setBusy(iso);
    setSaveError(null);
    try {
      await setSlot({ data: { starts_at: iso, state: next } });
      await refresh();
    } catch {
      setSaveError("Não foi possível salvar o horário. Tente de novo.");
      try {
        await refresh();
      } catch {
        setLoadError(true);
      }
    } finally {
      setBusy(null);
    }
  }

  // 3-month window (approx 13 weeks)
  const maxOffset = 13;

  return (
    <AppShell
      lang="pt"
      title="Minha agenda"
      subtitle="Clique numa célula para alternar: indisponível → disponível → bloqueado → indisponível. Aulas já reservadas aparecem em rosa e não podem ser alteradas aqui."
    >
      <div className="mb-4 grid grid-cols-2 items-center gap-3 sm:flex sm:justify-between">
        <button
          className="btn-outline !py-2 text-xs whitespace-nowrap"
          disabled={weekOffset <= 0}
          onClick={() => setWeekOffset((w) => Math.max(0, w - 1))}
        >
          ← Semana anterior
        </button>
        <button
          className="btn-outline !py-2 text-xs whitespace-nowrap sm:order-3"
          disabled={weekOffset >= maxOffset}
          onClick={() => setWeekOffset((w) => Math.min(maxOffset, w + 1))}
        >
          Próxima semana →
        </button>
        <div className="col-span-2 text-center font-mono-alt text-sm text-muted sm:order-2 sm:col-span-1">
          {fmtRange(weekStart, addDays(weekEnd, -1))}
        </div>
      </div>

      <div className="card-hair p-3 md:p-5">
        {loading && (
          <div className="p-6 text-center text-sm text-muted">Carregando...</div>
        )}

        {!loading && loadError && (
          <div className="p-6 text-center text-sm text-muted">
            <div>Não foi possível carregar os dados.</div>
            <button
              type="button"
              onClick={() => setAttempt((n) => n + 1)}
              className="btn-outline mt-4 !py-1 !px-2 text-xs"
            >
              Tentar de novo
            </button>
          </div>
        )}

        {!loading && !loadError && saveError && (
          <div className="mb-3 text-center text-sm text-magenta" role="alert">
            {saveError}
          </div>
        )}

        {!loading && !loadError && (
        <>
        <div className="mb-3 flex flex-wrap gap-4 font-mono-alt text-[11px]">
          <span><span className="inline-block h-3 w-3 border border-[color:var(--cyan)] bg-[color:var(--cyan)]/30 align-middle" /> disponível</span>
          <span><span className="inline-block h-3 w-3 border border-[color:var(--violet)] bg-[color:var(--violet)]/30 align-middle" /> bloqueado</span>
          <span><span className="inline-block h-3 w-3 border border-[color:var(--magenta)] bg-[color:var(--magenta)]/40 align-middle" /> reservado</span>
          <span><span className="inline-block h-3 w-3 border border-hair align-middle" /> indisponível</span>
        </div>

        {/* Celular: seletor de dia + botões de horário, sem rolagem horizontal. */}
        <div className="md:hidden">
          <div className="grid grid-cols-7 gap-1">
            {days.map((d, di) => {
              const active = mobileDay === di;
              const isToday = d.toDateString() === today.toDateString();
              return (
                <button
                  key={di}
                  type="button"
                  onClick={() => setPickedDay(di)}
                  aria-pressed={active}
                  className={`border-2 px-0.5 py-1.5 text-center font-mono-alt text-[11px] leading-tight transition-colors ${
                    active ? "border-ink bg-sky text-ink" : "border-hair bg-bg2 text-muted"
                  }`}
                >
                  <span className="block font-bold">{DAYS[d.getDay()]}</span>
                  <span className={`mt-0.5 block text-[10px] ${isToday && !active ? "text-cyan" : "opacity-80"}`}>
                    {fmtDay(d)}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {HOURS.map((hour) => {
              const iso = toIso(mobileDate, hour);
              const s = cellState(mobileDate, hour);
              const isPast = new Date(iso).getTime() <= Date.now();
              return (
                <button
                  key={hour}
                  type="button"
                  disabled={loading || loadError || busy === iso || s === "booked" || isPast}
                  onClick={() => toggle(mobileDate, hour)}
                  aria-label={`${DAYS[mobileDate.getDay()]} ${fmtDay(mobileDate)} ${String(hour).padStart(2, "0")}:00`}
                  className={`flex min-h-12 flex-col items-center justify-center border-2 px-1 py-1.5 font-mono-alt leading-tight transition-colors disabled:cursor-not-allowed ${stateColor(s)} ${
                    busy === iso ? "opacity-50" : ""
                  } ${isPast && s === "off" ? "opacity-30" : ""} ${
                    s !== "booked" && !isPast ? "active:scale-95" : ""
                  }`}
                >
                  <span className="text-[13px] font-bold">{String(hour).padStart(2, "0")}:00</span>
                  <span className="text-[10px] opacity-80">{STATE_LABEL[s]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop: grade da semana. */}
        <div className="hidden overflow-hidden md:block">
        <table className="w-full table-fixed border-collapse font-mono-alt text-[13px]">
          <thead>
            <tr>
              {days.map((d, i) => {
                const isToday = d.toDateString() === today.toDateString();
                return (
                  <th
                    key={i}
                    className={`whitespace-nowrap border-b border-hair p-1 text-[12px] sm:p-2 sm:text-[13px] ${isToday ? "text-cyan" : "text-muted"}`}
                  >
                    <div>{DAYS[d.getDay()]}</div>
                    <div className="text-[11px] opacity-80 sm:text-[12px]">{fmtDay(d)}</div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {HOURS.map((hour) => (
              <tr key={hour}>
                {days.map((day, di) => {
                  const iso = toIso(day, hour);
                  const s = cellState(day, hour);
                  const isPast = new Date(iso).getTime() <= Date.now();
                  return (
                    <td key={di} className="border-b border-hair p-1">
                      <button
                        type="button"
                        disabled={loading || loadError || busy === iso || s === "booked" || isPast}
                        onClick={() => toggle(day, hour)}
                        className={`block h-9 w-full border transition-all duration-200 sm:h-10 ${stateColor(s)} ${
                          busy === iso ? "opacity-50" : ""
                        } ${isPast && s === "off" ? "opacity-30" : ""} ${
                          s !== "booked" && !isPast
                            ? "hover:scale-[1.04] active:scale-95"
                            : ""
                        }`}
                        aria-label={`${DAYS[day.getDay()]} ${fmtDay(day)} ${String(hour).padStart(2, "0")}:00`}
                      >
                        <span className="text-[11px] sm:text-[13px]">
                          {String(hour).padStart(2, "0")}:00
                        </span>
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        </div>
        </>
        )}
      </div>
    </AppShell>
  );
}