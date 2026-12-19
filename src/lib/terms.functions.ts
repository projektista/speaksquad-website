import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { LEGAL_VERSION } from "@/lib/legal-version";

/**
 * Records that the signed-in user accepted the current legal texts (privacy
 * policy incl. sending data abroad, terms of use, credit purchase terms).
 * Written with the service role so the acceptance date comes from the server.
 */
export const acceptTerms = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(
    (data: { version: string; via: "signup" | "google_signup" | "gate" }) => {
      if (!data || typeof data.version !== "string") throw new Error("Invalid input");
      const allowedVia = ["signup", "google_signup", "gate"] as const;
      if (!allowedVia.includes(data.via)) throw new Error("Invalid via");
      return { version: data.version, via: data.via };
    },
  )
  .handler(async ({ context, data }) => {
    if (data.version !== LEGAL_VERSION) {
      throw new Error("Termos desatualizados. Recarregue a página e tente de novo.");
    }
    const { data: rows, error } = await supabaseAdmin
      .from("profiles")
      .update({
        terms_accepted_at: new Date().toISOString(),
        terms_version: LEGAL_VERSION,
        terms_accepted_via: data.via,
      })
      .eq("id", context.userId)
      .select("id");
    if (error || !rows || rows.length === 0) {
      throw new Error("Falha ao registrar o aceite");
    }
    return { ok: true as const };
  });
