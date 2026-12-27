"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, CheckCircle2, Hourglass, X, XCircle } from "lucide-react";
import type { SellerApplication } from "@/lib/actions/users";
import { authClient } from "@/lib/auth-client";
import { formatDate } from "@/lib/format";
import { LOAD_ERROR } from "@/lib/messages";

const content = {
  pending: {
    icon: Hourglass,
    tone: "bg-[#FEF3C7] text-[#B45309]",
    label: "Pending Review",
    title: "Your application is under review",
    message:
      "An admin is checking your details. Seller tools unlock after approval.",
    result: "Waiting for a decision",
  },
  approved: {
    icon: CheckCircle2,
    tone: "bg-[#DCFCE7] text-[#15803D]",
    label: "Approved",
    title: "You are a verified seller",
    message: "Your application was approved. You can start listing products.",
    result: "Application approved",
  },
  rejected: {
    icon: XCircle,
    tone: "bg-[#FEE2E2] text-[#B91C1C]",
    label: "Rejected",
    title: "Your application was rejected",
    message: "You can correct your details and apply again.",
    result: "Application rejected",
  },
};

const primaryButton =
  "inline-flex h-11 cursor-pointer items-center justify-center rounded-[10px] bg-[#0D7A6F] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#095C54] disabled:opacity-70";

const ApplicationStatus = ({
  application,
}: {
  application?: SellerApplication;
}) => {
  const router = useRouter();
  const [isChecking, startTransition] = useTransition();
  const [isOpening, setIsOpening] = useState(false);

  const checkAgain = () => startTransition(() => router.refresh());

  // The session is cached in a cookie, so approval needs a fresh read.
  const openDashboard = async () => {
    setIsOpening(true);
    await authClient.getSession({ query: { disableCookieCache: true } });
    window.location.assign("/dashboard/Seller");
  };

  const checkButton = (
    <button
      type="button"
      onClick={checkAgain}
      disabled={isChecking}
      className={primaryButton}
    >
      {isChecking ? "Checking..." : "Check status again"}
    </button>
  );

  if (!application) {
    return (
      <div className="w-full max-w-[560px] rounded-2xl border border-[#E2E8F0] bg-white p-8 text-center shadow-xs">
        <p role="alert" className="mb-5 text-[14.5px] text-[#475569]">
          {LOAD_ERROR}
        </p>
        {checkButton}
      </div>
    );
  }

  const { status, businessName, businessDescription, createdAt } = application;
  const { icon: Icon, tone, label, title, message, result } = content[status];
  const isDecided = status !== "pending";

  const steps = [
    {
      title: "Application submitted",
      note: formatDate(createdAt),
      isDone: true,
    },
    {
      title: "Admin review",
      note: isDecided ? "Completed" : "In progress",
      isDone: isDecided,
    },
    { title: "Decision", note: result, isDone: isDecided },
  ];

  return (
    <div className="w-full max-w-[560px] rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-xs sm:p-10">
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-bold ${tone}`}
      >
        <Icon className="size-3.5" aria-hidden="true" />
        {label}
      </span>
      <h1 className="mt-4 text-[26px] font-extrabold tracking-tight text-[#0F172A] sm:text-[30px]">
        {title}
      </h1>
      <p className="mt-2 text-[14.5px] text-[#475569]">{message}</p>

      <ol className="mt-7">
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1;
          const isRejected = isLast && status === "rejected";
          const dotClass = isRejected
            ? "border-[#B91C1C] bg-[#B91C1C] text-white"
            : step.isDone
              ? "border-[#0D7A6F] bg-[#0D7A6F] text-white"
              : "border-[#CBD5E1] bg-white text-[#64748B]";
          const StepIcon = isRejected ? X : Check;

          return (
            <li key={step.title} className="flex gap-4">
              <div className="flex flex-col items-center">
                <span
                  className={`flex size-7 shrink-0 items-center justify-center rounded-full border-2 text-[12px] font-bold ${dotClass}`}
                >
                  {step.isDone ? (
                    <StepIcon className="size-3.5" aria-hidden="true" />
                  ) : (
                    index + 1
                  )}
                </span>
                {!isLast && (
                  <span
                    className={`w-0.5 flex-1 ${steps[index + 1].isDone ? "bg-[#0D7A6F]" : "bg-[#E2E8F0]"}`}
                  />
                )}
              </div>
              <div className={isLast ? "" : "pb-6"}>
                <p className="text-[14.5px] font-semibold text-[#0F172A]">
                  {step.title}
                </p>
                <p className="mt-0.5 text-[13px] text-[#64748B]">{step.note}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <dl className="mt-7 space-y-3 border-t border-[#E2E8F0] pt-5 text-[14px]">
        <div>
          <dt className="text-[12.5px] text-[#64748B]">Business name</dt>
          <dd className="mt-0.5 font-semibold break-words text-[#0F172A]">
            {businessName}
          </dd>
        </div>
        <div>
          <dt className="text-[12.5px] text-[#64748B]">Business description</dt>
          <dd className="mt-0.5 break-words whitespace-pre-line text-[#475569]">
            {businessDescription}
          </dd>
        </div>
      </dl>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        {status === "pending" && checkButton}
        {status === "approved" && (
          <button
            type="button"
            onClick={openDashboard}
            disabled={isOpening}
            className={primaryButton}
          >
            {isOpening ? "Opening..." : "Open Seller Dashboard"}
          </button>
        )}
        {status === "rejected" && (
          <Link href="/become-seller" className={primaryButton}>
            Update and Apply Again
          </Link>
        )}
        <Link
          href="/"
          className="inline-flex h-11 items-center justify-center rounded-[10px] border border-[#CBD5E1] bg-white px-5 text-[14px] font-semibold text-[#0F172A] transition-colors hover:bg-[#F1F5F9]"
        >
          Back to Marketplace
        </Link>
      </div>
    </div>
  );
};

export default ApplicationStatus;
