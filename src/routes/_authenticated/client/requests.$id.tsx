import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Empty } from "@/components/app/common";

export const Route = createFileRoute("/_authenticated/client/requests/$id")({
  component: () => (
    <div>
      <PageHeader title="Service request" />
      <Empty title="This page is not built yet." />
    </div>
  ),
});
