import { PurchasesTable } from "@/components/orders/purchases-table";
import { getTokenByServer } from "@/lib/GetTokenServer";
import { getMyOrders } from "@/lib/actions/orders";

const SellerPurchasesPage = async () => {
  const token = await getTokenByServer();
  const orders = await getMyOrders(token);

  return <PurchasesTable orders={orders} />;
};

export default SellerPurchasesPage;
