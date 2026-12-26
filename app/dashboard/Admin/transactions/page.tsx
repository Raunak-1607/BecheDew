"use client";

import { DataTable, type Column } from "@/components/seller/data-table";
import { Panel } from "@/components/admin/admin-ui";
import { useApiData } from "@/hooks/use-api-data";
import type { Transaction } from "@/types/admin";
import { capitalize, formatPrice } from "@/lib/format";

const columns: Column<Transaction>[] = [
  { header: "Transaction ID", cell: (item) => item.transactionId },
  { header: "Order ID", cell: (item) => item.orderCode },
  {
    header: "Buyer → Seller",
    cell: (item) => `${item.buyerName || "—"} → ${item.sellerName || "—"}`,
  },
  { header: "Amount", cell: (item) => formatPrice(item.amount) },
  { header: "Method", cell: (item) => item.method },
  { header: "Status", cell: (item) => capitalize(item.status) },
];

export default function AdminTransactionsPage() {
  const transactions = useApiData<Transaction[]>("/admin/transactions");

  return (
    <Panel title="Payment Transactions & Platform Revenue Ledger">
      <DataTable
        columns={columns}
        rows={transactions.data ?? []}
        isLoading={transactions.isLoading}
        error={transactions.error}
        emptyMessage="No transactions yet."
        onRetry={transactions.reload}
      />
    </Panel>
  );
}
