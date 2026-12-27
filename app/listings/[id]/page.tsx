import { getTokenByServer } from "@/lib/GetTokenServer";
import { getWishlist } from "@/lib/actions/wishlist";
import { getListing } from "@/lib/actions/listings";
import ListingView from "./components/ListingView";

const ListingDetailsPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const token = await getTokenByServer();
  const [listing, wishlist] = await Promise.all([
    getListing(id),
    token ? getWishlist(token) : null,
  ]);
  const isSaved = wishlist?.some((item) => item._id === id) ?? false;

  return <ListingView listing={listing} isSaved={isSaved} />;
};

export default ListingDetailsPage;
