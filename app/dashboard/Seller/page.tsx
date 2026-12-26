"use client";

import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { SalesTable } from "@/components/seller/sales-table";
import { Skeleton } from "@/components/ui/skeleton";
import { useApiData } from "@/hooks/use-api-data";
import { formatPrice } from "@/lib/format";
import type { SellerOverview } from "@/types/seller";

export default function SellerDashboardPage() {
  const { data, error, isLoading, reload } =
    useApiData<SellerOverview>("/analytics/seller");

  const kpiCards = [
    {
      label: "Total Listings",
      value: data
        ? data.activeListings + data.pendingListings + data.soldListings
        : "—",
      hint: data
        ? `${data.activeListings} Active • ${data.pendingListings} Pending • ${data.soldListings} Sold`
        : "Active, pending and sold",
      valueClass: "text-[#0D7A6F]",
    },
    {
      label: "Orders Received",
      value: data?.ordersReceived ?? "—",
      hint: "All orders for your listings",
      valueClass: "text-[#D97706]",
    },
    {
      label: "Total Sales Revenue",
      value: data ? formatPrice(data.salesRevenue) : "—",
      hint: "From paid orders",
      valueClass: "text-[#15803D]",
    },
    {
      label: "Pending Shipments",
      value: data?.pendingShipments ?? "—",
      hint: "Waiting to be shipped",
      valueClass: "text-[#1D4ED8]",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs"
          >
            <p className="text-[13px] font-medium text-[#64748B]">
              {kpi.label}
            </p>
            {isLoading ? (
              <Skeleton className="mt-3 h-9 w-24" />
            ) : (
              <p
                className={`mt-2 text-[28px] font-extrabold tracking-tight ${kpi.valueClass}`}
              >
                {kpi.value}
              </p>
            )}
            <p className="mt-1.5 text-[12.5px] text-[#94A3B8]">{kpi.hint}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[17px] font-bold text-[#0F172A]">
            My Sales &amp; Fulfillment
          </h2>
          <Link
            href="/dashboard/Seller/sales"
            className="text-[13px] font-semibold text-[#0D7A6F] hover:text-[#095C54] hover:underline"
          >
            View all sales →
          </Link>
        </div>
        <SalesTable
          orders={data?.recentOrders ?? []}
          isLoading={isLoading}
          error={error}
          reload={reload}
        />
      </div>

      <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:flex-row sm:items-center">
        <div>
          <h2 className="text-[16px] font-bold text-[#0F172A]">
            Create a New Listing
          </h2>
          <p className="mt-1 text-[13.5px] text-[#64748B]">
            It is saved as pending until an admin approves it.
          </p>
        </div>
        <Link
          href="/dashboard/Seller/listings/create"
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-[10px] bg-[#0D7A6F] px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#095C54]"
        >
          <PlusCircle className="size-4" aria-hidden="true" />
          Create Listing
        </Link>
      </div>
    </div>
  );
}
