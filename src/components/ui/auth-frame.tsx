import type { ReactNode } from "react";
import { BracketFrame } from "@/components/fx/bracket-frame";
import { BrandMark } from "@/components/fx/brand-mark";

export function AuthFrame({
  title,
  subtitle,
  children,
  footer,
  lang = "pt",
}: {
  code?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  lang?: "pt" | "jp";
}) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-sky text-foreground">
      <div className="relative mx-auto flex min-h-screen max-w-6xl items-center justify-center px-5 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <BrandMark to={lang === "jp" ? "/" : "/ptbr"} size="md" />
          </div>
          <BracketFrame className="px-shadow p-7">
            <h1 className="font-display text-2xl md:text-3xl">{title}</h1>
            {subtitle && <p className="mt-2 text-sm text-muted">{subtitle}</p>}
            <div className="mt-6">{children}</div>
          </BracketFrame>
          {footer && <div className="mt-6 text-center text-sm">{footer}</div>}
        </div>
      </div>
    </div>
  );
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: ReactNode;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <div className="mb-1.5 flex items-baseline justify-between text-sm font-bold">
        <span>{label}</span>
        {hint && <span className="text-xs font-medium text-muted">{hint}</span>}
      </div>
      {children}
    </label>
  );
}

export const inputCls =
  "w-full border-[3px] border-ink bg-white px-3 py-2.5 text-base text-foreground outline-none transition-colors placeholder:text-muted focus:border-[color:var(--cyan)]";
