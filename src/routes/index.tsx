import { useEffect } from "react";
import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { LandingPage } from "@/components/landing/landing-page";
import { jpContent } from "@/components/landing/landing-content";
import { LANG_STORAGE_KEY, detectBrowserLang, storedLang } from "@/lib/i18n";

// Server-side only: redirects to /ptbr during SSR when the browser asks for
// Portuguese. On the client this returns false, so hydration matches the
// server render; the client preference is applied after mount.
const detectPrefersPt = createIsomorphicFn()
  .server(() => {
    const acceptLanguage = getRequestHeader("Accept-Language") ?? "";
    return acceptLanguage.toLowerCase().includes("pt");
  })
  .client(() => false);

export const Route = createFileRoute("/")({
  beforeLoad: () => {
    if (detectPrefersPt()) {
      throw redirect({ to: "/ptbr", replace: true });
    }
  },
  head: () => ({
    meta: [
      { title: "SpeakSquad — ゲームで英語を身につける" },
      {
        name: "description",
        content:
          "MinecraftとFortniteで学ぶ、日本語がわかる先生とのマンツーマン英会話。初回50分無料。",
      },
      { property: "og:title", content: "SpeakSquad — Level Up Your English" },
      {
        property: "og:description",
        content:
          "ゲームで学ぶマンツーマン英会話。同じ先生が担当。初回無料。",
      },
    ],
    links: [
      { rel: "alternate", hrefLang: "ja", href: "/" },
      { rel: "alternate", hrefLang: "pt-BR", href: "/ptbr" },
      { rel: "alternate", hrefLang: "x-default", href: "/" },
    ],
  }),
  component: LandingJP,
});

function prefersPtOnClient(): boolean {
  const stored = storedLang();
  if (stored) return stored === "pt"; // preferência salva é respeitada
  const prefersPt = detectBrowserLang() === "pt";
  if (prefersPt) window.localStorage.setItem(LANG_STORAGE_KEY, "pt-BR");
  return prefersPt;
}

function LandingJP() {
  const navigate = useNavigate();
  useEffect(() => {
    if (prefersPtOnClient()) {
      void navigate({ to: "/ptbr", replace: true });
    }
  }, [navigate]);
  return <LandingPage content={jpContent} lang="jp" />;
}
