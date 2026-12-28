"use client";

import React, { useState } from "react";
import { CheckCircle2, Store } from "lucide-react";

export default function BuyerBecomeSellerPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
  };

  return (
    <div className="max-w-3xl">
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8">
        <span className="inline-flex items-center rounded-full bg-[#FEF3C7] px-3 py-1 text-[11px] font-bold tracking-wide text-[#B45309]">
          {submitted
            ? "STATUS: PENDING ADMIN REVIEW"
            : "STATUS: ELIGIBLE TO APPLY (OR PENDING / APPROVED / REJECTED)"}
        </span>

        <h2 className="mt-4 flex items-center gap-2 text-[22px] font-bold text-[#0F172A]">
          <Store className="size-5 text-[#0D7A6F]" aria-hidden="true" />
          <span>Upgrade Your Account to Verified Seller</span>
        </h2>
        <p className="mt-1.5 text-[14px] text-[#64748B]">
          Submit your business details and verification document for admin
          review before creating listings.
        </p>

        {submitted && (
          <div className="mt-5 flex items-center gap-2.5 rounded-xl bg-[#DCFCE7] px-4 py-3 text-[13.5px] font-medium text-[#15803D]">
            <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
            <span>
              Seller application submitted! (Will connect to the
              sellerApplications collection next.)
            </span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="businessName"
              className="mb-1.5 block text-[13.5px] font-semibold text-[#0F172A]"
            >
              Business / Shop Name
            </label>
            <input
              id="businessName"
              name="businessName"
              type="text"
              required
              placeholder="e.g. Dhaka Gadget Corner"
              className="h-11 w-full rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0D7A6F] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="businessDescription"
              className="mb-1.5 block text-[13.5px] font-semibold text-[#0F172A]"
            >
              Business Description
            </label>
            <textarea
              id="businessDescription"
              name="businessDescription"
              rows={4}
              required
              placeholder="Selling gently used laptops, phones, and camera gear..."
              className="w-full resize-none rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0D7A6F] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="nidOrDocument"
              className="mb-1.5 block text-[13.5px] font-semibold text-[#0F172A]"
            >
              NID / Verification Document
            </label>
            <input
              id="nidOrDocument"
              name="nidOrDocument"
              type="url"
              required
              placeholder="Upload URL for NID front/back or Trade License (PDF/JPG)"
              className="h-11 w-full rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0D7A6F] focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="inline-flex h-11 cursor-pointer items-center justify-center rounded-[10px] bg-[#0D7A6F] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#095C54]"
          >
            Submit Seller Application for Admin Approval
          </button>
        </form>
      </div>
    </div>
  );
}
