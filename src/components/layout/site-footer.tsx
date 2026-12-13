import { Link } from "@tanstack/react-router";

export function SiteFooter({ lang = "pt" }: { lang?: "pt" | "jp" }) {
  const jp = lang === "jp";
  const privacyTo = jp ? "/privacy" : "/ptbr/privacy";
  const termsTo = jp ? "/terms" : "/ptbr/terms";
  const purchaseTo = jp ? "/purchase-terms" : "/ptbr/purchase-terms";
  const contactTo = jp ? "/contact" : "/ptbr/contact";
  return (
    <footer className="border-t-[3px] border-ink bg-ink text-[#f4fafe]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-5 py-8 text-center text-sm">
        <p>
          © {new Date().getFullYear()} SpeakSquad ·{" "}
          <Link className="font-bold underline-offset-4 hover:underline" to={privacyTo}>
            {jp ? "プライバシー" : "Privacidade"}
          </Link> ·{" "}
          <Link className="font-bold underline-offset-4 hover:underline" to={termsTo}>
            {jp ? "利用規約" : "Termos"}
          </Link> ·{" "}
          <Link className="font-bold underline-offset-4 hover:underline" to={purchaseTo}>
            {jp ? "クレジット購入規約" : "Compra de créditos"}
          </Link> ·{" "}
          <Link className="font-bold underline-offset-4 hover:underline" to={contactTo}>
            {jp ? "お問い合わせ" : "Contato"}
          </Link>
        </p>
      </div>
    </footer>
  );
}