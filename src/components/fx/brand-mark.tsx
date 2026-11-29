import { Link } from "@tanstack/react-router";
import { PixelIcon } from "@/components/landing/pixel-art";

type Size = "sm" | "md" | "lg";

export function BrandMark({
  to = "/",
  size = "md",
  className = "",
}: {
  to?: string;
  size?: Size;
  className?: string;
}) {
  const icon = size === "sm" ? 26 : size === "lg" ? 36 : 30;
  const text = size === "sm" ? "text-lg" : size === "lg" ? "text-2xl" : "text-xl";

  return (
    <Link to={to} className={`group inline-flex items-center gap-2 font-display ${text} ${className}`}>
      <PixelIcon name="heart" size={icon} />
      <span className="whitespace-nowrap decoration-2 underline-offset-4 group-hover:underline">
        <span className="text-ink">Speak</span>
        <span className="text-violet">Squad</span>
      </span>
    </Link>
  );
}
