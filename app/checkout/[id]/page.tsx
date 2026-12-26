import { redirect } from "next/navigation";
import { getTokenByServer } from "@/lib/GetTokenServer";
import { getListing } from "@/lib/actions/listings";
import CheckoutForm from "./components/CheckoutForm";

const CheckoutPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const token = await getTokenByServer();
  if (!token) redirect("/login");

  const { id } = await params;
  const listing = await getListing(id);

  return <CheckoutForm listing={listing} />;
};

export default CheckoutPage;
