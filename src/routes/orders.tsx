import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/orders")({
  head: () => ({ meta: [{ title: "طلباتي | بوابة العامري" }] }),
  component: () => <Outlet />,
});
