import { createFileRoute } from "@tanstack/react-router";
import { NewsletterLayout } from "@/newsletter/NewsletterLayout";
import { edicao2 } from "@/data/edicao-2";

export const Route = createFileRoute("/edicao-2")({
  component: () => <NewsletterLayout data={edicao2} />,
});
