import { getTokenByServer } from "@/lib/GetTokenServer";
import { getAdminListings } from "@/lib/actions/listings";
import ListingsTable from "./components/ListingsTable";

const ListingsPage = async ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) => {
  const query = new URLSearchParams(await searchParams).toString();
  const token = await getTokenByServer();
  const listings = await getAdminListings(query, token);

  return <ListingsTable listings={listings} />;
};

export default ListingsPage;
