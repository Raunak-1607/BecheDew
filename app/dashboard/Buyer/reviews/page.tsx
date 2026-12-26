"use client";

import React, { useState } from "react";
import { CheckCircle2, Star } from "lucide-react";

export default function BuyerReviewsPage() {
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
  };

  return (
    <div className="space-y-6">
      {/* Pending Review Card */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
        <h2 className="text-[17px] font-bold text-[#0F172A]">
          Pending Review — Delivered Order
        </h2>

        <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[13px]">
          <span className="font-medium text-[#B45309]">Rating:</span>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                aria-label={`Rate ${star} out of 5`}
                className="cursor-pointer transition-transform hover:scale-110"
              >
                <Star
                  className={
                    star <= rating
                      ? "size-4 fill-[#D97706] text-[#D97706]"
                      : "size-4 text-[#CBD5E1]"
                  }
                />
              </button>
            ))}
          </div>
          <span className="font-semibold text-[#B45309]">({rating} / 5)</span>
          <span className="text-[#64748B]">
            • One verified review allowed per delivered order
          </span>
        </div>

        {submitted && (
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#DCFCE7] px-4 py-3 text-[13.5px] font-medium text-[#15803D]">
            <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
            <span>
              Review saved! (Will connect to the Express API in the next step.)
            </span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="comment"
              className="mb-1.5 block text-[13.5px] font-semibold text-[#0F172A]"
            >
              Your Comment
            </label>
            <input
              id="comment"
              name="comment"
              type="text"
              required
              placeholder="Solid build quality, seller delivered on time..."
              className="h-11 w-full rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0D7A6F] focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="inline-flex h-10 cursor-pointer items-center justify-center rounded-[10px] bg-[#0D7A6F] px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#095C54]"
          >
            Submit Verified Review
          </button>
        </form>
      </div>

      {/* Submitted Reviews Table */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs sm:p-6">
        <h2 className="text-[17px] font-bold text-[#0F172A]">
          My Submitted Reviews
        </h2>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-[13.5px]">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[12px] font-semibold text-[#475569]">
                <th className="px-4 py-3">Order ID</th>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Seller</th>
                <th className="px-4 py-3">Rating</th>
                <th className="px-4 py-3">Comment</th>
                <th className="px-4 py-3 text-right">Date</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-10 text-center text-[13.5px] text-[#64748B]"
                >
                  You haven&apos;t submitted any verified reviews yet.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
