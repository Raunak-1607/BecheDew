"use client";

import React, { useState } from "react";
import { Star } from "lucide-react";
import { toast } from "@heroui/react";
import { DataTable, type Column } from "@/components/seller/data-table";
import { formatDate } from "@/lib/format";
import type { MyReviews } from "@/types/buyer";
import { LOAD_ERROR } from "@/lib/messages";
import { useRouter } from "next/navigation";
import { createReview } from "@/lib/actions/reviews";

type Review = MyReviews["reviews"][number];
type Pending = MyReviews["pending"][number];

const ReviewForm = ({
  order,
  onSaved,
}: {
  order: Pending;
  onSaved: () => void;
}) => {
  const [rating, setRating] = useState(5);
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setIsBusy(true);
    setError("");
    const res = await createReview({
      orderId: order.orderId,
      rating,
      comment: String(form.get("comment") || ""),
    });
    if (res.ok) {
      toast.success("Review submitted", {
        description: "Thank you for your feedback.",
      });
      onSaved();
    } else {
      const message = res.message || "Please try again.";
      setError(message);
      toast.danger("Could not submit the review", { description: message });
      setIsBusy(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 border-t border-[#E2E8F0] pt-4"
    >
      <p className="text-[14px] font-semibold break-words text-[#0F172A]">
        {order.title}{" "}
        <span className="font-normal text-[#64748B]">#{order.orderCode}</span>
      </p>

      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setRating(star)}
            aria-label={`Rate ${star} out of 5`}
            aria-pressed={star === rating}
            className="cursor-pointer p-0.5"
          >
            <Star
              className={
                star <= rating
                  ? "size-5 fill-[#D97706] text-[#D97706]"
                  : "size-5 text-[#CBD5E1]"
              }
            />
          </button>
        ))}
      </div>

      <textarea
        name="comment"
        rows={3}
        required
        minLength={5}
        maxLength={1000}
        aria-label={`Comment for ${order.title}`}
        placeholder="How was the item and the seller?"
        className="block w-full resize-none rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-[14px] focus:border-[#0D7A6F] focus:outline-none"
      />

      {error && (
        <p role="alert" className="text-[13.5px] font-medium text-[#B91C1C]">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isBusy}
        className="inline-flex h-10 cursor-pointer items-center rounded-[10px] bg-[#0D7A6F] px-5 text-[13.5px] font-semibold text-white hover:bg-[#095C54] disabled:opacity-70"
      >
        Submit Review
      </button>
    </form>
  );
};

const columns: Column<Review>[] = [
  { header: "Order ID", cell: (review) => `#${review.orderCode}` },
  { header: "Product", cell: (review) => review.title },
  { header: "Seller", cell: (review) => review.sellerName || "—" },
  { header: "Rating", cell: (review) => `${review.rating} ★` },
  { header: "Comment", cell: (review) => review.comment },
  {
    header: "Date",
    align: "right",
    cell: (review) => formatDate(review.createdAt),
  },
];

const ReviewsView = ({ data }: { data: MyReviews | null }) => {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <div className="space-y-4 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
        <h2 className="text-[17px] font-bold text-[#0F172A]">
          Waiting for Your Review
        </h2>
        {!data?.pending.length ? (
          <p className="text-[13.5px] text-[#64748B]">
            No delivered orders are waiting for a review.
          </p>
        ) : (
          data.pending.map((order) => (
            <ReviewForm key={order.orderId} order={order} onSaved={() => router.refresh()} />
          ))
        )}
      </div>

      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs sm:p-6">
        <h2 className="text-[17px] font-bold text-[#0F172A]">
          My Submitted Reviews
        </h2>
        <DataTable
          columns={columns}
          rows={data?.reviews ?? []}
          error={data ? null : LOAD_ERROR}
          emptyMessage="You have not submitted any reviews yet."
        />
      </div>
    </div>
  );
};

export default ReviewsView;
