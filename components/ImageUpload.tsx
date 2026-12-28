"use client";

import { useState } from "react";
import { Loader2, Upload, X } from "lucide-react";
import { toast } from "@heroui/react";
import { uploadToImgBB } from "@/lib/upload";

type ImageUploadProps = {
  id: string;
  name: string;
  initial?: string[];
  max?: number;
  onUploadingChange?: (isUploading: boolean) => void;
};

// Uploads the chosen files and keeps their URLs in a hidden form field.
export const ImageUpload = ({
  id,
  name,
  initial = [],
  max = 1,
  onUploadingChange,
}: ImageUploadProps) => {
  const [urls, setUrls] = useState(initial.filter(Boolean));
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");

  const setBusy = (busy: boolean) => {
    setIsUploading(busy);
    onUploadingChange?.(busy);
  };

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.currentTarget;
    const files = Array.from(input.files ?? []);
    input.value = "";
    if (!files.length) return;
    // With one slot, a new file replaces the old one.
    const room = max === 1 ? 1 : max - urls.length;
    if (files.length > room) {
      setError(`You can add ${room} more ${room === 1 ? "image" : "images"}.`);
      return;
    }

    setBusy(true);
    setError("");
    let uploaded = 0;
    for (const file of files) {
      try {
        const url = await uploadToImgBB(file);
        setUrls((current) => (max === 1 ? [url] : [...current, url]));
        uploaded += 1;
      } catch (err) {
        const message = err instanceof Error ? err.message : "Try again.";
        setError(message);
        toast.danger("Image upload failed", { description: message });
      }
    }
    if (uploaded) {
      toast.success(
        uploaded === 1 ? "Image uploaded" : `${uploaded} images uploaded`
      );
    }
    setBusy(false);
  };

  const isFull = max > 1 && urls.length >= max;

  return (
    <div>
      <textarea name={name} value={urls.join("\n")} readOnly hidden />

      <div className="flex flex-wrap items-center gap-3">
        {urls.map((url, index) => (
          <div key={`${url}-${index}`} className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={url}
              alt={`Uploaded image ${index + 1}`}
              className="size-20 rounded-xl border border-[#E2E8F0] object-cover"
            />
            <button
              type="button"
              aria-label={`Remove image ${index + 1}`}
              onClick={() =>
                setUrls((current) => current.filter((_, i) => i !== index))
              }
              className="absolute -top-2 -right-2 cursor-pointer rounded-full bg-[#B91C1C] p-1 text-white"
            >
              <X className="size-3" aria-hidden="true" />
            </button>
          </div>
        ))}

        {!isFull && (
          <label className="flex size-20 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] text-[11.5px] font-semibold text-[#0D7A6F] focus-within:border-[#0D7A6F] hover:border-[#0D7A6F]">
            {isUploading ? (
              <Loader2 className="size-5 animate-spin" aria-label="Uploading" />
            ) : (
              <Upload className="size-5" aria-hidden="true" />
            )}
            {isUploading ? "Uploading" : "Upload"}
            <input
              id={id}
              type="file"
              accept="image/*"
              multiple={max > 1}
              disabled={isUploading}
              onChange={handleChange}
              className="sr-only"
            />
          </label>
        )}
      </div>

      {error && (
        <p role="alert" className="mt-2 text-[13px] text-[#B91C1C]">
          {error}
        </p>
      )}
    </div>
  );
};
