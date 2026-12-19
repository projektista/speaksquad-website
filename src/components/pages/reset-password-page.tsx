import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { AuthFrame, Field, inputCls } from "@/components/ui/auth-frame";
import { Spinner } from "@/components/ui/spinner";
import { signupContent, type Lang, type ResetContent } from "@/lib/i18n";
import { supabase } from "@/integrations/supabase/client";

type ResetState = "checking" | "ready" | "invalid" | "done";

export function ResetPasswordPage({
  content,
  lang,
}: {
  content: ResetContent;
  lang: Lang;
}) {
  const [state, setState] = useState<ResetState>("checking");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const hashRef = useRef("");
  const signupCopy = signupContent[lang];
  const loginTo = lang === "jp" ? "/login" : "/ptbr/login";
  const forgotTo = lang === "jp" ? "/forgot-password" : "/ptbr/forgot-password";

  useEffect(() => {
    const hash = window.location.hash;
    hashRef.current = hash;
    if (hash.includes("error=") || hash.includes("error_code=")) {
      setState("invalid");
      return;
    }
    const isRecovery = hash.includes("type=recovery");
    let cancelled = false;

    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY" && !cancelled) setState("ready");
    });

    supabase.auth.getSession().then(({ data: sessionData }) => {
      if (cancelled) return;
      if (sessionData.session && isRecovery) setState("ready");
    });

    const timer = window.setTimeout(() => {
      if (cancelled) return;
      setState((current) => (current === "checking" ? "invalid" : current));
    }, 4000);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      data.subscription.unsubscribe();
    };
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (password !== password2) {
      setError(signupCopy.passwordMismatch);
      return;
    }
    setLoading(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    if (updateError) {
      setLoading(false);
      setError(content.saveError);
      return;
    }
    await supabase.auth.signOut({ scope: "local" });
    setLoading(false);
    setState("done");
  }

  const backLink = (
    <Link to={loginTo} className="text-cyan hover:text-magenta">
      {content.back}
    </Link>
  );

  return (
    <AuthFrame lang={lang} code="auth_05" title={content.title} footer={backLink}>
      {state === "checking" && (
        <div className="flex items-center justify-center py-6">
          <Spinner />
        </div>
      )}

      {state === "invalid" && (
        <div className="space-y-4">
          <p className="text-sm text-muted">{content.expired}</p>
          <Link to={forgotTo} className="btn-primary w-full">
            {content.expiredAction}
          </Link>
        </div>
      )}

      {state === "done" && (
        <div className="space-y-4">
          <div className="rounded-[3px] border border-[color:var(--cyan)] bg-[color:var(--bg3)] p-2 font-mono-alt text-xs text-cyan">
            {content.done}
          </div>
          <Link to={loginTo} className="btn-outline w-full">
            {content.back}
          </Link>
        </div>
      )}

      {state === "ready" && (
        <form className="space-y-4" onSubmit={onSubmit}>
          <Field label={content.newPassword}>
            <input
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              placeholder={signupCopy.passwordPlaceholder}
              className={inputCls}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Field>
          <Field label={content.repeatPassword}>
            <input
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              placeholder={signupCopy.confirmPasswordPlaceholder}
              className={inputCls}
              value={password2}
              onChange={(e) => setPassword2(e.target.value)}
            />
          </Field>
          {error && (
            <div className="rounded-[3px] border border-[color:var(--magenta)] bg-[color:var(--bg3)] p-2 font-mono-alt text-xs text-magenta">
              {error}
            </div>
          )}
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full disabled:opacity-50"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <Spinner /> {content.submit}
              </span>
            ) : (
              content.submit
            )}
          </button>
        </form>
      )}
    </AuthFrame>
  );
}
