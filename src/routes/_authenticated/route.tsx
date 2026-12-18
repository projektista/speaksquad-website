import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { getProfileCompletion } from "@/lib/booking.functions";
import { pathForLang } from "@/lib/i18n";
import { LEGAL_VERSION, TERMS_PENDING_KEY } from "@/lib/legal-version";
import { acceptTerms } from "@/lib/terms.functions";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async ({ location }) => {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) {
      throw redirect({ to: location.pathname.startsWith("/ptbr") ? "/ptbr/login" : "/login" });
    }

    const path = location.pathname;
    const { complete, isStaff, preferredLang, termsAccepted } = await getProfileCompletion();

    // Student-only areas: staff (teacher/admin) never belong here.
    const studentOnly = ["/dashboard", "/schedule", "/credits"];
    const bare = path.startsWith("/ptbr") ? path.slice("/ptbr".length) : path;
    // Teacher panel is staff-only.
    if (!isStaff && bare.startsWith("/teacher")) {
      throw redirect({ to: path.startsWith("/ptbr") ? "/ptbr/dashboard" : "/dashboard" });
    }
    if (isStaff && studentOnly.includes(bare)) {
      throw redirect({ to: "/teacher/dashboard" });
    }

    // Persistent language preference wins over the URL that was clicked.
    // NULL (legacy accounts / not chosen yet) keeps the current behaviour.
    // The teacher panel is Portuguese-only, so it is never redirected.
    if (preferredLang && !bare.startsWith("/teacher")) {
      const target = pathForLang(path, preferredLang);
      if (target !== path) {
        throw redirect({ to: target, search: location.search, replace: true });
      }
    }

    // Everyone except staff must have accepted the current legal texts.
    // Accepted at sign-up (e-mail: stored in the user metadata; Google: flag set
    // right before the redirect) -> record it now. Otherwise ask on a dedicated page.
    if (!isStaff && !termsAccepted && !bare.startsWith("/accept-terms")) {
      let via: "signup" | "google_signup" | null = null;
      if (data.user.user_metadata?.terms_version === LEGAL_VERSION) via = "signup";
      else {
        try {
          if (localStorage.getItem(TERMS_PENDING_KEY) === LEGAL_VERSION) via = "google_signup";
        } catch {
          /* ignore */
        }
      }
      let recorded = false;
      if (via) {
        try {
          await acceptTerms({ data: { version: LEGAL_VERSION, via } });
          recorded = true;
          try {
            localStorage.removeItem(TERMS_PENDING_KEY);
          } catch {
            /* ignore */
          }
        } catch {
          recorded = false;
        }
      }
      if (!recorded) {
        throw redirect({
          to: path.startsWith("/ptbr") ? "/ptbr/accept-terms" : "/accept-terms",
          replace: true,
        });
      }
    }

    // Profile completeness is no longer enforced here — it is checked only at
    // booking time (see bookLesson / getProfileCompletion).
    return { user: data.user, isStaff, profileComplete: complete };
  },
  component: () => <Outlet />,
});