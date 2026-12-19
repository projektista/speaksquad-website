import { createFileRoute } from "@tanstack/react-router";
import { ForgotPasswordPage } from "@/components/pages/forgot-password-page";
import { forgotContent } from "@/lib/i18n";

export const Route = createFileRoute("/ptbr/forgot-password")({
  head: () => ({
    meta: [
      { title: forgotContent.pt.metaTitle },
      { name: "description", content: forgotContent.pt.metaDescription },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ForgotPasswordPage content={forgotContent.pt} lang="pt" />,
});
