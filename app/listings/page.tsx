"use client";

import ListingCard from "@/components/ListingCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useApiData } from "@/hooks/use-api-data";
import type { PublicListing } from "@/types/listing";

const ListingsPage = () => {
  const { data, error, isLoading, reload } =
    useApiData<PublicListing[]>("/listings");
  const listings = data ?? [];

  return (
    <section className="w-full flex-1 bg-[#F8FAFC] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-[26px] font-extrabold tracking-tight text-[#0F172A] sm:text-[30px]">
          Browse Listings
        </h1>
        {!isLoading && !error && (
          <p className="mt-1 text-[14px] text-[#64748B]">
            Showing {listings.length} approved{" "}
            {listings.length === 1 ? "listing" : "listings"}
          </p>
        )}

        {error ? (
          <p className="mt-8 text-[14px] text-[#64748B]">
            {error}{" "}
            <button
              type="button"
              onClick={reload}
              className="cursor-pointer font-semibold text-[#0D7A6F] hover:underline"
            >
              Try again
            </button>
          </p>
        ) : !isLoading && listings.length === 0 ? (
          <p className="mt-8 text-[14px] text-[#64748B]">
            No listings are available yet.
          </p>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {isLoading
              ? [1, 2, 3].map((item) => (
                  <Skeleton key={item} className="h-[360px] rounded-2xl" />
                ))
              : listings.map((listing) => (
                  <ListingCard key={listing._id} listing={listing} />
                ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ListingsPage;
