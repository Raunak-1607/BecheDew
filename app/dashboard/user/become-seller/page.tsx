import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getTokenByServer } from "@/lib/GetTokenServer";
import { getSellerApplication } from "@/lib/actions/users";
import { auth } from "@/lib/auth";
import BuyerApplication from "./components/BuyerApplication";

const BuyerBecomeSellerPage = async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login?callbackUrl=/dashboard/user/become-seller");

  const token = await getTokenByServer();
  const application = await getSellerApplication(token);

  return <BuyerApplication application={application} />;
};

export default BuyerBecomeSellerPage;
