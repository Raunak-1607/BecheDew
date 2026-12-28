"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "@heroui/react";
import { ConfirmDialog } from "@/components/seller/confirm-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cancelOrder, deliverOrder } from "@/lib/actions/orders";
import { startCheckout } from "@/lib/actions/payments";
import { createReview } from "@/lib/actions/reviews";
import type { ActionResult } from "@/types/api";
import type { Order } from "@/types/seller";

const styles = {
  link: {
    main: "cursor-pointer text-[13px] font-semibold whitespace-nowrap text-[#0D7A6F] hover:underline disabled:opacity-70",
    danger:
      "cursor-pointer text-[13px] font-semibold whitespace-nowrap text-[#B91C1C] hover:underline",
  },
  button: {
    main: "inline-flex h-10 cursor-pointer items-center rounded-[10px] bg-[#0D7A6F] px-5 text-[13.5px] font-semibold text-white hover:bg-[#095C54] disabled:opacity-70",
    danger:
      "inline-flex h-10 cursor-pointer items-center rounded-[10px] border border-[#FECACA] bg-white px-5 text-[13.5px] font-semibold text-[#B91C1C] hover:bg-[#FEE2E2]",
  },
};

// What the buyer can do with an order. Used in the table and on its page.
export const OrderActions = ({
  order,
  look = "link",
}: {
  order: Order;
  look?: keyof typeof styles;
}) => {
  const router = useRouter();
  const [open, setOpen] = useState<"cancel" | "deliver" | "review" | null>(
    null
  );
  const [isBusy, setIsBusy] = useState(false);
  const style = styles[look];
  const close = () => setOpen(null);

  const run = async (action: () => Promise<ActionResult>, success: string) => {
    setIsBusy(true);
    const res = await action();
    setIsBusy(false);
    if (!res.ok) {
      toast.danger("Something went wrong", {
        description: res.message || "Please try again.",
      });
      return;
    }
    toast.success(success);
    close();
    router.refresh();
  };

  const handlePay = async () => {
    setIsBusy(true);
    const res = await startCheckout(order._id);
    if (res.ok && res.data) {
      window.location.assign(res.data.url);
      return;
    }
    toast.danger("Could not start the payment", { description: res.message });
    setIsBusy(false);
  };

  const handleReview = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    run(
      () =>
        createReview({
          orderId: order._id,
          rating: Number(formData.get("rating")),
          comment: String(formData.get("comment") || "").trim(),
        }),
      "Review submitted"
    );
  };

  const canPay = order.status === "pending" && order.paymentStatus !== "paid";
  const isDelivered = order.status === "delivered";

  return (
    <>
      {canPay && (
        <>
          <button
            type="button"
            disabled={isBusy}
            onClick={handlePay}
            className={style.main}
          >
            Pay Now
          </button>
          <button
            type="button"
            onClick={() => setOpen("cancel")}
            className={style.danger}
          >
            Cancel
          </button>
        </>
      )}
      {order.status === "shipped" && (
        <button
          type="button"
          onClick={() => setOpen("deliver")}
          className={style.main}
        >
          Mark as Delivered
        </button>
      )}
      {isDelivered && !order.isReviewed && (
        <button
          type="button"
          onClick={() => setOpen("review")}
          className={style.main}
        >
          Leave a Review
        </button>
      )}
      {isDelivered && order.isReviewed && (
        <span className="text-[13px] font-semibold text-[#15803D]">
          Reviewed
        </span>
      )}

      <ConfirmDialog
        open={open === "cancel"}
        title="Cancel this order?"
        description="The item will be released for other buyers."
        confirmLabel="Cancel Order"
        destructive
        isBusy={isBusy}
        onConfirm={() => run(() => cancelOrder(order._id), "Order cancelled")}
        onClose={close}
      />
      <ConfirmDialog
        open={open === "deliver"}
        title="Have you received this item?"
        description={`Order #${order.orderCode} will be marked as delivered. This cannot be undone.`}
        confirmLabel="Yes, I received it"
        isBusy={isBusy}
        onConfirm={() =>
          run(() => deliverOrder(order._id), "Order marked as delivered")
        }
        onClose={close}
      />

      <Dialog
        open={open === "review"}
        onOpenChange={(next) => {
          if (!next && !isBusy) close();
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Leave a Review</DialogTitle>
            <DialogDescription>{order.listingSnapshot.title}</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleReview} className="space-y-4 text-left">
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
                placeholder="How was the item and the seller?"
                className="mt-1.5 block w-full resize-none rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-[14px] font-normal focus:border-[#0D7A6F] focus:outline-none"
              />
            </label>
            <button
              type="submit"
              disabled={isBusy}
              className={styles.button.main}
            >
              {isBusy ? "Sending..." : "Submit Review"}
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};
