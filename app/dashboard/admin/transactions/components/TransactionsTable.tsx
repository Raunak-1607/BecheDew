"use client";

import { DataTable, type Column } from "@/components/seller/data-table";
import { Panel } from "@/components/admin/admin-ui";
import type { Transaction } from "@/types/admin";
import { capitalize, formatPrice } from "@/lib/format";
import { LOAD_ERROR } from "@/lib/messages";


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

const TransactionsTable = ({
  transactions,
}: {
  transactions: Transaction[] | null;
}) => {

  return (
    <Panel title="Payment Transactions & Platform Revenue Ledger">
      <DataTable
        columns={columns}
        rows={transactions ?? []}
        error={transactions ? null : LOAD_ERROR}
        emptyMessage="No transactions yet."
      />
    </Panel>
  );
};

export default TransactionsTable;
