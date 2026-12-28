"use client";

import React, { useState } from "react";
import { Loader2, XCircle } from "lucide-react";
import { toast } from "@heroui/react";
import { ImageUpload } from "@/components/ImageUpload";
import { saveSellerApplication } from "@/lib/actions/users";
import type { SellerApplication } from "@/lib/actions/users";

const fieldClass =
  "w-full rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0D7A6F] focus:bg-white focus:outline-none";
const labelClass = "mb-1.5 block text-[13.5px] font-semibold text-[#0F172A]";

// Used on /become-seller and in the buyer dashboard.
export const SellerApplicationForm = ({
  application,
  onSent,
}: {
  application: SellerApplication | null;
  onSent: () => void;
}) => {
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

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
    if (businessDescription.length < 10 || businessDescription.length > 1000) {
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
      onSent();
    } else {
      const message = res.message || "Please try again.";
      setErrorMessage(message);
      toast.danger("Could not send the application", { description: message });
      setIsSaving(false);
    }
  };

  return (
    <>
      {application?.status === "rejected" && (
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

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div>
          <label htmlFor="businessName" className={labelClass}>
            Business / Shop Name
          </label>
          <input
            id="businessName"
            name="businessName"
            defaultValue={application?.businessName}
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
            rows={3}
            defaultValue={application?.businessDescription}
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
    </>
  );
};
