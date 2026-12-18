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

  // Section links must point at the landing page, so they also work from other
  // pages (contact, legal pages...). "/#method" jumps to the section when
  // already on the landing page and loads the landing page otherwise.
  const home = lang === "jp" ? "/" : "/ptbr";
  const nav =
    lang === "jp"
      ? [
          { href: "/", label: "ホーム", isRoute: true },
          { href: `${home}#method`, label: "メソッド" },
          { href: `${home}#flow`, label: "レッスンの流れ" },
          { href: `${home}#games`, label: "ゲーム" },
          { href: `${home}#pricing`, label: "料金" },
          { href: `${home}#faq`, label: "FAQ" },
          { href: "/contact", label: "お問い合わせ", isRoute: true },
        ]
      : [
          { href: "/ptbr", label: "Início", isRoute: true },
          { href: `${home}#method`, label: "Método" },
          { href: `${home}#flow`, label: "Fluxo da aula" },
          { href: `${home}#games`, label: "Jogos" },
          { href: `${home}#pricing`, label: "Preço" },
          { href: `${home}#faq`, label: "FAQ" },
          { href: "/ptbr/contact", label: "Contato", isRoute: true },
        ];
  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-ink bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <BrandMark to={lang === "jp" ? "/" : "/ptbr"} />

        <nav className="hidden items-center gap-0.5 xl:flex">
          {nav.map((n) => (
            n.isRoute ? (
              <Link key={n.href} to={n.href} className="btn-ghost link-underline !px-2.5 whitespace-nowrap">
                {n.label}
              </Link>
            ) : (
              <a key={n.href} href={n.href} className="btn-ghost link-underline !px-2.5 whitespace-nowrap">
                {n.label}
              </a>
            )
          ))}
          <span className="mx-1.5 h-5 w-[3px] bg-ink" />
          <LangSwitcher lang={lang} />
          <Link
            to={lang === "jp" ? "/login" : "/ptbr/login"}
            className="btn-primary ml-2 !bg-[#9adbc0] !px-4 !py-2 text-sm whitespace-nowrap hover:!bg-[#8ad3b5]"
          >
            {lang === "jp" ? "ログイン" : "Entrar"}
          </Link>
          <Link to={lang === "jp" ? "/signup" : "/ptbr/signup"} className="btn-primary ml-2 !px-4 !py-2 text-sm whitespace-nowrap">
            {lang === "jp" ? "無料体験" : "Aula grátis"}
          </Link>
        </nav>

        <button
          type="button"
          className="btn-outline !px-3 !py-1.5 xl:hidden"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "×" : "≡"}
        </button>
      </div>

      {open && (
        <div className="border-t-[3px] border-ink bg-white xl:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4">
            {nav.map((n) => (
              n.isRoute ? (
                <Link key={n.href} to={n.href} className="btn-ghost justify-start" onClick={closeMenu}>
                  {n.label}
                </Link>
              ) : (
                <a key={n.href} href={n.href} className="btn-ghost justify-start" onClick={closeMenu}>
                  {n.label}
                </a>
              )
            ))}
            <div className="hair-divider my-2" />
            <div className="px-1">
              <LangSwitcher lang={lang} variant="mobile" />
            </div>
            <Link
              to={lang === "jp" ? "/login" : "/ptbr/login"}
              className="btn-primary mt-2 justify-center !bg-[#9adbc0] hover:!bg-[#8ad3b5]"
              onClick={closeMenu}
            >
              {lang === "jp" ? "ログイン" : "Entrar"}
            </Link>
            <Link to={lang === "jp" ? "/signup" : "/ptbr/signup"} className="btn-primary mt-1 justify-center" onClick={closeMenu}>
              {lang === "jp" ? "無料体験" : "Aula grátis"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}