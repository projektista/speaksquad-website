import { createFileRoute } from "@tanstack/react-router";
import { ResetPasswordPage } from "@/components/pages/reset-password-page";
import { resetContent } from "@/lib/i18n";

export const Route = createFileRoute("/ptbr/reset-password")({
  head: () => ({
    meta: [
      { title: resetContent.pt.metaTitle },
      { name: "description", content: resetContent.pt.metaDescription },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ResetPasswordPage content={resetContent.pt} lang="pt" />,
});
