import type { ReactNode } from "react";

/** Moldura de cartão (borda grossa, estilo pixel). */
export function BracketFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`card-hair ${className}`}>{children}</div>;
}
