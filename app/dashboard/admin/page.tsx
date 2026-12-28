import { getTokenByServer } from "@/lib/GetTokenServer";
import { getAdminOverview } from "@/lib/actions/analytics";
import { getAdminSellers, getAdminUsers } from "@/lib/actions/users";
import AdminOverviewView from "./components/AdminOverviewView";

const AdminDashboardPage = async () => {
  const token = await getTokenByServer();
  const [users, sellers, stats] = await Promise.all([
    getAdminUsers("", token),
    getAdminSellers("", token),
    getAdminOverview(token),
  ]);

  return <AdminOverviewView users={users} sellers={sellers} stats={stats} />;
};

export default AdminDashboardPage;
