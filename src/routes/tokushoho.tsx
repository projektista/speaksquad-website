import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/pages/legal-page";
import { tokushohoContent } from "@/lib/legal-content";

export const Route = createFileRoute("/tokushoho")({
  head: () => ({
    meta: [
      { title: tokushohoContent.jp.metaTitle },
      { name: "description", content: tokushohoContent.jp.metaDescription },
      { property: "og:title", content: tokushohoContent.jp.metaTitle },
      { property: "og:description", content: tokushohoContent.jp.metaDescription },
    ],
  }),
  component: () => <LegalPage content={tokushohoContent.jp} lang="jp" />,
});
