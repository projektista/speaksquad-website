import { createFileRoute } from "@tanstack/react-router";
import { ResetPasswordPage } from "@/components/pages/reset-password-page";
import { resetContent } from "@/lib/i18n";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: resetContent.jp.metaTitle },
      { name: "description", content: resetContent.jp.metaDescription },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ResetPasswordPage content={resetContent.jp} lang="jp" />,
});
