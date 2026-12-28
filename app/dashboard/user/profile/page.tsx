import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getTokenByServer } from "@/lib/GetTokenServer";
import { getUser } from "@/lib/actions/users";
import { auth } from "@/lib/auth";
import ProfileForm from "./components/ProfileForm";

const BuyerProfilePage = async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login?callbackUrl=/dashboard/user/profile");

  const token = await getTokenByServer();
  const user = await getUser(session.user.id, token);

  return <ProfileForm user={user} />;
};

export default BuyerProfilePage;
