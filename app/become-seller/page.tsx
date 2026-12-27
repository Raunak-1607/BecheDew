import { redirect } from "next/navigation";
import { getTokenByServer } from "@/lib/GetTokenServer";
import { getSellerApplication } from "@/lib/actions/users";
import BecomeSellerView from "./components/BecomeSellerView";

const BecomeSellerPage = async () => {
  const token = await getTokenByServer();
  const application = token ? await getSellerApplication(token) : null;

  // Sent applications are followed on the status page.
  if (application && application.status !== "rejected") {
    redirect("/seller-status");
  }

  return <BecomeSellerView application={application ?? null} />;
};

export default BecomeSellerPage;
