"use client";

import { ImageUpload } from "@/components/ImageUpload";
import React, { useState } from "react";
import { BadgeCheck, Loader2 } from "lucide-react";
import { authClient } from "@/lib/auth-client";

const fieldClass =
  "w-full rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0D7A6F] focus:bg-white focus:outline-none";
const labelClass = "mb-1.5 block text-[13.5px] font-semibold text-[#0F172A]";

const SellerProfilePage = () => {
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [notice, setNotice] = useState({ error: "", success: "" });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const text = (key: string) => String(formData.get(key) || "").trim();

    if (text("name").length < 2 || text("businessName").length < 2) {
      setNotice({
        error: "Your name and business name need at least 2 characters.",
        success: "",
      });
      return;
    }

    setIsSaving(true);
    setNotice({ error: "", success: "" });
    try {
      const { error } = await authClient.updateUser({
        name: text("name"),
        image: text("profileImage") || null,
        profileImage: text("profileImage"),
        businessName: text("businessName"),
        businessDescription: text("businessDescription"),
        phone: text("phone"),
        address: text("address"),
      });

      setNotice(
        error
          ? { error: error.message || "Could not save changes.", success: "" }
          : { error: "", success: "Business profile updated." }
      );
    } catch {
      setNotice({ error: "Could not save changes.", success: "" });
    } finally {
      setIsSaving(false);
    }
  };

  const fields = [
    { name: "name", label: "Your Name", value: user?.name },
    {
      name: "businessName",
      label: "Business Name",
      value: user?.businessName,
    },
    { name: "phone", label: "Contact Phone", value: user?.phone },
    { name: "address", label: "Pickup Address", value: user?.address },
  ];

  return (
    <div className="max-w-3xl rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8">
      <h2 className="text-[19px] font-bold text-[#0F172A]">
        Seller Business Information
      </h2>
      <p className="mt-4 flex items-center gap-2.5 rounded-xl bg-[#DBEAFE] px-4 py-3 text-[13.5px] font-medium text-[#1D4ED8]">
        <BadgeCheck className="size-4 shrink-0" aria-hidden="true" />
        Verified Seller Account (Approved by Admin)
      </p>

      {notice.error && (
        <p
          role="alert"
          className="mt-4 rounded-xl bg-[#FEE2E2] px-4 py-3 text-[13.5px] font-medium text-[#B91C1C]"
        >
          {notice.error}
        </p>
      )}
      {notice.success && (
        <p className="mt-4 rounded-xl bg-[#DCFCE7] px-4 py-3 text-[13.5px] font-medium text-[#15803D]">
          {notice.success}
        </p>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {fields.map((field) => (
          <div key={field.name}>
            <label htmlFor={field.name} className={labelClass}>
              {field.label}
            </label>
            <input
              key={field.value || field.name}
              id={field.name}
              name={field.name}
              type="text"
              defaultValue={field.value || ""}
              className={`h-11 ${fieldClass}`}
            />
          </div>
        ))}

        <div>
          <label htmlFor="profileImage" className={labelClass}>
            Profile / Store Logo
          </label>
          <ImageUpload
            key={user?.profileImage || user?.image || "profileImage"}
            id="profileImage"
            name="profileImage"
            initial={[user?.profileImage || user?.image || ""]}
            onUploadingChange={setIsUploading}
          />
        </div>

        <div>
          <label htmlFor="businessDescription" className={labelClass}>
            Business Description
          </label>
          <textarea
            key={user?.businessDescription || "businessDescription"}
            id="businessDescription"
            name="businessDescription"
            rows={4}
            defaultValue={user?.businessDescription || ""}
            className={`resize-none py-3 ${fieldClass}`}
          />
        </div>

        <button
          type="submit"
          disabled={isSaving || isUploading}
          className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#0D7A6F] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#095C54] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSaving && <Loader2 className="size-4 animate-spin" />}
          Update Business Profile
        </button>
      </form>
    </div>
  );
};

export default SellerProfilePage;
