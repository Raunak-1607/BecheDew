import { WishlistGrid } from "@/components/wishlist/wishlist-grid";
import { getTokenByServer } from "@/lib/GetTokenServer";
import { getWishlist } from "@/lib/actions/wishlist";

const BuyerWishlistPage = async () => {
  const token = await getTokenByServer();
  const items = await getWishlist(token);

  return <WishlistGrid items={items} />;
};

export default BuyerWishlistPage;
