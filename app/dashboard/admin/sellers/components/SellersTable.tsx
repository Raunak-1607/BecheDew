"use client";

import { ConfirmDialog } from "@/components/seller/confirm-dialog";
import { DataTable, type Column } from "@/components/seller/data-table";

import { ActionButton, FilterSelect, Panel } from "@/components/admin/admin-ui";
import { useAdminAction } from "@/hooks/use-admin-action";
import type { AdminSeller } from "@/types/admin";
import { capitalize } from "@/lib/format";
import { LOAD_ERROR } from "@/lib/messages";
import { banUser, reviewSeller, suspendSeller } from "@/lib/actions/users";
import { useUrlFilters } from "@/hooks/use-url-filters";

const SellersTable = ({ sellers }: { sellers: AdminSeller[] | null }) => {
  const { filters, setFilter } = useUrlFilters();
  const status = filters.status ?? "";
  const action = useAdminAction();

  const review = (seller: AdminSeller, decision: "approve" | "reject") =>
    action.ask({
      title: decision === "approve" ? "Approve seller?" : "Reject seller?",
      description: `${seller.businessName || seller.name}'s application will be ${
        decision === "approve" ? "approved" : "rejected"
      }.`,
      confirmLabel: decision === "approve" ? "Approve" : "Reject",
      destructive: decision === "reject",
      success: `Seller ${decision === "approve" ? "approved" : "rejected"}`,
      send: () => reviewSeller(seller._id, decision),
    });

  const columns: Column<AdminSeller>[] = [
    {
      header: "Business Name",
      cell: (seller) => (
        <div title={seller.businessDescription}>
          <p className="font-semibold">{seller.businessName || "—"}</p>
          <p className="text-[12px] text-[#64748B]">
            {seller.name}
            {seller.isBuyer && " • Buyer applying to sell"}
          </p>
        </div>
      ),
    },
    { header: "Email", cell: (seller) => seller.email },
    {
      header: "NID Document",
      cell: (seller) =>
        /^https?:\/\//i.test(seller.nidOrDocument ?? "") ? (
          <a
            href={seller.nidOrDocument}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#0D7A6F] hover:underline"
          >
            View document
          </a>
        ) : (
          "Not submitted"
        ),
    },
    {
      header: "Status",
      cell: (seller) =>
        seller.isBanned ? "Suspended" : capitalize(seller.sellerStatus),
    },
    {
      header: "Actions",
      align: "right",
      cell: (seller) => (
        <div className="flex justify-end gap-3">
          {!seller.isBanned &&
            seller.sellerStatus === "pending" &&
            seller.sellerAppliedAt && (
              <>
                <ActionButton onClick={() => review(seller, "approve")}>
                  Approve
                </ActionButton>
                <ActionButton danger onClick={() => review(seller, "reject")}>
                  Reject
                </ActionButton>
              </>
            )}
          {!seller.isBanned && seller.sellerStatus === "approved" && (
            <ActionButton
              danger
              onClick={() =>
                action.ask({
                  title: "Suspend seller?",
                  description: `${seller.name} will be signed out and blocked from signing in.`,
                  confirmLabel: "Suspend",
                  destructive: true,
                  success: "Seller suspended",
                  send: () => suspendSeller(seller._id),
                })
              }
            >
              Suspend
            </ActionButton>
          )}
          {seller.isBanned && (
            <ActionButton
              onClick={() =>
                action.ask({
                  title: "Restore seller?",
                  description: `${seller.name} will be able to sign in again.`,
                  confirmLabel: "Restore",
                  success: "Seller restored",
                  send: () => banUser(seller._id, false),
                })
              }
            >
              Restore
            </ActionButton>
          )}
        </div>
      ),
    },
  ];

  return (
    <Panel
      title="Seller Accounts & Applications"
      toolbar={
        <FilterSelect
          label="Filter by status"
          value={status}
          onChange={(value) => setFilter("status", value)}
          options={[
            ["", "All"],
            ["pending", "Pending"],
            ["approved", "Approved"],
            ["rejected", "Rejected"],
          ]}
        />
      }
    >
      <DataTable
        columns={columns}
        rows={sellers ?? []}
        error={sellers ? null : LOAD_ERROR}
        emptyMessage="No sellers found."
      />
      <ConfirmDialog {...action.dialog} />
    </Panel>
  );
};

export default SellersTable;
