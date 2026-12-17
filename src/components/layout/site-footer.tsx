import { Link } from "@tanstack/react-router";

export function SiteFooter({ lang = "pt" }: { lang?: "pt" | "jp" }) {
  const jp = lang === "jp";
  const links = jp
    ? [
        { to: "/privacy", label: "プライバシー" },
        { to: "/terms", label: "利用規約" },
        { to: "/purchase-terms", label: "クレジット購入規約" },
        { to: "/tokushoho", label: "特定商取引法に基づく表記" },
        { to: "/contact", label: "お問い合わせ" },
      ]
    : [
        { to: "/ptbr/privacy", label: "Privacidade" },
        { to: "/ptbr/terms", label: "Termos" },
        { to: "/ptbr/purchase-terms", label: "Compra de créditos" },
        { to: "/ptbr/tokushoho", label: "Informações do vendedor" },
        { to: "/ptbr/contact", label: "Contato" },
      ];

  return (
    <footer className="border-t-[3px] border-ink bg-ink text-[#f4fafe]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-1.5 px-5 py-8 text-center text-sm">
        <span className="whitespace-nowrap">© {new Date().getFullYear()} SpeakSquad</span>
        {links.map((l) => (
          <Link
            key={l.to}
            className="whitespace-nowrap font-bold underline-offset-4 hover:underline"
            to={l.to}
          >
            {l.label}
          </Link>
        ))}
      </div>
    </footer>
  );
}
