import Link from "next/link";
import { notFound } from "next/navigation";
import CategoryBanner from "@/components/CategoryBanner";
import ListingCard from "@/components/ListingCard";
import { getCategories } from "@/lib/actions/categories";
import { getListings } from "@/lib/actions/listings";
import { LOAD_ERROR } from "@/lib/messages";

const CategoryPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const query = new URLSearchParams({ category: slug, limit: "12" });
  const [categories, data] = await Promise.all([
    getCategories(),
    getListings(query.toString()),
  ]);
  const category = categories?.find((item) => item.slug === slug);
  if (categories && !category) notFound();

  const listings = data?.items ?? [];

  return (
    <>
      <CategoryBanner
        label="Category"
        title={category?.name ?? "Category"}
        description={
          category
            ? `${category.listingCount.toLocaleString("en-US")} approved ${category.listingCount === 1 ? "listing" : "listings"} • ${category.description}`
            : ""
        }
      />
      <section className="w-full flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center justify-between gap-3 text-[14px] font-semibold text-[#0D7A6F]">
            <Link href="/categories" className="hover:underline">
              ← All categories
            </Link>
            <Link
              href={`/listings?category=${encodeURIComponent(slug)}`}
              className="hover:underline"
            >
              {data && data.total > listings.length
                ? `See all ${data.total} with filters →`
                : "Browse with filters →"}
            </Link>
          </div>

          {listings.length === 0 ? (
            <p className="mt-6 text-[14px] text-[#64748B]">
              {data ? "No listings in this category yet." : LOAD_ERROR}
            </p>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {listings.map((listing) => (
                <ListingCard key={listing._id} listing={listing} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default CategoryPage;
