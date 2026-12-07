import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Empty } from "@/components/app/common";

export const Route = createFileRoute("/_authenticated/admin/settings")({
  component: () => (
    <div>
      <PageHeader title="Settings" />
      <Empty title="This page is not built yet." />
    </div>
  ),
});
