import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import ListingCard from "@/components/ListingCard";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Skeleton } from "@/components/ui/skeleton";
import { getListings } from "@/lib/actions/listings";

const gridClass = "mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4";

const FeaturedGrid = async () => {
  await connection();
  // The API puts featured listings first when sorting by newest.
  const data = await getListings("sort=newest&limit=4");
  const featured = data?.items.filter((listing) => listing.isFeatured) ?? [];

  if (featured.length === 0) {
    return (
      <p className="mt-4 text-[14px] text-[#64748B]">
        {data
          ? "No featured listings right now. Please check back soon."
          : "Featured listings could not be loaded. Please refresh the page."}
      </p>
    );
  }

  return (
    <RevealGroup className={gridClass}>
      {featured.map((listing) => (
        <RevealItem key={listing._id} className="grid" isLifted>
          <ListingCard listing={listing} />
        </RevealItem>
      ))}
    </RevealGroup>
  );
};

const FeaturedSkeleton = () => (
  <div className={gridClass}>
    {[1, 2, 3, 4].map((item) => (
      <Skeleton key={item} className="h-[380px] rounded-2xl" />
    ))}
  </div>
);

const FeaturedListings = () => (
  <section className="w-full px-4 py-12 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-[24px] font-extrabold tracking-tight text-[#0F172A] sm:text-[28px]">
          Featured Listings
        </h2>
        <Link
          href="/listings"
          className="shrink-0 text-[14px] font-semibold text-[#0D7A6F] hover:underline"
        >
          View All →
        </Link>
      </div>
      <Suspense fallback={<FeaturedSkeleton />}>
        <FeaturedGrid />
      </Suspense>
    </div>
  </section>
);

export default FeaturedListings;
