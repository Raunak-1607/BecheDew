"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "@heroui/react";
import { ImageUpload } from "@/components/ImageUpload";
import { updateUser } from "@/lib/actions/users";
import { authClient } from "@/lib/auth-client";
import { LOAD_ERROR } from "@/lib/messages";
import type { UserProfile } from "@/types/buyer";

const cardClass =
  "max-w-3xl rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8";
const fieldClass =
  "h-11 w-full rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0D7A6F] focus:bg-white focus:outline-none";
const labelClass = "mb-1.5 block text-[13.5px] font-semibold text-[#0F172A]";

const ProfileForm = ({ user }: { user: UserProfile | null }) => {
  const router = useRouter();
  const { refetch } = authClient.useSession();
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  if (!user) {
    return (
      <p role="alert" className={`${cardClass} text-[14px] text-[#475569]`}>
        {LOAD_ERROR}
      </p>
    );
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const text = (key: string) => String(formData.get(key) || "").trim();
    const profile = {
      name: text("name"),
      phone: text("phone"),
      address: text("address"),
      profileImage: text("profileImage"),
    };

    if (profile.name.length < 2) {
      setErrorMessage("Name must be 2 to 100 characters.");
      return;
    }

    setIsSaving(true);
    setErrorMessage("");
    const res = await updateUser(user._id, profile);
    if (res.ok) {
      // The session is cached in a cookie, so the new name needs a fresh read.
      await refetch({ query: { disableCookieCache: true } });
      toast.success("Profile updated");
      router.refresh();
    } else {
      const message = res.message || "Please try again.";
      setErrorMessage(message);
      toast.danger("Could not save changes", { description: message });
    }
    setIsSaving(false);
  };

  const fields = [
    {
      name: "name",
      label: "Full Name",
      type: "text",
      value: user.name,
      placeholder: "Enter your full name",
    },
    {
      name: "phone",
      label: "Phone Number",
      type: "tel",
      value: user.phone,
      placeholder: "+880 17XX-XXXXXX",
    },
    {
      name: "address",
      label: "Default Shipping Address",
      type: "text",
      value: user.address,
      placeholder: "House, Road, Area, Dhaka",
    },
  ];

  return (
    <div className={cardClass}>
      <h2 className="text-[19px] font-bold text-[#0F172A]">
        Personal Information
      </h2>

      {errorMessage && (
        <p
          role="alert"
          className="mt-4 rounded-xl bg-[#FEE2E2] px-4 py-3 text-[13.5px] font-medium text-[#B91C1C]"
        >
          {errorMessage}
        </p>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {fields.map((field) => (
          <div key={field.name}>
            <label htmlFor={field.name} className={labelClass}>
              {field.label}
            </label>
            <input
              id={field.name}
              name={field.name}
              type={field.type}
              defaultValue={field.value ?? ""}
              placeholder={field.placeholder}
              className={fieldClass}
            />
          </div>
        ))}

        <div>
          <label htmlFor="email" className={labelClass}>
            Email Address (Read-only)
          </label>
          <input
            id="email"
            type="email"
            readOnly
            value={user.email}
            className="h-11 w-full cursor-not-allowed rounded-[10px] border border-[#E2E8F0] bg-[#F1F5F9] px-3.5 text-[14px] text-[#64748B]"
          />
        </div>

        <div>
          <label htmlFor="profileImage" className={labelClass}>
            Profile Image
          </label>
          <ImageUpload
            id="profileImage"
            name="profileImage"
            initial={[user.profileImage ?? ""]}
            onUploadingChange={setIsUploading}
          />
        </div>

        <button
          type="submit"
          disabled={isSaving || isUploading}
          className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#0D7A6F] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#095C54] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSaving && <Loader2 className="size-4 animate-spin" />}
          Save Profile Changes
        </button>
      </form>
    </div>
  );
};

export default ProfileForm;
