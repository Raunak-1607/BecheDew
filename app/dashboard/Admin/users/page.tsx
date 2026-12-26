"use client";

import { useState } from "react";
import { ConfirmDialog } from "@/components/seller/confirm-dialog";
import { DataTable, type Column } from "@/components/seller/data-table";

import {
  ActionButton,
  Panel,
  SearchInput,
  queryPath,
} from "@/components/admin/admin-ui";
import { useAdminAction } from "@/hooks/use-admin-action";
import { useApiData } from "@/hooks/use-api-data";
import type { AdminUser } from "@/types/admin";

export default function AdminUsersPage() {
  const [search, setSearch] = useState("");
  const users = useApiData<AdminUser[]>(queryPath("/admin/users", { search }));
  const action = useAdminAction(users.reload);

  const columns: Column<AdminUser>[] = [
    { header: "Name", cell: (user) => user.name },
    { header: "Email", cell: (user) => user.email },
    { header: "Orders", cell: (user) => user.orderCount ?? "—" },
    { header: "Status", cell: (user) => (user.isBanned ? "Banned" : "Active") },
    {
      header: "Admin Actions",
      align: "right",
      cell: (user) => (
        <div className="flex justify-end gap-3">
          {!user.isBanned && (
            <ActionButton
              onClick={() =>
                action.ask({
                  title: "Promote to seller?",
                  description: `${user.name} will become an approved seller.`,
                  confirmLabel: "Promote",
                  path: `/admin/users/${user._id}/promote`,
                  method: "PATCH",
                })
              }
            >
              Promote to Seller
            </ActionButton>
          )}
          <ActionButton
            danger={!user.isBanned}
            onClick={() =>
              action.ask({
                title: user.isBanned ? "Unban user?" : "Ban user?",
                description: user.isBanned
                  ? `${user.name} will be able to sign in again.`
                  : `${user.name} will be signed out and blocked from signing in.`,
                confirmLabel: user.isBanned ? "Unban" : "Ban",
                destructive: !user.isBanned,
                path: `/admin/users/${user._id}/ban`,
                method: "PATCH",
                body: { isBanned: !user.isBanned },
              })
            }
          >
            {user.isBanned ? "Unban" : "Ban"}
          </ActionButton>
        </div>
      ),
    },
  ];

  return (
    <Panel
      title="All User Role Accounts"
      error={action.actionError}
      toolbar={
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search name or email"
        />
      }
    >
      <DataTable
        columns={columns}
        rows={users.data ?? []}
        isLoading={users.isLoading}
        error={users.error}
        emptyMessage="No users found."
        onRetry={users.reload}
      />
      <ConfirmDialog {...action.dialog} />
    </Panel>
  );
}
