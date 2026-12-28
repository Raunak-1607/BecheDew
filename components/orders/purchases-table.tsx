"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { OrderActions } from "@/components/orders/order-actions";
import { DataTable, type Column } from "@/components/seller/data-table";
import { capitalize, formatPrice } from "@/lib/format";
import { LOAD_ERROR } from "@/lib/messages";
import type { Order } from "@/types/seller";

export const PurchasesTable = ({ orders }: { orders: Order[] | null }) => {
  // Buyers and sellers see this table under different addresses.
  const pathname = usePathname();

  const columns: Column<Order>[] = [
    { header: "Order ID", cell: (order) => `#${order.orderCode}` },
    { header: "Listing", cell: (order) => order.listingSnapshot.title },
    { header: "Seller", cell: (order) => order.sellerName || "—" },
    { header: "Amount", cell: (order) => formatPrice(order.amount) },
    { header: "Payment", cell: (order) => capitalize(order.paymentStatus) },
    { header: "Status", cell: (order) => capitalize(order.status) },
    {
      header: "Action",
      align: "right",
      cell: (order) => (
        <div className="flex items-center justify-end gap-3">
          <OrderActions order={order} />
          <Link
            href={`${pathname}/${order._id}`}
            className="text-[13px] font-semibold whitespace-nowrap text-[#0F172A] hover:underline"
          >
            View Details
          </Link>
        </div>
      ),
    },
  ];

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs sm:p-6">
      <h2 className="text-[17px] font-bold text-[#0F172A]">
        Orders Placed by You as a Buyer
      </h2>

      <DataTable
        columns={columns}
        rows={orders ?? []}
        error={orders ? null : LOAD_ERROR}
        emptyMessage="You have not bought anything yet."
      />
    </div>
  );
};
