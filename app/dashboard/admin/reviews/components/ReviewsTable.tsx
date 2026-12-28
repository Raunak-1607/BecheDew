"use client";

import { ConfirmDialog } from "@/components/seller/confirm-dialog";
import { DataTable, type Column } from "@/components/seller/data-table";
import { ActionButton, Panel } from "@/components/admin/admin-ui";
import { useAdminAction } from "@/hooks/use-admin-action";
import type { AdminReview } from "@/types/admin";
import { LOAD_ERROR } from "@/lib/messages";
import { removeReview } from "@/lib/actions/reviews";

const ReviewsTable = ({ reviews }: { reviews: AdminReview[] | null }) => {
  const action = useAdminAction();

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
              success: "Review removed",
              send: () => removeReview(review._id),
            })
          }
        >
          Remove
        </ActionButton>
      ),
    },
  ];

  return (
    <Panel title="Platform Reviews Moderation">
      <DataTable
        columns={columns}
        rows={reviews ?? []}
        error={reviews ? null : LOAD_ERROR}
        emptyMessage="No reviews yet."
      />
      <ConfirmDialog {...action.dialog} />
    </Panel>
  );
};

export default ReviewsTable;
