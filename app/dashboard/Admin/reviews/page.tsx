"use client";

import { ConfirmDialog } from "@/components/seller/confirm-dialog";
import { DataTable, type Column } from "@/components/seller/data-table";
import { ActionButton, Panel } from "@/components/admin/admin-ui";
import { useAdminAction } from "@/hooks/use-admin-action";
import { useApiData } from "@/hooks/use-api-data";
import type { AdminReview } from "@/types/admin";

export default function AdminReviewsPage() {
  const reviews = useApiData<AdminReview[]>("/admin/reviews");
  const action = useAdminAction(reviews.reload);

  const columns: Column<AdminReview>[] = [
    { header: "Order ID", cell: (review) => review.orderCode || "—" },
    { header: "Reviewer", cell: (review) => review.buyerName || "—" },
    { header: "Seller", cell: (review) => review.sellerName || "—" },
    { header: "Rating", cell: (review) => `${review.rating} ★` },
    { header: "Comment", cell: (review) => review.comment },
    {
      header: "Action",
      align: "right",
      cell: (review) => (
        <ActionButton
          danger
          onClick={() =>
            action.ask({
              title: "Remove review?",
              description: "This review will be removed from the platform.",
              confirmLabel: "Remove",
              destructive: true,
              path: `/admin/reviews/${review._id}`,
              method: "DELETE",
            })
          }
        >
          Remove
        </ActionButton>
      ),
    },
  ];

  return (
    <Panel title="Platform Reviews Moderation" error={action.actionError}>
      <DataTable
        columns={columns}
        rows={reviews.data ?? []}
        isLoading={reviews.isLoading}
        error={reviews.error}
        emptyMessage="No reviews yet."
        onRetry={reviews.reload}
      />
      <ConfirmDialog {...action.dialog} />
    </Panel>
  );
}
