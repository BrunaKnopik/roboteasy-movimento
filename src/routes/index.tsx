import { createFileRoute } from "@tanstack/react-router";
import { NewsletterLayout } from "@/newsletter/NewsletterLayout";
import { edicao3 } from "@/data/edicao-3";

export const Route = createFileRoute("/")({
  component: () => <NewsletterLayout data={edicao3} />,
});
