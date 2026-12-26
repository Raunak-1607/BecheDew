"use client";

import Link from "next/link";
import { useState } from "react";
import { ConfirmDialog } from "@/components/seller/confirm-dialog";
import { DataTable, type Column } from "@/components/seller/data-table";
import { useApiData } from "@/hooks/use-api-data";
import { apiRequest, getErrorMessage } from "@/lib/api";
import { capitalize, formatDate, formatPrice } from "@/lib/format";
import type { ListingStatus, SellerListing } from "@/types/seller";

const statusStyles: Record<ListingStatus, string> = {
  active: "bg-[#DCFCE7] text-[#15803D]",
  approved: "bg-[#DCFCE7] text-[#15803D]",
  pending: "bg-[#FEF3C7] text-[#B45309]",
  rejected: "bg-[#FEE2E2] text-[#B91C1C]",
  sold: "bg-[#DBEAFE] text-[#1D4ED8]",
};

export default function SellerListingsPage() {
  const { data, error, isLoading, reload } =
    useApiData<SellerListing[]>("/listings/seller/me");
  const [target, setTarget] = useState<SellerListing | null>(null);
  const [isBusy, setIsBusy] = useState(false);
  const [actionError, setActionError] = useState("");
  const listings = data ?? [];

  const handleDelete = async () => {
    if (!target) return;
    setIsBusy(true);
    setActionError("");
    try {
      await apiRequest(`/listings/${target._id}`, { method: "DELETE" });
      reload();
    } catch (err) {
      setActionError(getErrorMessage(err));
    } finally {
      setIsBusy(false);
      setTarget(null);
    }
  };

  const columns: Column<SellerListing>[] = [
    { header: "Title", cell: (listing) => listing.title },
    { header: "Category", cell: (listing) => listing.categoryName || "—" },
    { header: "Price", cell: (listing) => formatPrice(listing.price) },
    {
      header: "Status",
      cell: (listing) => (
        <span
          className={`rounded-full px-2.5 py-1 text-[11.5px] font-bold ${statusStyles[listing.status]}`}
        >
          {listing.status === "approved"
            ? "Active"
            : capitalize(listing.status)}
        </span>
      ),
    },
    { header: "Views", cell: (listing) => listing.views },
    { header: "Created", cell: (listing) => formatDate(listing.createdAt) },
    {
      header: "Actions",
      align: "right",
      cell: (listing) =>
        listing.status === "sold" ? (
          <Link
            href="/dashboard/Seller/sales"
            className="text-[13px] font-semibold whitespace-nowrap text-[#0D7A6F] hover:underline"
          >
            View Order
          </Link>
        ) : (
          <div className="flex justify-end gap-3">
            <Link
              href={`/dashboard/Seller/listings/${listing._id}/edit`}
              className="text-[13px] font-semibold text-[#0D7A6F] hover:underline"
            >
              Edit
            </Link>
            <button
              type="button"
              onClick={() => setTarget(listing)}
              className="cursor-pointer text-[13px] font-semibold text-[#B91C1C] hover:underline"
            >
              Delete
            </button>
          </div>
        ),
    },
  ];

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-[17px] font-bold text-[#0F172A]">
          All Seller Listings{data ? ` (${listings.length} Total)` : ""}
        </h2>
        <Link
          href="/dashboard/Seller/listings/create"
          className="text-[13px] font-semibold text-[#0D7A6F] hover:text-[#095C54] hover:underline"
        >
          Create Listing →
        </Link>
      </div>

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
        rows={listings}
        isLoading={isLoading}
        error={error}
        onRetry={reload}
        emptyMessage="You have not created any listings yet."
      />

      <ConfirmDialog
        open={target !== null}
        title="Delete Listing?"
        description={`"${target?.title ?? ""}" will be removed from the marketplace. Past order records are kept.`}
        confirmLabel="Delete Listing"
        destructive
        isBusy={isBusy}
        onConfirm={handleDelete}
        onClose={() => setTarget(null)}
      />
    </div>
  );
}
