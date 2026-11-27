import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { BrandMark } from "@/components/fx/brand-mark";
import { supabase } from "@/integrations/supabase/client";
import { useRoles } from "@/hooks/use-role";

type Lang = "pt" | "jp";

const studentItemsByLang: Record<Lang, Array<{ to: string; label: string }>> = {
  pt: [
    { to: "/ptbr/dashboard", label: "Dashboard" },
    { to: "/ptbr/schedule", label: "Agendar" },
    { to: "/ptbr/lessons", label: "Aulas" },
    { to: "/ptbr/credits", label: "Créditos" },
    { to: "/ptbr/profile", label: "Perfil" },
  ],
  jp: [
    { to: "/dashboard", label: "ダッシュボード" },
    { to: "/schedule", label: "予約" },
    { to: "/lessons", label: "レッスン" },
    { to: "/credits", label: "クレジット" },
    { to: "/profile", label: "プロフィール" },
  ],
};

const teacherItems: Array<{ to: string; label: string }> = [
  { to: "/teacher/dashboard", label: "Dashboard" },
  { to: "/teacher/schedule", label: "Agenda" },
  { to: "/teacher/lessons", label: "Aulas" },
  { to: "/teacher/students", label: "Alunos" },
  { to: "/teacher/profile", label: "Perfil" },
];

export function AppShell({
  title,
  label,
  subtitle,
  credits,
  children,
  lang = "pt",
}: {
  title: string;
  /** Pequeno rótulo opcional acima do título. */
  label?: string;
  subtitle?: string;
  credits?: number;
  children: ReactNode;
  lang?: Lang;
}) {
  const { location } = useRouterState();
  const { isTeacher } = useRoles();
  const items = isTeacher ? teacherItems : studentItemsByLang[lang];
  const navigate = useNavigate();
  const signOutLabel = lang === "jp" ? "ログアウト" : "Sair";
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  async function onSignOut() {
    await supabase.auth.signOut();
    navigate({ to: lang === "jp" ? "/" : "/ptbr" });
  }

  // Mantido por compatibilidade: a maioria das páginas não passa mais `credits`.
  void credits;

  const itemCls = (active: boolean) =>
    `flex items-center justify-between border-[3px] px-3 py-2 font-bold transition-colors ${
      active ? "border-ink bg-sky text-ink" : "border-transparent text-ink hover:border-ink hover:bg-white"
    }`;
  const signOutCls =
    "w-full border-[3px] border-ink bg-white px-3 py-2 text-left text-sm font-bold text-ink transition-colors hover:bg-lav";
  const teacherTag = isTeacher ? "Área do professor" : null;

  return (
    <div className="app-surface min-h-screen text-foreground">
      <div className="sticky top-0 z-40 border-b-[3px] border-ink bg-white md:hidden">
        <div className="flex h-14 items-center justify-between px-4">
          <BrandMark to={lang === "jp" ? "/" : "/ptbr"} size="sm" />
          <button
            type="button"
            aria-label="Menu"
            className="btn-outline !px-3 !py-1.5"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? "×" : "≡"}
          </button>
        </div>
        {mobileOpen && (
          <div className="border-t-[3px] border-ink bg-white">
            {teacherTag && <div className="px-4 pt-3 text-xs font-black text-violet">{teacherTag}</div>}
            <nav className="flex flex-col gap-1 px-4 py-3 text-base">
              {items.map((it) => {
                const active = location.pathname === it.to || location.pathname.startsWith(it.to + "/");
                return (
                  <Link key={it.to} to={it.to} className={itemCls(active)}>
                    <span>{it.label}</span>
                  </Link>
                );
              })}
              <button type="button" onClick={onSignOut} className={`mt-3 ${signOutCls}`}>
                ← {signOutLabel}
              </button>
            </nav>
          </div>
        )}
      </div>

      <div className="mx-auto flex max-w-6xl gap-6 px-4 py-6 md:py-10">
        <aside className="hidden w-56 shrink-0 md:block">
          <div className="mb-6">
            <BrandMark to={lang === "jp" ? "/" : "/ptbr"} size="sm" />
          </div>
          {teacherTag && <div className="mb-2 px-1 text-xs font-black text-violet">{teacherTag}</div>}
          <nav className="flex flex-col gap-1 text-base">
            {items.map((it) => {
              const active = location.pathname === it.to || location.pathname.startsWith(it.to + "/");
              return (
                <Link key={it.to} to={it.to} className={itemCls(active)}>
                  <span>{it.label}</span>
                </Link>
              );
            })}
          </nav>
          <button type="button" onClick={onSignOut} className={`mt-8 ${signOutCls}`}>
            ← {signOutLabel}
          </button>
        </aside>

        <main className="min-w-0 flex-1">
          <div className="mb-6 border-b-[3px] border-ink pb-4">
            {label && <div className="section-label mb-2">{label}</div>}
            <h1 className="font-display text-2xl md:text-3xl">{title}</h1>
            {subtitle && <p className="mt-1 text-base text-muted">{subtitle}</p>}
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
