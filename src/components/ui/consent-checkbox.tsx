import { consentCopy } from "@/lib/legal-consent";
import type { Lang } from "@/lib/i18n";

/** Required acceptance box: links open in a new tab so nothing typed is lost. */
export function ConsentCheckbox({
  lang,
  checked,
  onChange,
}: {
  lang: Lang;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  const c = consentCopy[lang];
  const link = "font-semibold underline underline-offset-2";
  return (
    <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[color:var(--ink)]"
      />
      <span>
        {c.before}
        <a href={c.paths.privacy} target="_blank" rel="noopener noreferrer" className={link}>
          {c.privacy}
        </a>
        {c.and1}
        <a href={c.paths.terms} target="_blank" rel="noopener noreferrer" className={link}>
          {c.terms}
        </a>
        {c.and2}
        <a href={c.paths.purchase} target="_blank" rel="noopener noreferrer" className={link}>
          {c.purchase}
        </a>
        {c.after}
      </span>
    </label>
  );
}
