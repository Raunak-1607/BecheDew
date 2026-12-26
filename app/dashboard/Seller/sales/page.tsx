"use client";

import { SalesTable } from "@/components/seller/sales-table";
import { useApiData } from "@/hooks/use-api-data";
import type { Order } from "@/types/seller";

export default function SellerSalesPage() {
  const { data, error, isLoading, reload } =
    useApiData<Order[]>("/orders/my-sales");

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs sm:p-6">
      <h2 className="text-[17px] font-bold text-[#0F172A]">
        Incoming Orders for Your Listings
      </h2>
      <SalesTable
        orders={data ?? []}
        isLoading={isLoading}
        error={error}
        reload={reload}
      />
    </div>
  );
}
