"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Hourglass, Loader2, XCircle } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useApiData } from "@/hooks/use-api-data";
import { apiRequest, getErrorMessage } from "@/lib/api";

type SellerApplication = {
  status: "pending" | "approved" | "rejected";
  createdAt: string;
};

const fieldClass =
  "w-full rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0D7A6F] focus:bg-white focus:outline-none";
const labelClass = "mb-1.5 block text-[13.5px] font-semibold text-[#0F172A]";

function ApplicationForm({ accountStatus }: { accountStatus?: string | null }) {
  const application = useApiData<SellerApplication | null>(
    "/users/me/seller-application"
  );
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // A new seller is "pending" before applying, so only trust a sent application.
  const status =
    application.data?.status ??
    (accountStatus === "rejected" ? accountStatus : undefined);
  const hasPendingApplication = application.data?.status === "pending";
  const submittedOn = application.data?.createdAt
    ? new Date(application.data.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");

    const formData = new FormData(e.currentTarget);
    const text = (key: string) => String(formData.get(key) || "").trim();
    const businessName = text("businessName");
    const businessDescription = text("businessDescription");
    const nidOrDocument = text("nidOrDocument");

    if (businessName.length < 2 || businessName.length > 100) {
      setErrorMessage("Business name must be 2 to 100 characters.");
      return;
    }
    if (
      businessDescription.length < 10 ||
      businessDescription.length > 1000
    ) {
      setErrorMessage("Business description must be 10 to 1000 characters.");
      return;
    }
    if (!/^https?:\/\/\S+$/i.test(nidOrDocument)) {
      setErrorMessage("Enter a valid link to your NID or document.");
      return;
    }

    setIsSaving(true);
    try {
      await apiRequest("/users/me/seller-application", {
        method: "PATCH",
        body: JSON.stringify({
          businessName,
          businessDescription,
          nidOrDocument,
        }),
      });
      application.reload();
    } catch (err) {
      setErrorMessage(getErrorMessage(err));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="w-full max-w-[520px] rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-xs sm:p-10">
      <span className="inline-flex items-center rounded-full bg-[#FEF3C7] px-3 py-1 text-[11.5px] font-bold tracking-wide text-[#B45309]">
        SELLER UPGRADE APPLICATION
      </span>

      <h1 className="mt-4 text-[28px] font-extrabold tracking-tight text-[#0F172A] sm:text-[32px]">
        Become a Verified Seller
      </h1>
      <p className="mt-2 text-[14.5px] text-[#475569]">
        Submit your business details &amp; NID document for admin verification.
      </p>

      {status === "pending" && (
        <p className="mt-5 flex items-start gap-2 rounded-xl bg-[#FEF3C7] px-4 py-3 text-[13px] font-semibold text-[#B45309]">
          <Hourglass className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          <span>
            Application Status: Pending Admin Review
            {submittedOn && ` (Submitted ${submittedOn})`}
          </span>
        </p>
      )}
      {status === "rejected" && (
        <p className="mt-5 flex items-start gap-2 rounded-xl bg-[#FEE2E2] px-4 py-3 text-[13px] font-semibold text-[#B91C1C]">
          <XCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          <span>
            Application Status: Rejected. You can update your details and apply
            again.
          </span>
        </p>
      )}

      {errorMessage && (
        <p
          role="alert"
          className="mt-4 rounded-xl bg-[#FEE2E2] px-4 py-3 text-[13.5px] font-medium text-[#B91C1C]"
        >
          {errorMessage}
        </p>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
        <div>
          <label htmlFor="businessName" className={labelClass}>
            Business / Shop Name
          </label>
          <input
            id="businessName"
            name="businessName"
            placeholder="e.g. TechVault Dhaka"
            className={`h-11 ${fieldClass}`}
          />
        </div>

        <div>
          <label htmlFor="businessDescription" className={labelClass}>
            Business Description
          </label>
          <textarea
            id="businessDescription"
            name="businessDescription"
            rows={2}
            placeholder="Describe the pre-owned products you sell..."
            className={`resize-none py-3 ${fieldClass}`}
          />
        </div>

        <div>
          <label htmlFor="nidOrDocument" className={labelClass}>
            NID / Verification Document
          </label>
          <input
            id="nidOrDocument"
            name="nidOrDocument"
            type="url"
            placeholder="Link to your PDF or JPG document"
            className={`h-11 ${fieldClass}`}
          />
        </div>

        <button
          type="submit"
          disabled={isSaving || hasPendingApplication}
          className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#0D7A6F] px-5 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#095C54] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSaving && <Loader2 className="size-4 animate-spin" />}
          {hasPendingApplication
            ? "Application Submitted"
            : "Submit Seller Application"}
        </button>
      </form>
    </div>
  );
}

export default function BecomeSellerPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const isApproved =
    user?.role === "seller" && user.sellerStatus === "approved";
  const isSeller = user?.role === "seller";

  useEffect(() => {
    if (isPending) return;
    if (!user) router.replace("/login?callbackUrl=/become-seller");
    else if (!isSeller) router.replace("/dashboard");
    else if (isApproved) router.replace("/dashboard/Seller");
  }, [isPending, user, isSeller, isApproved, router]);

  return (
    <section className="flex flex-1 items-center justify-center bg-[#F8FAFC] px-4 py-12 sm:px-6 sm:py-16">
      {isPending || !isSeller || isApproved ? (
        <Loader2
          className="size-6 animate-spin text-[#0D7A6F]"
          aria-label="Loading"
        />
      ) : (
        <ApplicationForm accountStatus={user?.sellerStatus} />
      )}
    </section>
  );
}
