import { getTokenByServer } from "@/lib/GetTokenServer";
import { getSellerApplication } from "@/lib/actions/users";
import BecomeSellerView from "./components/BecomeSellerView";

const BecomeSellerPage = async () => {
  const token = await getTokenByServer();
  const application = token ? await getSellerApplication(token) : null;

  return <BecomeSellerView application={application} />;
};

export default BecomeSellerPage;
