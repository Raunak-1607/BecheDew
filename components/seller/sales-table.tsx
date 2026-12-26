"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { ConfirmDialog } from "@/components/seller/confirm-dialog";
import { DataTable, type Column } from "@/components/seller/data-table";
import { apiRequest, getErrorMessage } from "@/lib/api";
import { capitalize, formatPrice } from "@/lib/format";
import type { Order } from "@/types/seller";

type SalesTableProps = {
  orders: Order[];
  isLoading: boolean;
  error: string | null;
  reload: () => void;
};

type PendingAction = { order: Order; type: "ship" | "deliver" };

export function SalesTable({
  orders,
  isLoading,
  error,
  reload,
}: SalesTableProps) {
  const [pending, setPending] = useState<PendingAction | null>(null);
  const [isBusy, setIsBusy] = useState(false);
  const [actionError, setActionError] = useState("");

  const handleConfirm = async () => {
    if (!pending) return;
    setIsBusy(true);
    setActionError("");
    try {
      await apiRequest(`/orders/${pending.order._id}/${pending.type}`, {
        method: "PATCH",
      });
      reload();
    } catch (err) {
      setActionError(getErrorMessage(err));
    } finally {
      setIsBusy(false);
      setPending(null);
    }
  };

  const actionButton = (order: Order, type: PendingAction["type"]) => (
    <button
      type="button"
      onClick={() => setPending({ order, type })}
      className="cursor-pointer text-[13px] font-semibold whitespace-nowrap text-[#0D7A6F] hover:underline"
    >
      {type === "ship" ? "Mark as Shipped" : "Mark as Delivered"}
    </button>
  );

  const columns: Column<Order>[] = [
    { header: "Order ID", cell: (order) => `#${order.orderCode}` },
    { header: "Buyer", cell: (order) => order.buyerName || "—" },
    { header: "Listing", cell: (order) => order.listingSnapshot.title },
    { header: "Amount", cell: (order) => formatPrice(order.amount) },
    { header: "Payment", cell: (order) => capitalize(order.paymentStatus) },
    { header: "Status", cell: (order) => capitalize(order.status) },
    {
      header: "Fulfillment Action",
      align: "right",
      cell: (order) => {
        if (order.status === "confirmed" && order.paymentStatus === "paid") {
          return actionButton(order, "ship");
        }
        if (order.status === "shipped") return actionButton(order, "deliver");
        if (order.status === "delivered") {
          return (
            <span className="inline-flex items-center gap-1 text-[#15803D]">
              <CheckCircle2 className="size-3.5" aria-hidden="true" />
              Completed
            </span>
          );
        }
        return <span className="text-[#94A3B8]">—</span>;
      },
    },
  ];

  return (
    <>
      {actionError && (
        <p
          role="alert"
          className="mt-4 rounded-xl bg-[#FEE2E2] px-4 py-3 text-[13.5px] font-medium text-[#B91C1C]"
        >
          {actionError}
        </p>
      )}

      <DataTable
        columns={columns}
        rows={orders}
        isLoading={isLoading}
        error={error}
        onRetry={reload}
        emptyMessage="No sales yet. Orders for your listings will appear here."
      />

      <ConfirmDialog
        open={pending !== null}
        title={
          pending?.type === "ship" ? "Mark as shipped?" : "Mark as delivered?"
        }
        description={`Order #${pending?.order.orderCode ?? ""} will be updated. This cannot be undone.`}
        confirmLabel="Confirm"
        isBusy={isBusy}
        onConfirm={handleConfirm}
        onClose={() => setPending(null)}
      />
    </>
  );
}
