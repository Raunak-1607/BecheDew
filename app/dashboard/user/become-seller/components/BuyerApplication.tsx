"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Store } from "lucide-react";
import ApplicationStatus from "@/app/seller-status/components/ApplicationStatus";
import { SellerApplicationForm } from "@/components/SellerApplicationForm";
import type { SellerApplication } from "@/lib/actions/users";
import { openSellerDashboard } from "@/lib/open-seller-dashboard";

// null = never applied, undefined = the request failed.
const BuyerApplication = ({
  application,
}: {
  application: SellerApplication | null | undefined;
}) => {
  const router = useRouter();
  const isApproved = application?.status === "approved";
  const isRejected = application?.status === "rejected";

  useEffect(() => {
    if (isApproved) openSellerDashboard();
  }, [isApproved]);

  if (application !== null && !isRejected) {
    return <ApplicationStatus application={application} />;
  }

  return (
    <div className="max-w-3xl rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8">
      <span
        className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold tracking-wide ${
          isRejected
            ? "bg-[#FEE2E2] text-[#B91C1C]"
            : "bg-[#FEF3C7] text-[#B45309]"
        }`}
      >
        {isRejected ? "STATUS: REJECTED" : "STATUS: ELIGIBLE TO APPLY"}
      </span>

      <h2 className="mt-4 flex items-center gap-2 text-[22px] font-bold text-[#0F172A]">
        <Store className="size-5 shrink-0 text-[#0D7A6F]" aria-hidden="true" />
        <span>Upgrade Your Account to Verified Seller</span>
      </h2>
      <p className="mt-1.5 text-[14px] text-[#64748B]">
        Submit your business details and verification document for admin review
        before creating listings.
      </p>

      <SellerApplicationForm
        application={application}
        onSent={() => router.refresh()}
      />
    </div>
  );
};

export default BuyerApplication;
