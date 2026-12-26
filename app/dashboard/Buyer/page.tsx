"use client";

import Link from "next/link";
import { Star } from "lucide-react";
import { DataTable, type Column } from "@/components/seller/data-table";
import { Skeleton } from "@/components/ui/skeleton";
import { useApiData } from "@/hooks/use-api-data";
import { capitalize, formatPrice } from "@/lib/format";
import type { BuyerOverview } from "@/types/buyer";
import type { Order } from "@/types/seller";

const cardClass = "rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs";

// What the buyer can do next with an order.
const nextStep = (order: Order) => {
  if (order.status === "pending" && order.paymentStatus !== "paid") {
    return "Pay Now";
  }
  if (order.status === "shipped") return "Mark Delivered";
  return "View";
};

const columns: Column<Order>[] = [
  { header: "Order ID", cell: (order) => `#${order.orderCode}` },
  { header: "Listing", cell: (order) => order.listingSnapshot.title },
  { header: "Amount", cell: (order) => formatPrice(order.amount) },
  { header: "Payment", cell: (order) => capitalize(order.paymentStatus) },
  { header: "Status", cell: (order) => capitalize(order.status) },
  {
    header: "Action",
    align: "right",
    cell: (order) => (
      <Link
        href="/dashboard/Buyer/orders"
        className="text-[13px] font-semibold whitespace-nowrap text-[#0D7A6F] hover:underline"
      >
        {nextStep(order)}
      </Link>
    ),
  },
];

const BuyerDashboardPage = () => {
  const { data, error, isLoading, reload } =
    useApiData<BuyerOverview>("/analytics/user");

  const kpiCards = [
    {
      label: "Total Orders Placed",
      value: data?.totalOrders,
      hint: "Cancelled orders are not counted",
      valueClass: "text-[#0D7A6F]",
    },
    {
      label: "Total Amount Spent",
      value: data ? formatPrice(data.totalSpent) : undefined,
      hint: "From paid orders",
      valueClass: "text-[#0F172A]",
    },
    {
      label: "Wishlist Count",
      value: data?.wishlistCount,
      hint: "Saved listings",
      valueClass: "text-[#D97706]",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {kpiCards.map((kpi) => (
          <div key={kpi.label} className={cardClass}>
            <p className="text-[13px] font-medium text-[#64748B]">
              {kpi.label}
            </p>
            {isLoading ? (
              <Skeleton className="mt-3 h-9 w-24" />
            ) : (
              <p
                className={`mt-2 text-[28px] font-extrabold tracking-tight sm:text-[32px] ${kpi.valueClass}`}
              >
                {kpi.value ?? "—"}
              </p>
            )}
            <p className="mt-1.5 text-[12.5px] text-[#94A3B8]">{kpi.hint}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[17px] font-bold text-[#0F172A]">
            Recent Orders
          </h2>
          <Link
            href="/dashboard/Buyer/orders"
            className="text-[13px] font-semibold text-[#0D7A6F] hover:text-[#095C54] hover:underline"
          >
            View all orders →
          </Link>
        </div>
        <DataTable
          columns={columns}
          rows={data?.recentOrders ?? []}
          isLoading={isLoading}
          error={error}
          onRetry={reload}
          emptyMessage="You have not bought anything yet."
        />
      </div>

      <div className={cardClass}>
        <h2 className="text-[16px] font-bold text-[#0F172A]">
          My Recent Reviews
        </h2>
        {!data?.recentReviews.length ? (
          <p className="mt-3 text-[13px] text-[#64748B]">
            You have not written any reviews yet.
          </p>
        ) : (
          <ul className="mt-3 space-y-2">
            {data.recentReviews.map((review) => (
              <li
                key={review._id}
                className="flex items-start gap-2 text-[13.5px] text-[#475569]"
              >
                <span className="inline-flex items-center gap-1 font-bold text-[#D97706]">
                  <Star className="size-4" aria-hidden="true" />
                  {review.rating}
                </span>
                <span className="min-w-0 break-words">{review.comment}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default BuyerDashboardPage;
