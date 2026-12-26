import Link from "next/link";
import { Circle, Star } from "lucide-react";

const kpiCards = [
  {
    label: "Total Orders Placed",
    valueClass: "text-[#0D7A6F]",
  },
  {
    label: "Total Amount Spent",
    valueClass: "text-[#0F172A]",
  },
  {
    label: "Wishlist Count",
    valueClass: "text-[#D97706]",
  },
];

const timelineSteps = ["Pending", "Confirmed (Paid)", "Shipped", "Delivered"];

export default function BuyerDashboardPage() {
  return (
    <div className="space-y-6">
      {/* KPI Cards (Populated via API) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {kpiCards.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs"
          >
            <p className="text-[13px] font-medium text-[#64748B]">
              {kpi.label}
            </p>
            <p
              className={`mt-2 text-[28px] font-extrabold tracking-tight sm:text-[32px] ${kpi.valueClass}`}
            >
              —
            </p>
            <p className="mt-1.5 text-[12.5px] text-[#94A3B8]">
              Loaded from API
            </p>
          </div>
        ))}
      </div>

      {/* Recent Orders Table */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[17px] font-bold text-[#0F172A]">
            Recent Orders (with Actions)
          </h2>
          <Link
            href="/listings"
            className="text-[13px] font-semibold text-[#0D7A6F] hover:text-[#095C54] hover:underline"
          >
            Browse Listings →
          </Link>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-[13.5px]">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[12px] font-semibold text-[#475569]">
                <th className="px-4 py-3">Order ID</th>
                <th className="px-4 py-3">Listing</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Payment</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-10 text-center text-[13.5px] text-[#64748B]"
                >
                  No orders loaded yet. Orders will appear here from the API.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom 2-Column Summary */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
          <h2 className="text-[16px] font-bold text-[#0F172A]">
            Order Details Timeline
          </h2>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#64748B]">
            {timelineSteps.map((step, index) => (
              <div key={step} className="inline-flex items-center gap-2">
                <span className="inline-flex items-center gap-1">
                  <Circle
                    className="size-3 text-[#94A3B8]"
                    aria-hidden="true"
                  />
                  {step}
                </span>
                {index < timelineSteps.length - 1 && (
                  <span className="text-[#CBD5E1]">→</span>
                )}
              </div>
            ))}
          </div>
          <p className="mt-3 text-[12.5px] text-[#64748B]">
            Select any placed order to track shipping milestones and download
            verified receipts.
          </p>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
          <h2 className="text-[16px] font-bold text-[#0F172A]">
            My Submitted Reviews (1 per delivered order)
          </h2>
          <div className="mt-4 flex items-center gap-2 text-[13px] text-[#64748B]">
            <Star className="size-4 text-[#D97706]" aria-hidden="true" />
            <span>
              Delivered orders will appear here once loaded from the API.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
