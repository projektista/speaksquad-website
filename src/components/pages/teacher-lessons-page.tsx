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
    <AppShell lang="pt" title="Todas as aulas" subtitle="Histórico completo.">
      <div className="mb-4 flex flex-wrap gap-2 font-mono-alt text-xs">
        {["all", "scheduled", "completed", "student_cancelled", "teacher_cancelled", "no_show", "late_cancel"].map(
          (s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`btn-outline !py-1 !px-2 ${filter === s ? "border-cyan text-cyan" : ""}`}
            >
              {s === "all" ? "Todas" : lessonStatusLabel(s, "pt")}
            </button>
          ),
        )}
      </div>

      {loading && (
        <div className="card-hair p-6 text-center text-sm text-muted">Carregando...</div>
      )}

      {error && (
        <div className="card-hair p-6 text-center text-sm text-muted">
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

      {!loading && !error && (
      <>
      {/* Celular: uma aula por cartão, sem rolagem horizontal. */}
      <ul className="space-y-3 md:hidden">
        {filtered.map((l) => (
          <li key={l.id} className="card-hair p-4 font-mono-alt text-xs">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="text-sm font-bold text-foreground">{fmtLessonDate(l.scheduled_at)}</div>
                <div className="mt-1 text-muted">
                  <span className="capitalize">{l.mode}</span> · {lessonStatusLabel(l.status, "pt")}
                </div>
                {l.student_name && <div className="mt-1 break-words text-muted">{l.student_name}</div>}
              </div>
              <Link
                to="/ptbr/lessons/$id"
                params={{ id: l.id }}
                className="shrink-0 whitespace-nowrap text-cyan hover:underline"
              >
                abrir →
              </Link>
            </div>
          </li>
        ))}
        {filtered.length === 0 && (
          <li className="card-hair p-6 text-center text-sm text-muted">Nenhuma aula com esse filtro.</li>
        )}
      </ul>

      {/* Desktop: tabela. */}
      <div className="card-hair hidden overflow-hidden md:block">
        <table className="w-full font-mono-alt text-xs">
          <thead>
            <tr className="border-b border-hair text-muted">
              <th className="p-2 text-left">quando</th>
              <th className="p-2 text-left">modo</th>
              <th className="p-2 text-left">status</th>
              <th className="p-2 text-left">aluno</th>
              <th className="p-2 text-left"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((l) => (
              <tr key={l.id} className="border-b border-hair last:border-0">
                <td className="p-2">{fmtLessonDate(l.scheduled_at)}</td>
                <td className="p-2 capitalize">{l.mode}</td>
                <td className="p-2">{lessonStatusLabel(l.status, "pt")}</td>
                <td className="p-2 text-muted">{l.student_name}</td>
                <td className="p-2">
                  <Link to="/ptbr/lessons/$id" params={{ id: l.id }} className="text-cyan hover:underline">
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
