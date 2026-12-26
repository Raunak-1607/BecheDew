"use client";

import Link from "next/link";
import { useState } from "react";
import { Hourglass, ShieldAlert, XCircle } from "lucide-react";
import { authClient } from "@/lib/auth-client";

const content = {
  pending: {
    icon: Hourglass,
    tone: "bg-[#FEF3C7] text-[#B45309]",
    title: "Your seller account is pending",
    message:
      "An admin is reviewing your application. Listing creation and seller tools unlock after approval.",
  },
  rejected: {
    icon: XCircle,
    tone: "bg-[#FEE2E2] text-[#B91C1C]",
    title: "Your seller application was rejected",
    message: "Please contact support if you think this was a mistake.",
  },
  unauthorized: {
    icon: ShieldAlert,
    tone: "bg-[#FEE2E2] text-[#B91C1C]",
    title: "Unauthorized access",
    message: "Only approved sellers can open the seller dashboard.",
  },
};

export function SellerStatusScreen({
  variant,
}: {
  variant: keyof typeof content;
}) {
  const [isChecking, setIsChecking] = useState(false);
  const { icon: Icon, tone, title, message } = content[variant];

  // The session is cached in a cookie, so approval needs a fresh read.
  const handleCheckAgain = async () => {
    setIsChecking(true);
    await authClient.getSession({ query: { disableCookieCache: true } });
    window.location.reload();
  };

  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-4 py-16">
      <div className="w-full max-w-lg rounded-2xl border border-[#E2E8F0] bg-white p-8 text-center shadow-xs">
        <span
          className={`mx-auto flex size-12 items-center justify-center rounded-2xl ${tone}`}
        >
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <h1 className="mt-4 text-[24px] font-extrabold text-[#0F172A]">
          {title}
        </h1>
        <p className="mt-2 text-[14px] text-[#64748B]">{message}</p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {variant === "pending" && (
            <button
              type="button"
              onClick={handleCheckAgain}
              disabled={isChecking}
              className="inline-flex h-10 cursor-pointer items-center justify-center rounded-[10px] border border-[#CBD5E1] bg-white px-5 text-[13.5px] font-semibold text-[#0F172A] transition-colors hover:bg-[#F1F5F9] disabled:opacity-70"
            >
              {isChecking ? "Checking..." : "Check status again"}
            </button>
          )}
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-[10px] bg-[#0D7A6F] px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#095C54]"
          >
            Back to Marketplace
          </Link>
        </div>
      </div>
    </section>
  );
}
