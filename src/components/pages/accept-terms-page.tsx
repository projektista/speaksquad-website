import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { AuthFrame } from "@/components/ui/auth-frame";
import { ConsentCheckbox } from "@/components/ui/consent-checkbox";
import { Spinner } from "@/components/ui/spinner";
import { consentCopy } from "@/lib/legal-consent";
import { LEGAL_VERSION, TERMS_PENDING_KEY } from "@/lib/legal-version";
import { acceptTerms } from "@/lib/terms.functions";
import type { Lang } from "@/lib/i18n";

/** Shown once to anyone who has not accepted the current legal texts yet. */
export function AcceptTermsPage({ lang }: { lang: Lang }) {
  const c = consentCopy[lang];
  const navigate = useNavigate();
  const [checked, setChecked] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const dashTo = lang === "jp" ? "/dashboard" : "/ptbr/dashboard";

  async function onAccept() {
    if (!checked) {
      setErr(c.required);
      return;
    }
    setBusy(true);
    setErr(null);
    try {
      await acceptTerms({ data: { version: LEGAL_VERSION, via: "gate" } });
      try {
        localStorage.removeItem(TERMS_PENDING_KEY);
      } catch {
        /* ignore */
      }
      navigate({ to: dashTo, replace: true });
    } catch {
      setErr(c.saveError);
      setBusy(false);
    }
  }

  return (
    <AuthFrame lang={lang} title={c.acceptTitle} subtitle={c.acceptSubtitle}>
      <div className="space-y-5">
        <ConsentCheckbox lang={lang} checked={checked} onChange={setChecked} />
        {err && (
          <div className="rounded-[3px] border border-[color:var(--magenta)] bg-white p-2 text-xs text-magenta">
            {err}
          </div>
        )}
        <button
          type="button"
          onClick={onAccept}
          disabled={busy}
          className="btn-primary w-full disabled:opacity-50"
        >
          {busy ? (
            <span className="flex items-center justify-center gap-2">
              <Spinner /> {c.saving}
            </span>
          ) : (
            c.acceptButton
          )}
        </button>
      </div>
    </AuthFrame>
  );
}
