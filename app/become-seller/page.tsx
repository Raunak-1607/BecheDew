import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getTokenByServer } from "@/lib/GetTokenServer";
import { getSellerApplication } from "@/lib/actions/users";
import { auth } from "@/lib/auth";
import BecomeSellerView from "./components/BecomeSellerView";

const BecomeSellerPage = async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login?callbackUrl=/become-seller");
  if (session.user.role === "admin") redirect("/dashboard/admin");
  // Buyers apply inside their own dashboard.
  if (session.user.role !== "seller") redirect("/dashboard/user/become-seller");

  const token = await getTokenByServer();
  const application = await getSellerApplication(token);

  // Sent applications are followed on the status page.
  if (application && application.status !== "rejected") {
    redirect("/seller-status");
  }

  return <BecomeSellerView application={application ?? null} />;
};

export default BecomeSellerPage;
