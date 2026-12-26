import { createFileRoute, ClientOnly } from "@tanstack/react-router";
import { CustomerServicesCenterPage } from "@/components/CustomerServicesCenter";

export const Route = createFileRoute("/support")({
  head: () => ({ meta: [{ title: "خدمة العملاء | بوابة العامري" }, { name: "robots", content: "noindex" }] }),
  component: () => <ClientOnly fallback={null}><CustomerServicesCenterPage /></ClientOnly>,
});
