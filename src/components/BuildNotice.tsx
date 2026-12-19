import { useCallback, useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Construction, X } from "lucide-react";

// Aviso temporário de "site em construção".
// Para desligar: SHOW_BUILD_NOTICE = false.
// Para remover de vez: apague este arquivo e o <BuildNotice /> em src/routes/__root.tsx.
const SHOW_BUILD_NOTICE = true; // false desliga o aviso
const AUTO_CLOSE_SECONDS = 10; // tempo até fechar sozinho

const FADE_OUT_MS = 250;

const TEXTS = {
  pt: {
    title: "Site em construção",
    body: "Quase tudo já funciona, mas ainda podem aparecer falhas. Se encontrar algum problema, escreva para contact@speaksquad.co.",
    close: "Fechar aviso",
  },
  jp: {
    title: "サイト制作中",
    body: "ほとんどの機能はご利用いただけますが、不具合が出る場合があります。お気づきの点は contact@speaksquad.co までご連絡ください。",
    close: "お知らせを閉じる",
  },
} as const;

export function BuildNotice() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isTeacherArea = pathname === "/teacher" || pathname.startsWith("/teacher/");
  const lang = pathname === "/ptbr" || pathname.startsWith("/ptbr/") ? "pt" : "jp";
  const text = TEXTS[lang];

  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [closed, setClosed] = useState(false);

  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closing = useRef(false);

  // Só aparece depois da hidratação, para não divergir do HTML do servidor.
  useEffect(() => {
    setMounted(true);
  }, []);

  // Entrada: espera dois frames para a transição CSS disparar.
  useEffect(() => {
    if (!SHOW_BUILD_NOTICE || isTeacherArea || !mounted || closed) return;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setVisible(true));
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [mounted, isTeacherArea, closed]);

  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    setVisible(false);
    closeTimer.current = setTimeout(() => setClosed(true), FADE_OUT_MS);
  }, []);

  // Contagem regressiva: começa quando o aviso fica visível.
  useEffect(() => {
    if (!visible) return;
    autoCloseTimer.current = setTimeout(close, AUTO_CLOSE_SECONDS * 1000);
    return () => {
      if (autoCloseTimer.current) clearTimeout(autoCloseTimer.current);
    };
  }, [visible, close]);

  useEffect(
    () => () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
      if (autoCloseTimer.current) clearTimeout(autoCloseTimer.current);
    },
    [],
  );

  if (!SHOW_BUILD_NOTICE || isTeacherArea || !mounted || closed) return null;

  return (
    <div className="pointer-events-none fixed left-3 right-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom,0px))] z-50 md:left-auto md:bottom-6 md:right-6 md:w-[360px]">
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-auto relative overflow-hidden border-[3px] border-ink bg-white p-4 text-foreground px-shadow transition-[opacity,transform] ease-out ${
          visible
            ? "opacity-100 duration-[400ms] motion-safe:translate-y-0 md:motion-safe:translate-x-0"
            : "opacity-0 duration-[250ms] motion-safe:translate-y-6 md:motion-safe:translate-y-0 md:motion-safe:-translate-x-6"
        }`}
      >
        <div className="flex items-start gap-3">
          <Construction aria-hidden="true" className="mt-0.5 h-5 w-5 flex-none text-cyan" />
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-lg leading-snug">{text.title}</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted">{text.body}</p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label={text.close}
            className="focus-ring -mr-1 -mt-1 flex h-10 w-10 flex-none items-center justify-center border-[3px] border-ink bg-white text-ink transition-colors hover:bg-sky"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1 overflow-hidden bg-hair">
          <div
            className="h-full bg-[color:var(--cyan)] transition-[width] ease-linear"
            style={{
              width: visible ? "0%" : "100%",
              transitionDuration: `${AUTO_CLOSE_SECONDS}s`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
