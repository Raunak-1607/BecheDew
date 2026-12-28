import { getTokenByServer } from "@/lib/GetTokenServer";
import { getMyListings } from "@/lib/actions/listings";
import MyListingsTable from "./components/MyListingsTable";

const SellerListingsPage = async () => {
  const token = await getTokenByServer();
  const data = await getMyListings(token);

  return <MyListingsTable data={data} />;
};

export default SellerListingsPage;
