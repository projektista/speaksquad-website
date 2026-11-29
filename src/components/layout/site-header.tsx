import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LangSwitcher } from "@/components/layout/lang-switcher";
import { BrandMark } from "@/components/fx/brand-mark";

type Lang = "pt" | "jp";

export function SiteHeader({ lang = "pt" }: { lang?: Lang }) {
  const { location } = useRouterState();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const nav =
    lang === "jp"
      ? [
          { href: "#method", label: "メソッド" },
          { href: "#flow", label: "レッスンの流れ" },
          { href: "#games", label: "ゲーム" },
          { href: "#pricing", label: "料金" },
          { href: "#faq", label: "FAQ" },
          { href: "/contact", label: "お問い合わせ", isRoute: true },
        ]
      : [
          { href: "#method", label: "Método" },
          { href: "#flow", label: "Fluxo da aula" },
          { href: "#games", label: "Jogos" },
          { href: "#pricing", label: "Preço" },
          { href: "#faq", label: "FAQ" },
          { href: "/ptbr/contact", label: "Contato", isRoute: true },
        ];

  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-ink bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <BrandMark to={lang === "jp" ? "/" : "/ptbr"} />

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            n.isRoute ? (
              <Link key={n.href} to={n.href} className="btn-ghost link-underline">
                {n.label}
              </Link>
            ) : (
              <a key={n.href} href={n.href} className="btn-ghost link-underline">
                {n.label}
              </a>
            )
          ))}
          <span className="mx-2 h-5 w-[3px] bg-ink" />
          <LangSwitcher lang={lang} />
          <Link to={lang === "jp" ? "/login" : "/ptbr/login"} className="btn-ghost link-underline ml-1">
            {lang === "jp" ? "ログイン" : "Entrar"}
          </Link>
          <Link to={lang === "jp" ? "/signup" : "/ptbr/signup"} className="btn-primary ml-2 !px-4 !py-2 text-sm">
            {lang === "jp" ? "無料体験" : "Aula grátis"}
          </Link>
        </nav>

        <button
          type="button"
          className="btn-outline !px-3 !py-1.5 md:hidden"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "×" : "≡"}
        </button>
      </div>

      {open && (
        <div className="border-t-[3px] border-ink bg-white md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4">
            {nav.map((n) => (
              n.isRoute ? (
                <Link key={n.href} to={n.href} className="btn-ghost justify-start">
                  {n.label}
                </Link>
              ) : (
                <a key={n.href} href={n.href} className="btn-ghost justify-start">
                  {n.label}
                </a>
              )
            ))}
            <div className="hair-divider my-2" />
            <div className="px-1">
              <LangSwitcher lang={lang} variant="mobile" />
            </div>
            <Link to={lang === "jp" ? "/login" : "/ptbr/login"} className="btn-outline mt-2 justify-center">
              {lang === "jp" ? "ログイン" : "Entrar"}
            </Link>
            <Link to={lang === "jp" ? "/signup" : "/ptbr/signup"} className="btn-primary mt-1 justify-center">
              {lang === "jp" ? "無料体験" : "Aula grátis"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}