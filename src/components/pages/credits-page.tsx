import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/layout/app-shell";
import { Reveal } from "@/components/fx/reveal";
import { PaymentTestModeBanner } from "@/components/PaymentTestModeBanner";
import { StripeEmbeddedCheckout } from "@/components/StripeEmbeddedCheckout";
import { CREDIT_PACKAGES, type PackageCode } from "@/lib/stripe";
import { getMyOverview, getMyCreditHistory } from "@/lib/booking.functions";
import type { Lang } from "@/lib/i18n";

const copy = {
  pt: {
    title: "Créditos",
    subtitle: "Compre pacotes de aulas",
    current: "créditos_disponíveis",
    buy: "Comprar",
    expires: "expira em",
    days: "dias",
    credit: "crédito",
    credits: "créditos",
    close: "Fechar",
    saleNote:
      "Sem reembolso em dinheiro, exceto erro de cobrança. Cancelar uma aula com 6 horas ou mais de antecedência devolve o crédito.",
    saleLink: "Informações do vendedor e condições de venda",
    saleLinkTo: "/ptbr/tokushoho",
    historyTitle: "Histórico de créditos",
    historyEmpty: "Você ainda não recebeu créditos.",
    kinds: {
      purchase: "Compra",
      grant: "Concedido pelo professor",
      trial: "Primeira aula grátis",
      previous: "Saldo anterior",
      other: "Outro",
    },
    remaining: "restam",
    used: "usados",
    reservedLabel: "reservados",
    expiredLabel: "vencidos",
    refundedLabel: "estornados",
    expiresOn: "vence em",
    expiredOn: "venceu em",
    packages: {
      single: { name: "Aula avulsa", desc: "1 crédito, use quando quiser" },
      pack5: { name: "Pacote 5 aulas", desc: "Economize e mantenha o ritmo" },
      pack10: { name: "Pacote 10 aulas", desc: "Melhor custo por aula" },
    },
  },
  jp: {
    title: "クレジット",
    subtitle: "レッスンコースを購入",
    current: "残りクレジット",
    buy: "購入",
    expires: "有効期限",
    days: "日",
    credit: "クレジット",
    credits: "クレジット",
    close: "閉じる",
    saleNote:
      "現金での払い戻しは、請求の誤りがあった場合を除き、できません。レッスン開始の6時間以上前にキャンセルすると、クレジットが戻ります。",
    saleLink: "特定商取引法に基づく表記",
    saleLinkTo: "/tokushoho",
    historyTitle: "クレジット履歴",
    historyEmpty: "まだクレジットを受け取っていません。",
    kinds: {
      purchase: "購入",
      grant: "先生から付与",
      trial: "無料体験レッスン",
      previous: "以前の残高",
      other: "その他",
    },
    remaining: "残り",
    used: "使用済み",
    reservedLabel: "予約中",
    expiredLabel: "失効",
    refundedLabel: "返金済み",
    expiresOn: "有効期限",
    expiredOn: "期限切れ",
    packages: {
      single: { name: "単発レッスン", desc: "1クレジット" },
      pack5: { name: "5回コース", desc: "お得な5レッスン" },
      pack10: { name: "10回コース", desc: "最もお得な10レッスン" },
    },
  },
} as const;

function formatJpy(n: number, lang: Lang) {
  return new Intl.NumberFormat(lang === "jp" ? "ja-JP" : "pt-BR", {
    style: "currency",
    currency: "JPY",
    maximumFractionDigits: 0,
  }).format(n);
}

