"use client";

import { useState } from "react";
import { ConfirmDialog } from "@/components/seller/confirm-dialog";
import { DataTable, type Column } from "@/components/seller/data-table";

import {
  ActionButton,
  FilterSelect,
  Panel,
  queryPath,
} from "@/components/admin/admin-ui";
import { useAdminAction } from "@/hooks/use-admin-action";
import { useApiData } from "@/hooks/use-api-data";
import type { AdminSeller } from "@/types/admin";
import { capitalize } from "@/lib/format";

export default function AdminSellersPage() {
  const [status, setStatus] = useState("");
  const sellers = useApiData<AdminSeller[]>(
    queryPath("/admin/sellers", { status })
  );
  const action = useAdminAction(sellers.reload);

  const review = (seller: AdminSeller, decision: "approve" | "reject") =>
    action.ask({
      title: decision === "approve" ? "Approve seller?" : "Reject seller?",
      description: `${seller.businessName || seller.name}'s application will be ${
        decision === "approve" ? "approved" : "rejected"
      }.`,
      confirmLabel: decision === "approve" ? "Approve" : "Reject",
      destructive: decision === "reject",
      path: `/admin/sellers/${seller._id}/review`,
      method: "PATCH",
      body: { decision },
    });

  const columns: Column<AdminSeller>[] = [
    {
      header: "Business Name",
      cell: (seller) => (
        <div title={seller.businessDescription}>
          <p className="font-semibold">{seller.businessName || "—"}</p>
          <p className="text-[12px] text-[#64748B]">{seller.name}</p>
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
                  path: `/admin/sellers/${seller._id}/suspend`,
                  method: "PATCH",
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
                  path: `/admin/users/${seller._id}/ban`,
                  method: "PATCH",
                  body: { isBanned: false },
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
      error={action.actionError}
      toolbar={
        <FilterSelect
          label="Filter by status"
          value={status}
          onChange={setStatus}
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
        rows={sellers.data ?? []}
        isLoading={sellers.isLoading}
        error={sellers.error}
        emptyMessage="No sellers found."
        onRetry={sellers.reload}
      />
      <ConfirmDialog {...action.dialog} />
    </Panel>
  );
}
