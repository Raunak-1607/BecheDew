import Link from "next/link";
import { ListingForm } from "@/components/seller/listing-form";
import { getTokenByServer } from "@/lib/GetTokenServer";
import { getCategories } from "@/lib/actions/categories";
import { getMyListings } from "@/lib/actions/listings";
import { LOAD_ERROR } from "@/lib/messages";

const EditListingPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const token = await getTokenByServer();
  // Read from the seller's own list, so pending listings can be edited too.
  const [data, categories] = await Promise.all([
    getMyListings(token),
    getCategories(),
  ]);
  const listing = data?.find((item) => item._id === id);

  if (!listing) {
    return (
      <div className="max-w-3xl rounded-2xl border border-[#E2E8F0] bg-white p-8 text-center shadow-xs">
        <p className="text-[14px] text-[#64748B]">
          {data ? "Listing not found." : LOAD_ERROR}
        </p>
        <Link
          href="/dashboard/seller/listings"
          className="mt-3 inline-block text-[13.5px] font-semibold text-[#0D7A6F] hover:underline"
        >
          Back to My Listings
        </Link>
      </div>
    );
  }

  return <ListingForm listing={listing} categories={categories} />;
};

export default EditListingPage;