export function CreditsPage({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const { data } = useQuery({
    queryKey: ["dashboard-overview"],
    queryFn: () => getMyOverview(),
  });
  const [active, setActive] = useState<PackageCode | null>(null);
  const { data: history, isLoading: historyLoading } = useQuery({
    queryKey: ["credit-history"],
    queryFn: () => getMyCreditHistory(),
  });
  const dateFmt = new Intl.DateTimeFormat(lang === "jp" ? "ja-JP" : "pt-BR", {
    dateStyle: "medium",
    timeZone: "Asia/Tokyo",
  });

  const returnUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${lang === "jp" ? "" : "/ptbr"}/checkout/return?session_id={CHECKOUT_SESSION_ID}`
      : "";

  return (
    <>
      <PaymentTestModeBanner />
      <AppShell lang={lang} title={t.title} subtitle={t.subtitle} credits={data?.available ?? 0}>
        <div className="grid gap-4 md:grid-cols-3">
          {(Object.keys(CREDIT_PACKAGES) as PackageCode[]).map((code, i) => {
            const pkg = CREDIT_PACKAGES[code];
            const info = t.packages[code];
            return (
              <Reveal key={code} delay={i * 80} className="h-full">
                <div className="card-hair flex h-full flex-col p-5">
                  <div className="section-label">{`0${i + 1}`}</div>
                  <h3 className="mt-2 card-title">{info.name}</h3>
                  <p className="mt-1 text-sm text-muted">{info.desc}</p>
                  <div className="mt-4 font-display text-4xl text-cyan">
                    {formatJpy(pkg.amountJpy, lang)}
                  </div>
                  <div className="mt-1 text-sm text-muted">
                    {pkg.credits} {pkg.credits === 1 ? t.credit : t.credits} · {t.expires}{" "}
                    {pkg.expiryDays} {t.days}
                  </div>
                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      className="btn-primary w-full"
                      onClick={() => setActive(code)}
                    >
                      {t.buy}
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-4 text-sm leading-relaxed text-muted">
          {t.saleNote}{" "}
          <a href={t.saleLinkTo} className="font-bold text-cyan underline underline-offset-2">
            {t.saleLink}
          </a>
        </p>

        <section className="mt-10">
          <h2 className="card-title mb-3">{t.historyTitle}</h2>
          {historyLoading ? null : !history || history.length === 0 ? (
            <div className="card-hair p-5 text-base text-muted">{t.historyEmpty}</div>
          ) : (
            <div className="grid gap-3">
              {history.map((e) => {
                const pkgName =
                  e.packageCode && e.packageCode in t.packages
                    ? t.packages[e.packageCode as PackageCode].name
                    : null;
                const expired = new Date(e.expiresAt).getTime() <= Date.now();
                const parts: string[] = [];
                if (e.remaining > 0) parts.push(`${t.remaining} ${e.remaining}`);
                if (e.reserved > 0) parts.push(`${t.reservedLabel} ${e.reserved}`);
                if (e.used > 0) parts.push(`${t.used} ${e.used}`);
                if (e.expired > 0) parts.push(`${t.expiredLabel} ${e.expired}`);
                if (e.refunded > 0) parts.push(`${t.refundedLabel} ${e.refunded}`);
                parts.push(
                  `${expired ? t.expiredOn : t.expiresOn} ${dateFmt.format(new Date(e.expiresAt))}`,
                );
                return (
                  <div
                    key={e.key}
                    className="card-hair flex flex-col gap-1 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <div className="font-display text-lg">
                        {t.kinds[e.kind]}
                        {pkgName ? ` · ${pkgName}` : ""}
                        {e.amountJpy != null ? ` · ${formatJpy(e.amountJpy, lang)}` : ""}
                      </div>
                      <div className="text-sm text-muted">
                        {dateFmt.format(new Date(e.at))}
                      </div>
                    </div>
                    <div className="sm:text-right">
                      <div className="font-display text-xl text-cyan">
                        +{e.total} {e.total === 1 ? t.credit : t.credits}
                      </div>
                      <div className="text-sm text-muted">{parts.join(" · ")}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {active && (
          <div
            className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[color:var(--ink)]/50 p-4"
            onClick={() => setActive(null)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label={t.packages[active].name}
              className="card-hair mt-8 w-full max-w-2xl bg-background p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <h2 className="card-title">
                  {t.packages[active].name}
                </h2>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setActive(null)}
                >
                  {t.close}
                </button>
              </div>
              <StripeEmbeddedCheckout packageCode={active} returnUrl={returnUrl} lang={lang} />
            </div>
          </div>
        )}
      </AppShell>
    </>
  );
}