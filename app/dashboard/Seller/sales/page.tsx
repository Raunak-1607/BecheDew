import { SalesTable } from "@/components/seller/sales-table";
import { getTokenByServer } from "@/lib/GetTokenServer";
import { getMySales } from "@/lib/actions/orders";

const SellerSalesPage = async () => {
  const token = await getTokenByServer();
  const orders = await getMySales(token);

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs sm:p-6">
      <h2 className="text-[17px] font-bold text-[#0F172A]">
        Incoming Orders for Your Listings
      </h2>
      <SalesTable orders={orders} />
    </div>
  );
};

export default SellerSalesPage;
