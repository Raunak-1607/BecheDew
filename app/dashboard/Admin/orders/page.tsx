"use client";

import { useState } from "react";
import { ConfirmDialog } from "@/components/seller/confirm-dialog";
import { DataTable, type Column } from "@/components/seller/data-table";

import {
  ActionButton,
  FilterSelect,
  Panel,
  SearchInput,
  queryPath,
} from "@/components/admin/admin-ui";
import { useAdminAction } from "@/hooks/use-admin-action";
import { useApiData } from "@/hooks/use-api-data";
import type { AdminOrder } from "@/types/admin";
import { capitalize, formatDate, formatPrice } from "@/lib/format";

export default function AdminOrdersPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");
  const [date, setDate] = useState("");
  const [openId, setOpenId] = useState("");
  const orders = useApiData<AdminOrder[]>(
    queryPath("/admin/orders", { search, status, paymentStatus, date })
  );
  const action = useAdminAction(orders.reload);
  const openOrder = orders.data?.find((order) => order._id === openId);

  const columns: Column<AdminOrder>[] = [
    { header: "Order ID", cell: (order) => order.orderCode },
    { header: "Buyer", cell: (order) => order.buyerName || "—" },
    { header: "Seller", cell: (order) => order.sellerName || "—" },
    { header: "Amount", cell: (order) => formatPrice(order.amount) },
    { header: "Payment", cell: (order) => capitalize(order.paymentStatus) },
    { header: "Status", cell: (order) => capitalize(order.status) },
    {
      header: "Action",
      align: "right",
      cell: (order) => (
        <div className="flex justify-end gap-3">
          <ActionButton onClick={() => setOpenId(order._id)}>
            View Details
          </ActionButton>
          {order.paymentStatus === "paid" && (
            <ActionButton
              danger
              onClick={() =>
                action.ask({
                  title: "Refund order?",
                  description: `${formatPrice(order.amount)} for ${order.orderCode} will be marked as refunded.`,
                  confirmLabel: "Approve Refund",
                  destructive: true,
                  path: `/admin/orders/${order._id}/refund`,
                  method: "PATCH",
                })
              }
            >
              Refund
            </ActionButton>
          )}
        </div>
      ),
    },
  ];

  return (
    <Panel
      title="All Platform Orders"
      error={action.actionError}
      toolbar={
        <>
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search order ID or user"
          />
          <FilterSelect
            label="Filter by status"
            value={status}
            onChange={setStatus}
            options={[
              ["", "All statuses"],
              ["pending", "Pending"],
              ["confirmed", "Confirmed"],
              ["shipped", "Shipped"],
              ["delivered", "Delivered"],
              ["cancelled", "Cancelled"],
              ["refunded", "Refunded"],
            ]}
          />
          <FilterSelect
            label="Filter by payment"
            value={paymentStatus}
            onChange={setPaymentStatus}
            options={[
              ["", "All payments"],
              ["unpaid", "Unpaid"],
              ["paid", "Paid"],
              ["failed", "Failed"],
              ["refunded", "Refunded"],
            ]}
          />
          <input
            type="date"
            aria-label="Filter by date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="h-9 rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-[13px]"
          />
        </>
      }
    >
      {openOrder && (
        <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-[13.5px]">
          <p className="font-bold">
            {openOrder.orderCode} — {openOrder.listingSnapshot?.title}
          </p>
          <p className="mt-1 text-[#475569]">
            Placed {formatDate(openOrder.createdAt)} ·{" "}
            {formatPrice(openOrder.amount)} ·{" "}
            {capitalize(openOrder.paymentStatus)} ·{" "}
            {capitalize(openOrder.status)}
          </p>
          <div className="mt-2">
            <ActionButton onClick={() => setOpenId("")}>Close</ActionButton>
          </div>
        </div>
      )}
      <DataTable
        columns={columns}
        rows={orders.data ?? []}
        isLoading={orders.isLoading}
        error={orders.error}
        emptyMessage="No orders found."
        onRetry={orders.reload}
      />
      <ConfirmDialog {...action.dialog} />
    </Panel>
  );
}
