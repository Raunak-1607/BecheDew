"use client";

import { ConfirmDialog } from "@/components/seller/confirm-dialog";
import { DataTable, type Column } from "@/components/seller/data-table";

import {
  ActionButton,
  FilterSelect,
  Panel,
  SearchInput,
} from "@/components/admin/admin-ui";
import { useAdminAction } from "@/hooks/use-admin-action";
import type { AdminListing } from "@/types/admin";
import { capitalize, formatPrice } from "@/lib/format";
import { LOAD_ERROR } from "@/lib/messages";
import { featureListing, moderateListing } from "@/lib/actions/listings";
import { useUrlFilters } from "@/hooks/use-url-filters";

const ListingsTable = ({ listings }: { listings: AdminListing[] | null }) => {
  const { filters, setFilter } = useUrlFilters();
  const search = filters.search ?? "";
  const status = filters.status ?? "";
  const sort = filters.sort ?? "newest";
  const action = useAdminAction();

  const setListingStatus = (
    listing: AdminListing,
    next: "approved" | "rejected" | "removed",
    label: string,
  ) =>
    action.ask({
      title: `${label} listing?`,
      description: `"${listing.title}" will be ${next}.`,
      confirmLabel: label,
      destructive: next !== "approved",
      success: `Listing ${next}`,
      send: () => moderateListing(listing._id, next),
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
                  success: listing.isFeatured
                    ? "Listing unfeatured"
                    : "Listing featured",
                  send: () => featureListing(listing._id, !listing.isFeatured),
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
      toolbar={
        <>
          <SearchInput
            value={search}
            onChange={(value) => setFilter("search", value)}
            placeholder="Search listings"
          />
          <FilterSelect
            label="Filter by status"
            value={status}
            onChange={(value) => setFilter("status", value)}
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
            onChange={(value) => setFilter("sort", value)}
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
        rows={listings ?? []}
        error={listings ? null : LOAD_ERROR}
        emptyMessage="No listings found."
      />
      <ConfirmDialog {...action.dialog} />
    </Panel>
  );
};

export default ListingsTable;
