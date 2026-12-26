import Link from "next/link";
import { Circle, Download, PackageCheck } from "lucide-react";

const timelineSteps = ["Pending", "Confirmed & Paid", "Shipped", "Delivered"];

export default function BuyerOrdersPage() {
  return (
    <div className="space-y-6">
      {/* All Placed Orders Table */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[17px] font-bold text-[#0F172A]">
            All Placed Orders
          </h2>
          <Link
            href="/listings"
            className="text-[13px] font-semibold text-[#0D7A6F] hover:text-[#095C54] hover:underline"
          >
            Browse Listings →
          </Link>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-[13.5px]">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[12px] font-semibold text-[#475569]">
                <th className="px-4 py-3">Order ID</th>
                <th className="px-4 py-3">Listing Title</th>
                <th className="px-4 py-3">Seller</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Payment</th>
                <th className="px-4 py-3">Order Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-10 text-center text-[13.5px] text-[#64748B]"
                >
                  No orders loaded yet. Orders will appear here from the API
                  once placed.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Tracking Timeline */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
        <h2 className="text-[16px] font-bold text-[#0F172A]">
          Order Tracking Timeline
        </h2>
        <div className="mt-4 flex flex-wrap items-center gap-2.5 text-[13.5px] font-medium text-[#64748B]">
          {timelineSteps.map((label, index) => (
            <div key={label} className="inline-flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5">
                <Circle
                  className="size-3.5 text-[#94A3B8]"
                  aria-hidden="true"
                />
                {label}
              </span>
              {index < timelineSteps.length - 1 && (
                <span className="text-[#CBD5E1]">→</span>
              )}
            </div>
          ))}
        </div>

        <p className="mt-3 text-[13px] text-[#64748B]">
          Select an order to view live tracking status, confirm delivery, and
          download your verified PDF receipt.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled
            className="inline-flex h-10 cursor-not-allowed items-center justify-center gap-2 rounded-[10px] bg-[#0D7A6F] px-5 text-[13.5px] font-semibold text-white opacity-60"
          >
            <PackageCheck className="size-4" aria-hidden="true" />
            <span>Mark as Delivered</span>
          </button>

          <button
            type="button"
            disabled
            className="inline-flex h-10 cursor-not-allowed items-center justify-center gap-2 rounded-[10px] border border-[#CBD5E1] bg-white px-5 text-[13.5px] font-semibold text-[#0F172A] opacity-60"
          >
            <Download className="size-4" aria-hidden="true" />
            <span>Download PDF Receipt</span>
          </button>
        </div>
      </div>
    </div>
  );
}
