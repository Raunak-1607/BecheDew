import { notFound, redirect } from "next/navigation";
import { OrderDetails } from "@/components/orders/order-details";
import { getTokenByServer } from "@/lib/GetTokenServer";
import { getOrder } from "@/lib/actions/orders";

const SellerPurchasePage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const token = await getTokenByServer();
  if (!token) {
    redirect(`/login?callbackUrl=/dashboard/seller/purchases/${id}`);
  }

  const order = await getOrder(id, token);
  if (order === null) notFound();

  return <OrderDetails order={order} backHref="/dashboard/seller/purchases" />;
};

export default SellerPurchasePage;
