import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { AuthFrame, Field, inputCls } from "@/components/ui/auth-frame";
import { Spinner } from "@/components/ui/spinner";
import { loginContent, type ForgotContent, type Lang } from "@/lib/i18n";
import { supabase } from "@/integrations/supabase/client";

export function ForgotPasswordPage({
  content,
  lang,
}: {
  content: ForgotContent;
  lang: Lang;
}) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);
  const copy = loginContent[lang];
  const loginTo = lang === "jp" ? "/login" : "/ptbr/login";
  const resetTo = lang === "jp" ? "/reset-password" : "/ptbr/reset-password";

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(false);
    setLoading(true);
    const { error: sendError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}${resetTo}`,
    });
    setLoading(false);
    if (sendError) {
      setError(true);
      return;
    }
    setSent(true);
  }

  const backLink = (
    <Link to={loginTo} className="text-cyan hover:text-magenta">
      {content.back}
    </Link>
  );

  return (
    <AuthFrame
      lang={lang}
      code="auth_04"
      title={content.title}
      subtitle={content.subtitle}
      footer={backLink}
    >
      {sent ? (
        <div className="space-y-4">
          <div className="rounded-[3px] border border-[color:var(--cyan)] bg-[color:var(--bg3)] p-2 font-mono-alt text-xs text-cyan">
            {content.sent}
          </div>
          <Link to={loginTo} className="btn-outline w-full">
            {content.back}
          </Link>
        </div>
      ) : (
        <form className="space-y-4" onSubmit={onSubmit}>
          <Field label={copy.emailLabel}>
            <input
              type="email"
              required
              autoComplete="email"
              placeholder={copy.emailPlaceholder}
              className={inputCls}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Field>
          {error && (
            <div className="rounded-[3px] border border-[color:var(--magenta)] bg-[color:var(--bg3)] p-2 font-mono-alt text-xs text-magenta">
              {content.error}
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
