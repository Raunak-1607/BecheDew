"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, XCircle } from "lucide-react";
import { toast } from "@heroui/react";
import { ImageUpload } from "@/components/ImageUpload";
import { authClient } from "@/lib/auth-client";
import { saveSellerApplication } from "@/lib/actions/users";
import type { SellerApplication } from "@/lib/actions/users";

const fieldClass =
  "w-full rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0D7A6F] focus:bg-white focus:outline-none";
const labelClass = "mb-1.5 block text-[13.5px] font-semibold text-[#0F172A]";

const ApplicationForm = ({
  accountStatus,
  application,
}: {
  accountStatus?: string | null;
  application: SellerApplication | null;
}) => {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const isRejected =
    application?.status === "rejected" || accountStatus === "rejected";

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
    if (!nidOrDocument) {
      setErrorMessage("Upload a photo of your NID or document.");
      return;
    }

    setIsSaving(true);
    const res = await saveSellerApplication({
      businessName,
      businessDescription,
      nidOrDocument,
    });
    if (res.ok) {
      toast.success("Application sent", {
        description: "An admin will review your details.",
      });
      router.push("/seller-status");
    } else {
      const message = res.message || "Please try again.";
      setErrorMessage(message);
      toast.danger("Could not send the application", { description: message });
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

      {isRejected && (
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
          <ImageUpload
            id="nidOrDocument"
            name="nidOrDocument"
            onUploadingChange={setIsUploading}
          />
          <p className="mt-2 text-[12.5px] text-[#64748B]">
            Upload a clear photo of your NID or business document (JPG or PNG).
          </p>
        </div>

        <button
          type="submit"
          disabled={isSaving || isUploading}
          className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#0D7A6F] px-5 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#095C54] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSaving && <Loader2 className="size-4 animate-spin" />}
          Submit Seller Application
        </button>
      </form>
    </div>
  );
};

const BecomeSellerView = ({
  application,
}: {
  application: SellerApplication | null;
}) => {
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
    else if (isApproved) router.replace("/dashboard/seller");
  }, [isPending, user, isSeller, isApproved, router]);

  return (
    <section className="flex flex-1 items-center justify-center bg-[#F8FAFC] px-4 py-12 sm:px-6 sm:py-16">
      {isPending || !isSeller || isApproved ? (
        <Loader2
          className="size-6 animate-spin text-[#0D7A6F]"
          aria-label="Loading"
        />
      ) : (
        <ApplicationForm
          accountStatus={user?.sellerStatus}
          application={application}
        />
      )}
    </section>
  );
};

export default BecomeSellerView;
