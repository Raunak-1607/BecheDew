"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function BuyerProfilePage() {
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaved(true);
  };

  return (
    <div className="max-w-3xl">
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8">
        <h2 className="text-[19px] font-bold text-[#0F172A]">
          Personal Information
        </h2>

        {saved && (
          <div className="mt-4 flex items-center gap-2.5 rounded-xl bg-[#DCFCE7] px-4 py-3 text-[13.5px] font-medium text-[#15803D]">
            <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
            <span>
              Profile changes captured! (Will connect to PATCH
              /api/v1/users/:id next.)
            </span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="name"
              className="mb-1.5 block text-[13.5px] font-semibold text-[#0F172A]"
            >
              Full Name
            </label>
            <input
              key={user?.name || "name"}
              id="name"
              name="name"
              type="text"
              defaultValue={user?.name || ""}
              placeholder="Enter your full name"
              className="h-11 w-full rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0D7A6F] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-[13.5px] font-semibold text-[#0F172A]"
            >
              Email Address (Read-only)
            </label>
            <input
              id="email"
              type="email"
              readOnly
              value={user?.email || ""}
              className="h-11 w-full cursor-not-allowed rounded-[10px] border border-[#E2E8F0] bg-[#F1F5F9] px-3.5 text-[14px] text-[#64748B]"
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="mb-1.5 block text-[13.5px] font-semibold text-[#0F172A]"
            >
              Phone Number
            </label>
            <input
              key={user?.phone || "phone"}
              id="phone"
              name="phone"
              type="tel"
              defaultValue={user?.phone || ""}
              placeholder="+880 17XX-XXXXXX"
              className="h-11 w-full rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0D7A6F] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="address"
              className="mb-1.5 block text-[13.5px] font-semibold text-[#0F172A]"
            >
              Default Shipping Address
            </label>
            <input
              key={user?.address || "address"}
              id="address"
              name="address"
              type="text"
              defaultValue={user?.address || ""}
              placeholder="House, Road, Area, Dhaka"
              className="h-11 w-full rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0D7A6F] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="profileImage"
              className="mb-1.5 block text-[13.5px] font-semibold text-[#0F172A]"
            >
              Profile Image URL
            </label>
            <input
              key={user?.profileImage || user?.image || "avatar"}
              id="profileImage"
              name="profileImage"
              type="url"
              defaultValue={user?.profileImage || user?.image || ""}
              placeholder="https://..."
              className="h-11 w-full rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0D7A6F] focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="inline-flex h-11 cursor-pointer items-center justify-center rounded-[10px] bg-[#0D7A6F] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#095C54]"
          >
            Save Profile Changes
          </button>
        </form>
      </div>
    </div>
  );
}
