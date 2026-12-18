import { inputCls } from "@/components/ui/auth-frame";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { listStudents } from "@/lib/teacher.functions";

type Row = Awaited<ReturnType<typeof listStudents>>[number];

export const Route = createFileRoute("/_authenticated/teacher/students/")({
  component: TeacherStudentsPage,
});

function TeacherStudentsPage() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [q, setQ] = useState("");

  useEffect(() => {
    listStudents()
      .then(setRows)
      .catch((e) => setErr(e.message ?? String(e)));
  }, []);

  const filtered = (rows ?? []).filter((r) => {
    if (!q.trim()) return true;
    const s = q.toLowerCase();
    return (
      r.name.toLowerCase().includes(s) || r.email.toLowerCase().includes(s)
    );
  });

  return (
    <AppShell lang="pt" title="Alunos" subtitle="Gestão de alunos e créditos.">
      {err && <div className="card-hair p-4 text-base text-magenta" role="alert">{err}</div>}
      {!rows && !err && <div className="text-base text-muted" role="status">carregando...</div>}
      {rows && (
        <div className="space-y-4">
          <input
            className={inputCls}
            placeholder="Buscar por nome ou e-mail..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          {/* Celular: um aluno por cartão, sem rolagem horizontal. */}
          <ul className="space-y-3 md:hidden">
            {filtered.map((r) => (
              <li key={r.id} className="card-hair p-4 text-sm">
                <div className="flex items-start justify-between gap-3">
                  <Link
                    to="/teacher/students/$id"
                    params={{ id: r.id }}
                    className="min-w-0 break-words font-bold hover:text-cyan"
                  >
                    {r.name || <span className="text-muted">—</span>}
                  </Link>
                  {r.profileComplete ? (
                    <span className="shrink-0 text-sm text-cyan">completo</span>
                  ) : (
                    <span className="shrink-0 text-sm text-magenta">incompleto</span>
                  )}
                </div>
                <div className="mt-1 break-all text-muted">{r.email || "—"}</div>
                <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-hair pt-2 text-sm">
                  <span>
                    Créditos: <strong>{r.available}</strong>
                    {r.reserved > 0 && (
                      <span className="ml-1 text-muted">(+{r.reserved} res.)</span>
                    )}
                  </span>
                  <span className="text-muted">
                    Última aula:{" "}
                    {r.lastCompletedAt
                      ? new Date(r.lastCompletedAt).toLocaleDateString("pt-BR")
                      : "—"}
                  </span>
                </div>
              </li>
            ))}
            {filtered.length === 0 && (
              <li className="card-hair p-6 text-center text-muted">Nenhum aluno encontrado.</li>
            )}
          </ul>

          {/* Desktop: tabela. */}
          <div className="card-hair hidden overflow-hidden md:block">
            <table className="w-full text-sm">
              <thead className="border-b-2 border-hair text-muted">
                <tr>
                  <th className="px-3 py-3 text-left font-bold">Nome</th>
                  <th className="px-3 py-3 text-left font-bold">E-mail</th>
                  <th className="px-3 py-3 text-right font-bold">Créditos</th>
                  <th className="px-3 py-3 text-left font-bold">Última aula</th>
                  <th className="px-3 py-3 text-left font-bold">Perfil</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={r.id} className="border-t border-hair hover:bg-bg2">
                    <td className="px-3 py-2">
                      <Link
                        to="/teacher/students/$id"
                        params={{ id: r.id }}
                        className="hover:text-cyan"
                      >
                        {r.name || <span className="text-muted">—</span>}
                      </Link>
                    </td>
                    <td className="px-3 py-2 text-muted">{r.email || "—"}</td>
                    <td className="px-3 py-2 text-right">
                      {r.available}
                      {r.reserved > 0 && (
                        <span className="ml-1 text-sm text-muted">
                          (+{r.reserved} res.)
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2 text-muted">
                      {r.lastCompletedAt
                        ? new Date(r.lastCompletedAt).toLocaleDateString("pt-BR")
                        : "—"}
                    </td>
                    <td className="px-3 py-2">
                      {r.profileComplete ? (
                        <span className="text-sm text-cyan">completo</span>
                      ) : (
                        <span className="text-sm text-magenta">incompleto</span>
                      )}
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-3 py-6 text-center text-muted">
                      Nenhum aluno encontrado.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </AppShell>
  );
}