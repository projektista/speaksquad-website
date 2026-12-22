import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportAppError } from "../lib/error-reporting";
import { BuildNotice } from "@/components/BuildNotice";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

function useSiteLang(): "jp" | "pt" {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // O idioma segue a rota do site: /ptbr/... é português; o resto é japonês.
  // Não usa o idioma salvo no navegador, para não misturar idiomas na mesma sessão.
  return pathname === "/ptbr" || pathname.startsWith("/ptbr/") ? "pt" : "jp";
}

/** Shared layout for the 404 and error screens (same look as the public pages). */
function SiteStatus({ lang, children }: { lang: "jp" | "pt"; children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-bg text-foreground" lang={lang === "jp" ? "ja" : "pt-BR"}>
      <SiteHeader lang={lang} />
      <main className="flex flex-1 items-center justify-center border-b-[3px] border-ink bg-sky px-5 py-16">
        <div className="card-hair px-shadow w-full max-w-md p-8 text-center">{children}</div>
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}

function NotFoundComponent() {
  const lang = useSiteLang();
  const jp = lang === "jp";
  return (
    <SiteStatus lang={lang}>
      <div className="font-display text-7xl leading-none text-cyan">404</div>
      <h1 className="mt-4 font-display text-2xl md:text-3xl">
        {jp ? "ページが見つかりません" : "Página não encontrada"}
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        {jp
          ? "お探しのページは存在しないか、移動した可能性があります。"
          : "O endereço que você tentou acessar não existe ou foi movido."}
      </p>
      <Link to={jp ? "/" : "/ptbr"} className="btn-primary mt-6 w-full justify-center sm:w-auto">
        {jp ? "ホームに戻る" : "Voltar ao início"}
      </Link>
    </SiteStatus>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  const lang = useSiteLang();
  const jp = lang === "jp";
  useEffect(() => {
    reportAppError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <SiteStatus lang={lang}>
      <div className="font-display text-6xl leading-none text-magenta">!</div>
      <h1 className="mt-4 font-display text-2xl md:text-3xl">
        {jp ? "ページを読み込めませんでした" : "Essa página não carregou"}
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        {jp
          ? "こちら側で問題が発生しました。再読み込みするか、ホームに戻ってください。"
          : "Algo quebrou do nosso lado. Tente recarregar ou volte ao início."}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="btn-primary"
        >
          {jp ? "もう一度試す" : "Tentar de novo"}
        </button>
        <a href={jp ? "/" : "/ptbr"} className="btn-outline">
          {jp ? "ホーム" : "Início"}
        </a>
      </div>
    </SiteStatus>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "SpeakSquad — ゲームで英語を身につける" },
      {
        name: "description",
        content:
          "MinecraftとFortniteで学ぶ、日本語がわかる先生とのマンツーマン英会話。同じ先生が担当。",
      },
      { name: "author", content: "SpeakSquad" },
      { name: "theme-color", content: "#cfeafb" },
      { property: "og:title", content: "SpeakSquad — Level Up Your English" },
      {
        property: "og:description",
        content:
          "ゲームで学ぶマンツーマン英会話。初回無料。",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "SpeakSquad" },
      {
        property: "og:image",
        content: "https://www.speaksquad.co/og-image.jpg",
      },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content:
          "PS5のコントローラー、Joy-Con、マウスとゲームのフィギュアが並ぶ木のテーブル",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:image",
        content: "https://www.speaksquad.co/og-image.jpg",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Anton&family=Nunito:wght@500;700;800&family=Press+Start+2P&family=Zen+Maru+Gothic:wght@500;700;900&display=swap",
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const lang = useSiteLang();
  return (
    <html lang={lang === "pt" ? "pt-BR" : "ja"}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <BuildNotice />
    </QueryClientProvider>
  );
}
