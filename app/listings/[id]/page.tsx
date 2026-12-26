import { getListing } from "@/lib/actions/listings";
import ListingView from "./components/ListingView";

const ListingDetailsPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const listing = await getListing(id);

  return <ListingView listing={listing} />;
};

export default ListingDetailsPage;
