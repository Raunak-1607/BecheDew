"use client";

import Link from "next/link";
import { DataTable, type Column } from "@/components/seller/data-table";
import { Panel } from "@/components/admin/admin-ui";
import { useApiData } from "@/hooks/use-api-data";
import type { AdminOverview, AdminSeller, AdminUser } from "@/types/admin";
import { formatPrice } from "@/lib/format";

type Month = AdminOverview["monthly"][number] & { _id: string };
type Popular = AdminOverview["popularCategories"][number] & { _id: string };

const monthColumns: Column<Month>[] = [
  { header: "Month", cell: (row) => row.month },
  { header: "New Listings", cell: (row) => row.newListings },
  { header: "Paid Orders", cell: (row) => row.paidOrders },
  {
    header: "Revenue",
    align: "right",
    cell: (row) => formatPrice(row.revenue),
  },
];

const categoryColumns: Column<Popular>[] = [
  { header: "Category", cell: (row) => row.name },
  { header: "Listings", cell: (row) => row.listings },
  { header: "Share", align: "right", cell: (row) => `${row.share}%` },
];

const queueColumns: Column<AdminSeller>[] = [
  { header: "Applicant", cell: (row) => row.businessName || row.name },
  { header: "Email", cell: (row) => row.email },
  {
    header: "Action",
    align: "right",
    cell: () => (
      <Link
        href="/dashboard/Admin/sellers"
        className="text-[13px] font-semibold text-[#0D7A6F] hover:underline"
      >
        Review
      </Link>
    ),
  },
];

export default function AdminDashboardPage() {
  const users = useApiData<AdminUser[]>("/admin/users");
  const sellers = useApiData<AdminSeller[]>("/admin/sellers");
  const overview = useApiData<AdminOverview>("/analytics/admin");

  const pending = (sellers.data ?? []).filter(
    (seller) => seller.sellerStatus === "pending" && seller.sellerAppliedAt
  );
  const approved = (sellers.data ?? []).filter(
    (seller) => seller.sellerStatus === "approved"
  );
  const stats = overview.data;

  const cards = [
    { label: "Total Users", value: users.data?.length, note: "Buyer accounts" },
    {
      label: "Total Sellers",
      value: sellers.data?.length,
      note: sellers.data
        ? `${approved.length} Approved • ${pending.length} Pending`
        : "",
    },
    {
      label: "Total Listings",
      value: stats?.totalListings,
      note: stats
        ? `${stats.activeListings} Active • ${stats.pendingListings} Pending • ${stats.soldListings} Sold`
        : "",
    },
    {
      label: "Total Revenue",
      value: stats ? formatPrice(stats.totalRevenue) : undefined,
      note: stats ? `${stats.paidOrders} Paid of ${stats.totalOrders} Orders` : "",
    },
  ];

  const tableState = {
    isLoading: overview.isLoading,
    error: overview.error,
    onRetry: overview.reload,
    emptyMessage: "No data yet.",
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs"
          >
            <p className="text-[12.5px] font-medium text-[#64748B]">
              {card.label}
            </p>
            <p className="mt-1 text-[26px] font-extrabold text-[#0F172A]">
              {card.value ?? "—"}
            </p>
            <p className="mt-1 text-[12px] text-[#64748B]">{card.note}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Monthly Listing & Order Summary">
          <DataTable
            compact
            columns={monthColumns}
            rows={(stats?.monthly ?? []).map((row) => ({
              ...row,
              _id: row.month,
            }))}
            {...tableState}
          />
        </Panel>
        <Panel title="Popular Categories by Listing Count">
          <DataTable
            compact
            columns={categoryColumns}
            rows={(stats?.popularCategories ?? []).map((row) => ({
              ...row,
              _id: row.name,
            }))}
            {...tableState}
          />
        </Panel>
      </div>

      <Panel title="Pending Seller Applications">
        <DataTable
          columns={queueColumns}
          rows={pending}
          isLoading={sellers.isLoading}
          error={sellers.error}
          emptyMessage="No applications waiting."
          onRetry={sellers.reload}
        />
      </Panel>
    </div>
  );
}
