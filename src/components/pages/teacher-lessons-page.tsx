import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/app-shell";
import { getTeacherAllLessons } from "@/lib/teacher.functions";
import { lessonStatusLabel } from "@/lib/i18n";

function fmtLessonDate(iso: string) {
  return new Date(iso).toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function TeacherLessonsPage() {
  const [lessons, setLessons] = useState<any[] | null>(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    let cancelled = false;
    setLessons(null);
    setError(false);
    getTeacherAllLessons()
      .then((rows) => {
        if (!cancelled) setLessons(rows);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  const loading = lessons === null && !error;
  const loaded = lessons ?? [];
  const filtered = filter === "all" ? loaded : loaded.filter((l) => l.status === filter);

  return (
    <AppShell lang="pt" title="Todas as aulas" subtitle="Últimas 200 aulas.">
      <div className="mb-4 flex flex-wrap gap-2">
        {["all", "scheduled", "completed", "student_cancelled", "teacher_cancelled", "no_show", "late_cancel"].map(
          (s) => (
            <button
              key={s}
              type="button"
              aria-pressed={filter === s}
              onClick={() => setFilter(s)}
              className={`chip-filter ${filter === s ? "chip-filter-active" : ""}`}
            >
              {s === "all" ? "Todas" : lessonStatusLabel(s, "pt")}
            </button>
          ),
        )}
      </div>

      {loading && (
        <div className="card-hair p-6 text-center text-base text-muted" role="status">Carregando...</div>
      )}

      {error && (
        <div className="card-hair p-6 text-center text-base text-muted">
          <div>Não foi possível carregar os dados.</div>
          <button
            type="button"
            onClick={() => setAttempt((n) => n + 1)}
            className="btn-outline mt-4"
          >
            Tentar de novo
          </button>
        </div>
      )}

      {!loading && !error && (
      <>
      {/* Celular: uma aula por cartão, sem rolagem horizontal. */}
      <ul className="space-y-3 md:hidden">
        {filtered.map((l) => (
          <li key={l.id} className="card-hair p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="font-display text-lg">{fmtLessonDate(l.scheduled_at)}</div>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-base">
                  {l.student_name && <span className="font-bold">{l.student_name}</span>}
                  <span className="text-sm text-muted">· {lessonStatusLabel(l.status, "pt")}</span>
                </div>
              </div>
              <Link
                to="/ptbr/lessons/$id"
                params={{ id: l.id }}
                className="shrink-0 whitespace-nowrap text-base font-bold text-cyan hover:underline"
              >
                abrir →
              </Link>
            </div>
          </li>
        ))}
        {filtered.length === 0 && (
          <li className="card-hair p-6 text-center text-base text-muted">Nenhuma aula com esse filtro.</li>
        )}
      </ul>

      {/* Desktop: tabela. */}
      <div className="card-hair hidden overflow-hidden md:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b-2 border-hair text-muted">
              <th className="p-3 text-left font-bold">Quando</th>
              <th className="p-3 text-left font-bold">Aluno</th>
              <th className="p-3 text-left font-bold">Status</th>
              <th className="p-3 text-left font-bold">Modo</th>
              <th className="p-3 text-left"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((l) => (
              <tr key={l.id} className="border-b border-hair last:border-0">
                <td className="p-3 font-display text-lg">{fmtLessonDate(l.scheduled_at)}</td>
                <td className="p-3 font-bold">{l.student_name}</td>
                <td className="p-3 text-muted">{lessonStatusLabel(l.status, "pt")}</td>
                <td className="p-3 capitalize text-muted">{l.mode}</td>
                <td className="p-3">
                  <Link to="/ptbr/lessons/$id" params={{ id: l.id }} className="font-bold text-cyan hover:underline">
                    abrir
                  </Link>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="p-6 text-center text-muted">
                  Nenhuma aula com esse filtro.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      </>
      )}
    </AppShell>
  );
}
