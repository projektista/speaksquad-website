import { createFileRoute } from "@tanstack/react-router";
import { AcceptTermsPage } from "@/components/pages/accept-terms-page";

export const Route = createFileRoute("/_authenticated/ptbr/accept-terms")({
  head: () => ({
    meta: [
      { title: "Aceite dos termos · SpeakSquad" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <AcceptTermsPage lang="pt" />,
});
