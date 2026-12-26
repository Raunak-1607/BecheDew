"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ListingForm } from "@/components/seller/listing-form";
import { Skeleton } from "@/components/ui/skeleton";
import { useApiData } from "@/hooks/use-api-data";
import type { SellerListing } from "@/types/seller";

export default function EditListingPage() {
  const { id } = useParams<{ id: string }>();
  // Read from the seller's own list, so pending listings can be edited too.
  const { data, error, isLoading } =
    useApiData<SellerListing[]>("/listings/seller/me");
  const listing = data?.find((item) => item._id === id);

  if (isLoading) return <Skeleton className="h-96 w-full max-w-3xl" />;

  if (!listing) {
    return (
      <div className="max-w-3xl rounded-2xl border border-[#E2E8F0] bg-white p-8 text-center shadow-xs">
        <p className="text-[14px] text-[#64748B]">
          {error || "Listing not found."}
        </p>
        <Link
          href="/dashboard/Seller/listings"
          className="mt-3 inline-block text-[13.5px] font-semibold text-[#0D7A6F] hover:underline"
        >
          Back to My Listings
        </Link>
      </div>
    );
  }

  return <ListingForm listing={listing} />;
}
