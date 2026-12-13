import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/pages/legal-page";
import { purchaseTermsContent } from "@/lib/legal-content";

export const Route = createFileRoute("/purchase-terms")({
  head: () => ({
    meta: [
      { title: purchaseTermsContent.jp.metaTitle },
      { name: "description", content: purchaseTermsContent.jp.metaDescription },
      { property: "og:title", content: purchaseTermsContent.jp.metaTitle },
      { property: "og:description", content: purchaseTermsContent.jp.metaDescription },
    ],
  }),
  component: () => <LegalPage content={purchaseTermsContent.jp} lang="jp" />,
});
