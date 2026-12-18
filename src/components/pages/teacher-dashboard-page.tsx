import { useCallback, useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/app-shell";
import { Reveal } from "@/components/fx/reveal";
import { getTeacherOverview } from "@/lib/teacher.functions";
import { lessonStatusLabel } from "@/lib/i18n";
import { trackLoadError, trackLoadStart, trackLoadSuccess } from "@/lib/telemetry";

type Overview = Awaited<ReturnType<typeof getTeacherOverview>>;

export function TeacherDashboardPage() {
  const [data, setData] = useState<Overview | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    setErr(null);
    const startedAt = trackLoadStart("teacher-dashboard");
    try {
      setData(await getTeacherOverview());
      trackLoadSuccess("teacher-dashboard", startedAt);
    } catch (e: any) {
      setData(null);
      setErr(e?.message ?? String(e));
      trackLoadError("teacher-dashboard", e, { source: "getTeacherOverview" }, startedAt);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <AppShell lang="pt" title="Dashboard do professor" subtitle="Sua visão geral como Hugo.">
      <div className="flex flex-col gap-6">
        {[
          { title: "Hoje", items: data?.today, empty: "Nenhuma aula hoje." },
          { title: "Próximas", items: data?.upcoming, empty: "Sem próximas aulas." },
          { title: "Últimas 5", items: data?.recent, empty: "Sem aulas recentes." },
        ].map((s, i) => (
          <Reveal key={s.title} delay={i * 80}>
            <Section
              title={s.title}
              items={s.items}
              loading={loading}
              error={err}
              onRetry={load}
              empty={s.empty}
            />
          </Reveal>
        ))}
      </div>
    </AppShell>
  );
}

function Section({
  title,
  items,
  empty,
  loading,
  error,
  onRetry,
}: {
  title: string;
  items?: any[];
  empty: string;
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
}) {
  return (
    <div className="card-hair card-lift p-4 sm:p-5">
      <h2 className="card-title mb-3">{title}</h2>
      {loading && (
        <div className="space-y-2" aria-busy="true" aria-live="polite">
          {[0, 1, 2].map((i) => (
            <div key={i} className="divider-bottom pb-3 last:border-0">
              <div className="h-4 w-40 animate-pulse rounded bg-[color:var(--border)]" />
              <div className="mt-2 h-4 w-28 animate-pulse rounded bg-[color:var(--border)]" />
            </div>
          ))}
          <span className="sr-only">carregando...</span>
        </div>
      )}
      {!loading && error && (
        <div
          role="alert"
          className="flex flex-col items-start gap-3 rounded-[var(--radius)] border border-[color:var(--magenta)]/50 bg-[color:var(--magenta)]/10 p-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="min-w-0">
            <div className="text-base text-magenta">Não foi possível carregar esta seção.</div>
            <div className="mt-1 text-sm break-words text-muted">{error}</div>
          </div>
          <button type="button" onClick={onRetry} className="btn-outline">
            Tentar novamente
          </button>
        </div>
      )}
      {!loading && !error && (items?.length ?? 0) === 0 && (
        <div className="text-base text-muted">{empty}</div>
      )}
      <ul>
        {!loading && !error &&
          (items ?? []).map((l) => (
          <li key={l.id} className="divider-bottom pb-3 last:border-0 last:pb-0">
            <Link
              to="/ptbr/lessons/$id"
              params={{ id: l.id }}
              className="block rounded-[var(--radius)] px-2 py-2 -mx-2 transition-all duration-200 hover:translate-x-1 hover:bg-[color:var(--cyan)]/8 hover:text-cyan"
            >
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1.5">
                <span className="font-display text-lg leading-snug">
                  {new Date(l.scheduled_at).toLocaleString("pt-BR", {
                    weekday: "short",
                    day: "2-digit",
                    month: "2-digit",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
                {l.student_name && (
                  <span className="min-w-0 break-words text-base font-bold">
                    <span aria-hidden="true" className="mr-2 text-muted">·</span>
                    {l.student_name}
                  </span>
                )}
                <span className="min-w-0 break-words text-sm text-muted">
                  <span aria-hidden="true" className="mr-2">·</span>
                  {lessonStatusLabel(l.status, "pt")}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}