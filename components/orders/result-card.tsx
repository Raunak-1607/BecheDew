"use client";

import React from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

type ResultCardProps = { title: string; children: React.ReactNode };

// Shared frame for the two pages Stripe sends buyers back to.
export const ResultCard = ({ title, children }: ResultCardProps) => {
  const { data: session } = authClient.useSession();
  const isSeller = (session?.user as { role?: string })?.role === "seller";

  return (
    <section className="w-full flex-1 bg-[#F8FAFC] px-4 py-16">
      <div className="mx-auto max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-8 text-center shadow-xs">
        <h1 className="text-[22px] font-extrabold text-[#0F172A]">{title}</h1>
        <div className="mt-3 text-[14px] text-[#475569]">{children}</div>
        <div className="mt-6 flex justify-center gap-5 text-[14px] font-semibold text-[#0D7A6F]">
          <Link
            href={
              isSeller
                ? "/dashboard/Seller/purchases"
                : "/dashboard/Buyer/orders"
            }
            className="hover:underline"
          >
            View my orders
          </Link>
          <Link href="/listings" className="hover:underline">
            Keep browsing
          </Link>
        </div>
      </div>
    </section>
  );
};
