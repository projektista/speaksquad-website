import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Field, inputCls } from "@/components/ui/auth-frame";
import { getStudentDetail, grantStudentCredits } from "@/lib/teacher.functions";

type Detail = Awaited<ReturnType<typeof getStudentDetail>>;

export const Route = createFileRoute("/_authenticated/teacher/students/$id")({
  component: TeacherStudentDetailPage,
});

function defaultExpiry(): string {
  const d = new Date();
  d.setDate(d.getDate() + 30);
  return d.toISOString().slice(0, 10);
}

type LotRow = {
  key: string;
  created_at: string;
  source: string;
  expires_at: string;
  note: string | null;
  status: string;
  total: number;
  used: number;
};

function groupLots(lots: any[]): LotRow[] {
  const rows: LotRow[] = [];
  const byPurchase = new Map<string, LotRow>();
  for (const l of lots) {
    const isUsed = l.status === "consumed" || Boolean(l.consumed_at);
    if (!l.purchase_id) {
      rows.push({
        key: l.id,
        created_at: l.created_at,
        source: l.source,
        expires_at: l.expires_at,
        note: l.note ?? null,
        status: l.status,
        total: 1,
        used: isUsed ? 1 : 0,
      });
      continue;
    }
    const existing = byPurchase.get(l.purchase_id);
    if (existing) {
      existing.total += 1;
      if (isUsed) existing.used += 1;
    } else {
      const row: LotRow = {
        key: `p-${l.purchase_id}`,
        created_at: l.created_at,
        source: l.source,
        expires_at: l.expires_at,
        note: l.note ?? null,
        status: l.status,
        total: 1,
        used: isUsed ? 1 : 0,
      };
      byPurchase.set(l.purchase_id, row);
      rows.push(row);
    }
  }
  return rows;
}

