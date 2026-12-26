import { getTokenByServer } from "@/lib/GetTokenServer";
import { getAdminOrders } from "@/lib/actions/orders";
import OrdersTable from "./components/OrdersTable";

const OrdersPage = async ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) => {
  const query = new URLSearchParams(await searchParams).toString();
  const token = await getTokenByServer();
  const orders = await getAdminOrders(query, token);

  return <OrdersTable orders={orders} />;
};

export default OrdersPage;
