import { getTokenByServer } from "@/lib/GetTokenServer";
import { getAdminSellers } from "@/lib/actions/users";
import SellersTable from "./components/SellersTable";

const SellersPage = async ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) => {
  const query = new URLSearchParams(await searchParams).toString();
  const token = await getTokenByServer();
  const sellers = await getAdminSellers(query, token);

  return <SellersTable sellers={sellers} />;
};

export default SellersPage;
