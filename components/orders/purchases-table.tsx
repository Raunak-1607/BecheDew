"use client";

import React, { useState } from "react";
import { ConfirmDialog } from "@/components/seller/confirm-dialog";
import { DataTable, type Column } from "@/components/seller/data-table";
import { useApiData } from "@/hooks/use-api-data";
import { apiRequest, getErrorMessage } from "@/lib/api";
import { capitalize, formatPrice } from "@/lib/format";
import type { Order } from "@/types/seller";

const linkButton =
  "cursor-pointer text-[13px] font-semibold whitespace-nowrap text-[#0D7A6F] hover:underline";

export const PurchasesTable = () => {
  const { data, error, isLoading, reload } =
    useApiData<Order[]>("/orders/my-orders");
  const [deliverTarget, setDeliverTarget] = useState<Order | null>(null);
  const [reviewTarget, setReviewTarget] = useState<Order | null>(null);
  const [cancelTarget, setCancelTarget] = useState<Order | null>(null);
  const [isBusy, setIsBusy] = useState(false);
  const [notice, setNotice] = useState({ error: "", success: "" });

  const run = async (action: () => Promise<unknown>, success: string) => {
    setIsBusy(true);
    setNotice({ error: "", success: "" });
    try {
      await action();
      setNotice({ error: "", success });
      reload();
      return true;
    } catch (err) {
      setNotice({ error: getErrorMessage(err), success: "" });
      return false;
    } finally {
      setIsBusy(false);
    }
  };

  const handleDelivered = async () => {
    if (!deliverTarget) return;
    await run(
      () =>
        apiRequest(`/orders/${deliverTarget._id}/deliver`, { method: "PATCH" }),
      "Order marked as delivered."
    );
    setDeliverTarget(null);
  };

  const handlePay = (order: Order) =>
    run(async () => {
      const { url } = await apiRequest<{ url: string }>("/payments/initiate", {
        method: "POST",
        body: JSON.stringify({ orderId: order._id }),
      });
      window.location.assign(url);
    }, "Opening the payment page…");

  const handleCancel = async () => {
    if (!cancelTarget) return;
    await run(
      () =>
        apiRequest(`/orders/${cancelTarget._id}/cancel`, { method: "PATCH" }),
      "Order cancelled."
    );
    setCancelTarget(null);
  };

  const handleReview = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!reviewTarget) return;
    const formData = new FormData(e.currentTarget);
    const saved = await run(
      () =>
        apiRequest("/reviews", {
          method: "POST",
          body: JSON.stringify({
            orderId: reviewTarget._id,
            rating: Number(formData.get("rating")),
            comment: String(formData.get("comment") || "").trim(),
          }),
        }),
      "Review submitted."
    );
    if (saved) setReviewTarget(null);
  };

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
      cell: (order) => {
        if (order.status === "pending" && order.paymentStatus !== "paid") {
          return (
            <div className="flex justify-end gap-3">
              <button
                type="button"
                disabled={isBusy}
                onClick={() => handlePay(order)}
                className={linkButton}
              >
                Pay Now
              </button>
              <button
                type="button"
                onClick={() => setCancelTarget(order)}
                className="cursor-pointer text-[13px] font-semibold text-[#B91C1C] hover:underline"
              >
                Cancel
              </button>
            </div>
          );
        }
        if (order.status === "shipped") {
          return (
            <button
              type="button"
              onClick={() => setDeliverTarget(order)}
              className={linkButton}
            >
              Mark Delivered
            </button>
          );
        }
        if (order.status === "delivered") {
          return (
            <button
              type="button"
              onClick={() => setReviewTarget(order)}
              className={linkButton}
            >
              Leave Review
            </button>
          );
        }
        return <span className="text-[#94A3B8]">—</span>;
      },
    },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs sm:p-6">
        <h2 className="text-[17px] font-bold text-[#0F172A]">
          Orders Placed by You as a Buyer
        </h2>

        {notice.error && (
          <p
            role="alert"
            className="mt-4 rounded-xl bg-[#FEE2E2] px-4 py-3 text-[13.5px] font-medium text-[#B91C1C]"
          >
            {notice.error}
          </p>
        )}
        {notice.success && (
          <p className="mt-4 rounded-xl bg-[#DCFCE7] px-4 py-3 text-[13.5px] font-medium text-[#15803D]">
            {notice.success}
          </p>
        )}

        <DataTable
          columns={columns}
          rows={data ?? []}
          isLoading={isLoading}
          error={error}
          onRetry={reload}
          emptyMessage="You have not bought anything yet."
        />
      </div>

      {reviewTarget && (
        <form
          key={reviewTarget._id}
          onSubmit={handleReview}
          className="max-w-3xl space-y-4 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs"
        >
          <h2 className="text-[16px] font-bold text-[#0F172A]">
            Review: {reviewTarget.listingSnapshot.title}
          </h2>
          <label className="block text-[13.5px] font-semibold text-[#0F172A]">
            Rating
            <select
              name="rating"
              defaultValue="5"
              className="mt-1.5 block h-11 w-32 rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-[14px]"
            >
              {[5, 4, 3, 2, 1].map((value) => (
                <option key={value} value={value}>
                  {value} / 5
                </option>
              ))}
            </select>
          </label>
          <label className="block text-[13.5px] font-semibold text-[#0F172A]">
            Comment
            <textarea
              name="comment"
              rows={3}
              required
              minLength={5}
              maxLength={1000}
              className="mt-1.5 block w-full resize-none rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-[14px] font-normal focus:border-[#0D7A6F] focus:outline-none"
            />
          </label>
          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={isBusy}
              className="inline-flex h-10 cursor-pointer items-center rounded-[10px] bg-[#0D7A6F] px-5 text-[13.5px] font-semibold text-white hover:bg-[#095C54] disabled:opacity-70"
            >
              Submit Review
            </button>
            <button
              type="button"
              onClick={() => setReviewTarget(null)}
              className="inline-flex h-10 cursor-pointer items-center rounded-[10px] border border-[#CBD5E1] bg-white px-5 text-[13.5px] font-semibold text-[#0F172A] hover:bg-[#F1F5F9]"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <ConfirmDialog
        open={cancelTarget !== null}
        title="Cancel this order?"
        description="The item will be released for other buyers."
        confirmLabel="Cancel Order"
        isBusy={isBusy}
        onConfirm={handleCancel}
        onClose={() => setCancelTarget(null)}
      />

      <ConfirmDialog
        open={deliverTarget !== null}
        title="Mark as delivered?"
        description="Confirm only after you have received the item."
        confirmLabel="Confirm"
        isBusy={isBusy}
        onConfirm={handleDelivered}
        onClose={() => setDeliverTarget(null)}
      />
    </div>
  );
};
