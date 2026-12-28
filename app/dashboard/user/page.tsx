import { getTokenByServer } from "@/lib/GetTokenServer";
import { getUserOverview } from "@/lib/actions/analytics";
import BuyerOverviewView from "./components/BuyerOverviewView";

const BuyerDashboardPage = async () => {
  const token = await getTokenByServer();
  const data = await getUserOverview(token);

  return <BuyerOverviewView data={data} />;
};

export default BuyerDashboardPage;
