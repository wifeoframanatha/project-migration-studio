import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Empty } from "@/components/app/common";

export const Route = createFileRoute("/_authenticated/admin/finance")({
  component: () => (
    <div>
      <PageHeader title="Invoices & payouts" />
      <Empty title="This page is not built yet." />
    </div>
  ),
});
