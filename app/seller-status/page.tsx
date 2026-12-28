import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getTokenByServer } from "@/lib/GetTokenServer";
import { getSellerApplication } from "@/lib/actions/users";
import { auth } from "@/lib/auth";
import ApplicationStatus from "./components/ApplicationStatus";

const SellerStatusPage = async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login?callbackUrl=/seller-status");
  if (session.user.role === "admin") redirect("/dashboard/admin");
  if (session.user.role !== "seller") redirect("/dashboard/user/become-seller");

  const token = await getTokenByServer();
  const application = await getSellerApplication(token);
  // null = the form was never sent, undefined = the request failed.
  if (application === null) redirect("/become-seller");

  return (
    <section className="flex flex-1 items-center justify-center bg-[#F8FAFC] px-4 py-12 sm:px-6 sm:py-16">
      <ApplicationStatus application={application} />
    </section>
  );
};

export default SellerStatusPage;
