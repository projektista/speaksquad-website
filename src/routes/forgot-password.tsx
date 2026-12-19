import { createFileRoute } from "@tanstack/react-router";
import { ForgotPasswordPage } from "@/components/pages/forgot-password-page";
import { forgotContent } from "@/lib/i18n";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [
      { title: forgotContent.jp.metaTitle },
      { name: "description", content: forgotContent.jp.metaDescription },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ForgotPasswordPage content={forgotContent.jp} lang="jp" />,
});
