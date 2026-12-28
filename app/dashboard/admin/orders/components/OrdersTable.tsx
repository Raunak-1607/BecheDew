"use client";

import { useState } from "react";
import { ConfirmDialog } from "@/components/seller/confirm-dialog";
import { DataTable, type Column } from "@/components/seller/data-table";

import {
  ActionButton,
  FilterSelect,
  Panel,
  SearchInput,
} from "@/components/admin/admin-ui";
import { useAdminAction } from "@/hooks/use-admin-action";
import type { AdminOrder } from "@/types/admin";
import { capitalize, formatDate, formatPrice } from "@/lib/format";
import { LOAD_ERROR } from "@/lib/messages";
import { refundOrder } from "@/lib/actions/orders";
import { useUrlFilters } from "@/hooks/use-url-filters";

const OrdersTable = ({ orders }: { orders: AdminOrder[] | null }) => {
  const [openId, setOpenId] = useState("");
  const { filters, setFilter } = useUrlFilters();
  const search = filters.search ?? "";
  const status = filters.status ?? "";
  const paymentStatus = filters.paymentStatus ?? "";
  const date = filters.date ?? "";
  const action = useAdminAction();
  const openOrder = orders?.find((order) => order._id === openId);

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
                  success: `Order ${order.orderCode} refunded`,
                  send: () => refundOrder(order._id),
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
      toolbar={
        <>
          <SearchInput
            value={search}
            onChange={(value) => setFilter("search", value)}
            placeholder="Search order ID or user"
          />
          <FilterSelect
            label="Filter by status"
            value={status}
            onChange={(value) => setFilter("status", value)}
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
            onChange={(value) => setFilter("paymentStatus", value)}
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
            onChange={(e) => setFilter("date", e.target.value)}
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
        rows={orders ?? []}
        error={orders ? null : LOAD_ERROR}
        emptyMessage="No orders found."
      />
      <ConfirmDialog {...action.dialog} />
    </Panel>
  );
};

export default OrdersTable;
