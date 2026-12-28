"use client";

import { useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import ListingCard from "@/components/ListingCard";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import FilterSidebar, { type Filters } from "@/components/listings/FilterSidebar";
import Pagination from "@/components/listings/Pagination";
import { Skeleton } from "@/components/ui/skeleton";
import type { ListingPage } from "@/types/listing";
import { LOAD_ERROR } from "@/lib/messages";
import type { Category } from "@/types/admin";

const sortOptions: [string, string][] = [
  ["newest", "Newest"],
  ["price_asc", "Price Low → High"],
  ["price_desc", "Price High → Low"],
  ["popular", "Most Viewed"],
];

const emptyFilters: Filters = {
  category: "",
  minPrice: "",
  maxPrice: "",
  condition: "",
  location: "",
};

const gridClass = "mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3";

const toTitle = (slug: string) =>
  slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

// The URL holds the filters, so a refresh or shared link keeps them.
const BrowseListings = ({
  data,
  categories,
}: {
  data: ListingPage | null;
  categories: (Category & { slug: string })[] | null;
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [isLoading, startTransition] = useTransition();

  const query = searchParams.toString();
  const read = (key: string) => searchParams.get(key) ?? "";

  const update = (changes: Record<string, string>) => {
    const next = new URLSearchParams(query);
    Object.entries(changes).forEach(([key, value]) =>
      value ? next.set(key, value) : next.delete(key)
    );
    const nextQuery = next.toString();
    startTransition(() => {
      router.push(nextQuery ? `${pathname}?${nextQuery}` : pathname, {
        scroll: false,
      });
    });
  };

  const filters: Filters = {
    category: read("category"),
    minPrice: read("minPrice"),
    maxPrice: read("maxPrice"),
    condition: read("condition"),
    location: read("location"),
  };
  const search = read("search");
  const categoryNames = filters.category
    .split(",")
    .filter(Boolean)
    .map(toTitle)
    .join(", ");
  const listings = data?.items ?? [];
  const start = data && data.total ? (data.page - 1) * data.limit + 1 : 0;

  return (
    <section className="w-full flex-1 bg-[#F8FAFC] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">
        <aside>
          <button
            type="button"
            onClick={() => setShowFilters((open) => !open)}
            aria-expanded={showFilters}
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-[10px] border border-[#E2E8F0] bg-white px-4 text-[13.5px] font-semibold text-[#0F172A] lg:hidden"
          >
            <SlidersHorizontal className="size-4" aria-hidden="true" />
            Filters
          </button>
          <div className={`mt-3 lg:mt-0 lg:block ${showFilters ? "" : "hidden"}`}>
            {/* The key refreshes the fields when the URL changes. */}
            <FilterSidebar
              key={query}
              initial={filters}
              categories={categories}
              onApply={(next) => {
                setShowFilters(false);
                update({ ...next, page: "" });
              }}
              onClear={() => update({ ...emptyFilters, search: "", page: "" })}
            />
          </div>
        </aside>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3">
            <h1 className="text-[14px] font-bold text-[#0F172A]">
              {isLoading || !data
                ? "Browse Listings"
                : `Showing ${start}–${start ? start + listings.length - 1 : 0} of ${data.total} approved ${data.total === 1 ? "listing" : "listings"}${categoryNames ? ` in ${categoryNames}` : ""}${search ? ` for “${search}”` : ""}`}
            </h1>
            <label className="flex items-center gap-2 text-[12.5px] font-semibold text-[#475569]">
              Sort by:
              <select
                value={read("sort") || "newest"}
                onChange={(e) => update({ sort: e.target.value, page: "" })}
                className="h-9 cursor-pointer rounded-full bg-[#F1F5F9] px-3 text-[12.5px] font-semibold text-[#0F172A] focus:outline-none"
              >
                {sortOptions.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {isLoading ? (
            <div className={gridClass}>
              {[1, 2, 3].map((item) => (
                <Skeleton key={item} className="h-[380px] rounded-2xl" />
              ))}
            </div>
          ) : !data ? (
            <p className="mt-8 text-[14px] text-[#64748B]">
              {LOAD_ERROR}{" "}
              <button
                type="button"
                onClick={() => router.refresh()}
                className="cursor-pointer font-semibold text-[#0D7A6F] hover:underline"
              >
                Try again
              </button>
            </p>
          ) : listings.length === 0 ? (
            <p className="mt-8 text-[14px] text-[#64748B]">
              No listings match these filters.
            </p>
          ) : (
            <>
              {/* A new key plays the animation again for new results. */}
              <RevealGroup key={query} className={gridClass}>
                {listings.map((listing) => (
                  <RevealItem key={listing._id} className="grid" isLifted>
                    <ListingCard listing={listing} />
                  </RevealItem>
                ))}
              </RevealGroup>
              {data && data.totalPages > 1 && (
                <Pagination
                  page={data.page}
                  totalPages={data.totalPages}
                  onChange={(page) =>
                    update({ page: page > 1 ? String(page) : "" })
                  }
                />
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default BrowseListings;
