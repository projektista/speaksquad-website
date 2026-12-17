import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/pages/legal-page";
import { tokushohoContent } from "@/lib/legal-content";

export const Route = createFileRoute("/ptbr/tokushoho")({
  head: () => ({
    meta: [
      { title: tokushohoContent.pt.metaTitle },
      { name: "description", content: tokushohoContent.pt.metaDescription },
      { property: "og:title", content: tokushohoContent.pt.metaTitle },
      { property: "og:description", content: tokushohoContent.pt.metaDescription },
    ],
  }),
  component: () => <LegalPage content={tokushohoContent.pt} lang="pt" />,
});
