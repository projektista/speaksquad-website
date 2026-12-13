import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/pages/legal-page";
import { purchaseTermsContent } from "@/lib/legal-content";

export const Route = createFileRoute("/ptbr/purchase-terms")({
  head: () => ({
    meta: [
      { title: purchaseTermsContent.pt.metaTitle },
      { name: "description", content: purchaseTermsContent.pt.metaDescription },
      { property: "og:title", content: purchaseTermsContent.pt.metaTitle },
      { property: "og:description", content: purchaseTermsContent.pt.metaDescription },
    ],
  }),
  component: () => <LegalPage content={purchaseTermsContent.pt} lang="pt" />,
});
