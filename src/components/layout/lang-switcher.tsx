import { useRouter, useRouterState } from "@tanstack/react-router";
import { Globe } from "lucide-react";
import { pathForLang, persistLang, type Lang } from "@/lib/i18n";

/**
 * Seletor discreto de idioma: ícone de globo + PT/JP. O idioma ativo fica em destaque;
 * clicar no outro navega para a rota equivalente e salva a preferência.
 */
export function LangSwitcher({ lang, variant = "header" }: { lang: Lang; variant?: "header" | "mobile" }) {
  const router = useRouter();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const go = (target: Lang) => {
    persistLang(target);
    if (target === lang) return;
    router.navigate({ to: pathForLang(pathname, target) });
  };

  const btn = (target: Lang, label: string) => {
    const active = target === lang;
    return (
      <button
        type="button"
        onClick={() => go(target)}
        aria-label={target === "jp" ? "日本語" : "Português"}
        aria-current={active ? "true" : undefined}
        className={`px-1.5 py-0.5 font-black transition-colors ${
          active ? "bg-lav text-ink" : "text-muted hover:text-ink"
        }`}
      >
        {label}
      </button>
    );
  };

  return (
    <div
      className={
        variant === "header"
          ? "flex items-center gap-1 border-2 border-ink bg-white px-2 py-1 text-xs"
          : "flex items-center gap-1 text-sm"
      }
    >
      <Globe className="h-3.5 w-3.5 text-ink" aria-hidden />
      {btn("pt", "PT")}
      <span className="text-muted">/</span>
      {btn("jp", "JP")}
    </div>
  );
}
