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
import type { AdminListing } from "@/types/admin";
import { capitalize, formatPrice } from "@/lib/format";

export default function AdminListingsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("newest");
  const listings = useApiData<AdminListing[]>(
    queryPath("/admin/listings", { search, status, sort })
  );
  const action = useAdminAction(listings.reload);

  const setListingStatus = (
    listing: AdminListing,
    next: "approved" | "rejected" | "removed",
    label: string
  ) =>
    action.ask({
      title: `${label} listing?`,
      description: `"${listing.title}" will be ${next}.`,
      confirmLabel: label,
      destructive: next !== "approved",
      path: `/admin/listings/${listing._id}/status`,
      method: "PATCH",
      body: { status: next },
    });

  const columns: Column<AdminListing>[] = [
    { header: "Title", cell: (listing) => listing.title },
    { header: "Seller", cell: (listing) => listing.sellerName || "—" },
    { header: "Category", cell: (listing) => listing.categoryName || "—" },
    { header: "Price", cell: (listing) => formatPrice(listing.price) },
    {
      header: "Status",
      cell: (listing) =>
        `${capitalize(listing.status)}${listing.isFeatured ? " ★" : ""}`,
    },
    {
      header: "Actions",
      align: "right",
      cell: (listing) => (
        <div className="flex justify-end gap-3">
          {listing.status === "pending" && (
            <>
              <ActionButton
                onClick={() => setListingStatus(listing, "approved", "Approve")}
              >
                Approve
              </ActionButton>
              <ActionButton
                danger
                onClick={() => setListingStatus(listing, "rejected", "Reject")}
              >
                Reject
              </ActionButton>
            </>
          )}
          {(listing.status === "approved" || listing.status === "active") && (
            <ActionButton
              onClick={() =>
                action.ask({
                  title: listing.isFeatured
                    ? "Unfeature listing?"
                    : "Feature listing?",
                  description: `"${listing.title}"`,
                  confirmLabel: listing.isFeatured ? "Unfeature" : "Feature",
                  path: `/admin/listings/${listing._id}/featured`,
                  method: "PATCH",
                  body: { isFeatured: !listing.isFeatured },
                })
              }
            >
              {listing.isFeatured ? "Unfeature" : "Feature"}
            </ActionButton>
          )}
          {listing.status !== "pending" && (
            <ActionButton
              danger
              onClick={() => setListingStatus(listing, "removed", "Remove")}
            >
              Remove
            </ActionButton>
          )}
        </div>
      ),
    },
  ];

  return (
    <Panel
      title="Platform Listings Moderation"
      error={action.actionError}
      toolbar={
        <>
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search listings"
          />
          <FilterSelect
            label="Filter by status"
            value={status}
            onChange={setStatus}
            options={[
              ["", "All statuses"],
              ["pending", "Pending"],
              ["approved", "Approved"],
              ["rejected", "Rejected"],
              ["sold", "Sold"],
              ["active", "Active"],
            ]}
          />
          <FilterSelect
            label="Sort by"
            value={sort}
            onChange={setSort}
            options={[
              ["newest", "Newest"],
              ["price_asc", "Price: low to high"],
              ["price_desc", "Price: high to low"],
            ]}
          />
        </>
      }
    >
      <DataTable
        columns={columns}
        rows={listings.data ?? []}
        isLoading={listings.isLoading}
        error={listings.error}
        emptyMessage="No listings found."
        onRetry={listings.reload}
      />
      <ConfirmDialog {...action.dialog} />
    </Panel>
  );
}
