import { createFileRoute } from "@tanstack/react-router";
import { AcceptTermsPage } from "@/components/pages/accept-terms-page";

export const Route = createFileRoute("/_authenticated/accept-terms")({
  head: () => ({
    meta: [
      { title: "規約への同意 · SpeakSquad" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <AcceptTermsPage lang="jp" />,
});