function TeacherStudentDetailPage() {
  const { id } = Route.useParams();
  const [data, setData] = useState<Detail | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const [qty, setQty] = useState("1");
  const [expiry, setExpiry] = useState(defaultExpiry());
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [flash, setFlash] = useState<string | null>(null);

  async function reload() {
    try {
      const d = await getStudentDetail({ data: { studentId: id } });
      setData(d);
    } catch (e: any) {
      setErr(e.message ?? String(e));
    }
  }

  useEffect(() => {
    reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function onGrant(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setFlash(null);
    try {
      const res = await grantStudentCredits({
        data: {
          studentId: id,
          quantity: Number(qty),
          expiresAt: new Date(expiry + "T23:59:59").toISOString(),
          note,
        },
      });
      setFlash(`+${res.granted} crédito(s) concedido(s).`);
      setNote("");
      setQty("1");
      setExpiry(defaultExpiry());
      await reload();
    } catch (e: any) {
      setFlash(`Erro: ${e.message ?? String(e)}`);
    } finally {
      setSaving(false);
    }
  }

  const lotRows = groupLots((data?.lots ?? []) as any[]);

  return (
    <AppShell
      lang="pt"
      title={data?.profile?.name || "Aluno"}
      subtitle={data?.email || undefined}
    >
      <div className="mb-4">
        <Link to="/teacher/students" className="text-sm font-bold text-cyan hover:underline">
          ← voltar
        </Link>
      </div>
      {err && <div className="card-hair p-4 text-base text-magenta" role="alert">{err}</div>}
      {!data && !err && <div className="text-base text-muted" role="status">carregando...</div>}
      {data && (
        <div className="grid gap-6 md:grid-cols-3">
          <section className="card-hair p-4 md:col-span-1">
            <h2 className="card-title mb-3">Resumo</h2>
            <dl className="space-y-2 text-base">
              <Info k="Disponíveis" v={String(data.summary.available ?? 0)} />
              <Info k="Reservados" v={String(data.summary.reserved ?? 0)} />
              <Info
                k="Próxima expiração"
                v={
                  data.summary.next_expiration
                    ? new Date(data.summary.next_expiration).toLocaleDateString("pt-BR")
                    : "—"
                }
              />
              <Info k="Nível" v={data.profile?.english_level ?? "—"} />
              <Info k="Objetivo" v={data.profile?.learning_goal ?? "—"} />
              <Info k="Interesses" v={data.profile?.interests ?? "—"} />
              <Info k="Minecraft" v={data.profile?.minecraft_gamertag ?? "—"} />
              <Info k="Fortnite" v={data.profile?.fortnite_nickname ?? "—"} />
            </dl>
          </section>

          <section className="card-hair p-4 md:col-span-2">
            <h2 className="card-title mb-3">Conceder crédito manual</h2>
            <form onSubmit={onGrant} className="space-y-3">
              <div className="grid gap-3 md:grid-cols-2">
                <Field label="Quantidade">
                  <input
                    className={inputCls}
                    type="number"
                    min={1}
                    max={100}
                    value={qty}
                    onChange={(e) => setQty(e.target.value)}
                  />
                </Field>
                <Field label="Expira em">
                  <input
                    className={inputCls}
                    type="date"
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                  />
                </Field>
              </div>
              <Field label="Motivo / nota (obrigatório)">
                <input
                  className={inputCls}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Ex: bônus, reembolso manual, cortesia..."
                  required
                />
              </Field>
              <div className="flex items-center gap-3">
                <button type="submit" className="btn-primary" disabled={saving}>
                  {saving ? "..." : "Conceder"}
                </button>
                {flash && (
                  <span className="text-base font-bold text-cyan" role="status">
                    {flash}
                  </span>
                )}
              </div>
            </form>
          </section>

          <section className="card-hair p-4 md:col-span-3">
            <h2 className="card-title mb-3">Histórico de lotes</h2>

            {/* Celular: um lote por cartão, sem rolagem horizontal. */}
            {lotRows.length === 0 ? (
              <p className="py-4 text-center text-sm text-muted md:hidden">Nenhum lote de crédito.</p>
            ) : (
              <div className="space-y-3 md:hidden">
                {lotRows.map((l) => (
                  <div key={l.key} className="border-2 border-ink bg-bg p-4 text-sm">
                    <dl className="space-y-2">
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-sm text-muted">Status</dt>
                        <dd className="text-right">
                          {l.total > 1 ? (
                            <span className="text-sm text-muted">
                              {l.used}/{l.total} usados
                            </span>
                          ) : (
                            <StatusPill status={l.status} />
                          )}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-3">
                        <dt className="text-sm text-muted">Origem</dt>
                        <dd className="break-words text-right">{LOT_SOURCE_LABEL[l.source] ?? l.source}</dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-3">
                        <dt className="text-sm text-muted">Criado</dt>
                        <dd>{new Date(l.created_at).toLocaleDateString("pt-BR")}</dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-3">
                        <dt className="text-sm text-muted">Expira</dt>
                        <dd>{new Date(l.expires_at).toLocaleDateString("pt-BR")}</dd>
                      </div>
                      <div className="border-t border-hair pt-2">
                        <dt className="text-sm text-muted">Nota</dt>
                        <dd className="mt-1 break-words text-muted">{l.note ?? "—"}</dd>
                      </div>
                    </dl>
                  </div>
                ))}
              </div>
            )}

            {/* Desktop: tabela. */}
            <div className="hidden overflow-hidden md:block">
              <table className="w-full text-sm">
                <thead className="border-b-2 border-hair text-muted">
                  <tr>
                    <th className="px-3 py-3 text-left font-bold">Criado</th>
                    <th className="px-3 py-3 text-left font-bold">Status</th>
                    <th className="px-3 py-3 text-left font-bold">Origem</th>
                    <th className="px-3 py-3 text-left font-bold">Expira</th>
                    <th className="px-3 py-3 text-left font-bold">Nota</th>
                  </tr>
                </thead>
                <tbody>
                  {lotRows.map((l) => (
                    <tr key={l.key} className="border-t border-hair">
                      <td className="px-3 py-2 text-muted">
                        {new Date(l.created_at).toLocaleDateString("pt-BR")}
                      </td>
                      <td className="px-3 py-2">
                        {l.total > 1 ? (
                          <span className="text-sm text-muted">
                            {l.used}/{l.total} usados
                          </span>
                        ) : (
                          <StatusPill status={l.status} />
                        )}
                      </td>
                      <td className="px-3 py-2 text-muted">{LOT_SOURCE_LABEL[l.source] ?? l.source}</td>
                      <td className="px-3 py-2 text-muted">
                        {new Date(l.expires_at).toLocaleDateString("pt-BR")}
                      </td>
                      <td className="px-3 py-2 text-muted">{l.note ?? "—"}</td>
                    </tr>
                  ))}
                  {lotRows.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-3 py-6 text-center text-muted">
                        Nenhum lote de crédito.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </AppShell>
  );
}

function Info({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-3 divider-bottom pb-1 last:border-0">
      <dt className="text-muted">{k}</dt>
      <dd className="text-right">{v}</dd>
    </div>
  );
}

const LOT_STATUS_LABEL: Record<string, string> = {
  available: "disponível",
  reserved: "reservado",
  consumed: "usado",
  expired: "vencido",
  refunded: "estornado",
};

const LOT_SOURCE_LABEL: Record<string, string> = {
  purchase: "compra",
  manual_grant: "concedido",
  free_trial: "aula grátis",
  migration: "saldo anterior",
};

function StatusPill({ status }: { status: string }) {
  const cls =
    status === "available"
      ? "text-cyan"
      : status === "reserved"
        ? "text-magenta"
        : status === "consumed"
          ? "text-muted"
          : status === "expired"
            ? "text-muted line-through"
            : "text-muted";
  return <span className={`text-sm font-bold ${cls}`}>{LOT_STATUS_LABEL[status] ?? status}</span>;
}