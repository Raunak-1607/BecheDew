"use client";

import { toast } from "@heroui/react";
import { ImageUpload } from "@/components/ImageUpload";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Info, Loader2 } from "lucide-react";
import type { ListingCondition, SellerListing } from "@/types/seller";
import { createListing, updateListing } from "@/lib/actions/listings";

type Category = { _id: string; name: string };

const conditions: { value: ListingCondition; label: string }[] = [
  { value: "new", label: "New" },
  { value: "like-new", label: "Like New" },
  { value: "used", label: "Used" },
  { value: "refurbished", label: "Refurbished" },
];

const fieldClass =
  "w-full rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0D7A6F] focus:bg-white focus:outline-none";
const labelClass = "mb-1.5 block text-[13.5px] font-semibold text-[#0F172A]";

const isWebUrl = (value: string) => /^https?:\/\/\S+$/i.test(value);

export const ListingForm = ({
  listing,
  categories,
}: {
  listing?: SellerListing;
  categories: Category[] | null;
}) => {
  const router = useRouter();
  const [categoryId, setCategoryId] = useState(listing?.categoryId ?? "");
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");

    const formData = new FormData(e.currentTarget);
    const text = (key: string) => String(formData.get(key) || "").trim();
    const title = text("title");
    const description = text("description");
    const price = Number(text("price"));
    const location = text("location");
    const images = text("images")
      .split("\n")
      .map((url) => url.trim())
      .filter(Boolean);

    let problem = "";
    if (title.length < 5 || title.length > 120) {
      problem = "Title must be 5 to 120 characters.";
    } else if (description.length < 20 || description.length > 3000) {
      problem = "Description must be 20 to 3000 characters.";
    } else if (!categoryId) {
      problem = "Please select a category.";
    } else if (!Number.isFinite(price) || price <= 0) {
      problem = "Price must be greater than 0.";
    } else if (!location) {
      problem = "Location is required.";
    } else if (images.length < 1 || images.length > 5) {
      problem = "Upload 1 to 5 images.";
    } else if (!images.every(isWebUrl)) {
      problem = "Each image must be a valid http or https URL.";
    }

    if (problem) {
      setErrorMessage(problem);
      return;
    }

    setIsSaving(true);
    const input = {
      title,
      description,
      categoryId,
      condition: text("condition"),
      price,
      location,
      images,
    };
    const res = listing
      ? await updateListing(listing._id, input)
      : await createListing(input);
    if (res.ok) {
      toast.success(listing ? "Listing updated" : "Listing created", {
        description: listing
          ? title
          : "It will be visible after an admin approves it.",
      });
      router.push("/dashboard/seller/listings");
      router.refresh();
    } else {
      const message = res.message || "Please try again.";
      setErrorMessage(message);
      toast.danger("Could not save the listing", { description: message });
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-3xl rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8">
      <h2 className="text-[19px] font-bold text-[#0F172A]">
        {listing ? "Edit Listing" : "Create New Listing"}
      </h2>

      {!listing && (
        <p className="mt-4 flex items-center gap-2.5 rounded-xl bg-[#DBEAFE] px-4 py-3 text-[13.5px] font-medium text-[#1D4ED8]">
          <Info className="size-4 shrink-0" aria-hidden="true" />
          New listings are saved as Pending until Admin approves them.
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
          <label htmlFor="title" className={labelClass}>
            Product Title
          </label>
          <input
            id="title"
            name="title"
            defaultValue={listing?.title}
            placeholder="Sony A6400 Mirrorless Camera with 16-50mm Lens"
            className={`h-11 ${fieldClass}`}
          />
        </div>

        <div>
          <label htmlFor="description" className={labelClass}>
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            defaultValue={listing?.description}
            placeholder="Include age, condition notes, accessories, and warranty info..."
            className={`resize-none py-3 ${fieldClass}`}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="categoryId" className={labelClass}>
              Category
            </label>
            <select
              id="categoryId"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className={`h-11 ${fieldClass}`}
            >
              <option value="">
                {false ? "Loading..." : "Select a category"}
              </option>
              {(categories ?? []).map((category) => (
                <option key={category._id} value={category._id}>
                  {category.name}
                </option>
              ))}
            </select>
            {!categories && (
              <p className="mt-1.5 text-[12.5px] text-[#B91C1C]">
                Categories could not be loaded. {!categories}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="condition" className={labelClass}>
              Condition
            </label>
            <select
              id="condition"
              name="condition"
              defaultValue={listing?.condition ?? "like-new"}
              className={`h-11 ${fieldClass}`}
            >
              {conditions.map((condition) => (
                <option key={condition.value} value={condition.value}>
                  {condition.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="price" className={labelClass}>
              Price (BDT)
            </label>
            <input
              id="price"
              name="price"
              type="number"
              min={1}
              // Stops page scrolling from changing the typed price.
              onWheel={(e) => e.currentTarget.blur()}
              defaultValue={listing?.price}
              placeholder="74000"
              className={`h-11 ${fieldClass}`}
            />
          </div>

          <div>
            <label htmlFor="location" className={labelClass}>
              Location
            </label>
            <input
              id="location"
              name="location"
              defaultValue={listing?.location}
              placeholder="Dhanmondi, Dhaka"
              className={`h-11 ${fieldClass}`}
            />
          </div>
        </div>

        <div>
          <label htmlFor="images" className={labelClass}>
            Product Images (1 to 5)
          </label>
          <ImageUpload
            id="images"
            name="images"
            max={5}
            initial={listing?.images}
            onUploadingChange={setIsUploading}
          />
        </div>

        <button
          type="submit"
          disabled={isSaving || isUploading}
          className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#0D7A6F] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#095C54] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSaving && <Loader2 className="size-4 animate-spin" />}
          {listing ? "Save Changes" : "Submit Listing for Approval"}
        </button>
      </form>
    </div>
  );
};
