"use client";

import Link from "next/link";
import { Smartphone } from "lucide-react";
import { useApiData } from "@/hooks/use-api-data";
import { Skeleton } from "@/components/ui/skeleton";

type HomeCategory = {
  _id: string;
  name: string;
  slug: string;
  listingCount: number;
};

const CategorySection = () => {
  const { data, error, isLoading, reload } =
    useApiData<HomeCategory[]>("/categories");

  return (
    <section className="w-full px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-[24px] font-extrabold tracking-tight text-[#0F172A] sm:text-[28px]">
          Browse by Category
        </h2>

        {error ? (
          <p className="mt-4 text-[14px] text-[#64748B]">
            Categories could not be loaded.{" "}
            <button
              type="button"
              onClick={reload}
              className="cursor-pointer font-semibold text-[#0D7A6F] hover:underline"
            >
              Try again
            </button>
          </p>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {isLoading
              ? [1, 2, 3, 4, 5, 6].map((item) => (
                  <Skeleton key={item} className="h-[158px] rounded-2xl" />
                ))
              : (data ?? []).map((category) => (
                  <Link
                    key={category._id}
                    href={`/listings?category=${category.slug}`}
                    className="flex flex-col items-center rounded-2xl border border-[#E2E8F0] bg-white px-3 py-5 text-center transition-colors hover:border-[#0D7A6F]"
                  >
                    <span className="flex size-[52px] items-center justify-center rounded-full bg-[#E6F5F3] text-[#0D7A6F]">
                      <Smartphone className="size-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-3 text-[15px] font-bold text-[#0F172A]">
                      {category.name}
                    </h3>
                    <p className="mt-2 text-[13px] text-[#64748B]">
                      {category.listingCount.toLocaleString("en-US")}{" "}
                      {category.listingCount === 1 ? "listing" : "listings"}
                    </p>
                  </Link>
                ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default CategorySection;
