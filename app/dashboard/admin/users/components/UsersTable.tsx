"use client";

import { ConfirmDialog } from "@/components/seller/confirm-dialog";
import { DataTable, type Column } from "@/components/seller/data-table";

import { ActionButton, Panel, SearchInput } from "@/components/admin/admin-ui";
import { useAdminAction } from "@/hooks/use-admin-action";
import type { AdminUser } from "@/types/admin";
import { LOAD_ERROR } from "@/lib/messages";
import { banUser, promoteUser } from "@/lib/actions/users";
import { useUrlFilters } from "@/hooks/use-url-filters";

const UsersTable = ({ users }: { users: AdminUser[] | null }) => {
  const { filters, setFilter } = useUrlFilters();
  const search = filters.search ?? "";
  const action = useAdminAction();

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
                  success: `${user.name} is now a seller`,
                  send: () => promoteUser(user._id),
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
                success: `${user.name} is ${user.isBanned ? "unbanned" : "banned"}`,
                send: () => banUser(user._id, !user.isBanned),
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
      toolbar={
        <SearchInput
          value={search}
          onChange={(value) => setFilter("search", value)}
          placeholder="Search name or email"
        />
      }
    >
      <DataTable
        columns={columns}
        rows={users ?? []}
        error={users ? null : LOAD_ERROR}
        emptyMessage="No users found."
      />
      <ConfirmDialog {...action.dialog} />
    </Panel>
  );
};

export default UsersTable;
