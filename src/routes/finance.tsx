import { createFileRoute, ClientOnly } from "@tanstack/react-router";
import { CustomerFinanceCenterPage } from "@/components/CustomerFinanceCenter";

export const Route = createFileRoute("/finance")({
  head: () => ({ meta: [{ title: "المركز المالي | بوابة العامري" }, { name: "robots", content: "noindex" }] }),
  component: () => <ClientOnly fallback={null}><CustomerFinanceCenterPage /></ClientOnly>,
});
