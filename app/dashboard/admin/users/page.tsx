import { getTokenByServer } from "@/lib/GetTokenServer";
import { getAdminUsers } from "@/lib/actions/users";
import UsersTable from "./components/UsersTable";

const UsersPage = async ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) => {
  const query = new URLSearchParams(await searchParams).toString();
  const token = await getTokenByServer();
  const users = await getAdminUsers(query, token);

  return <UsersTable users={users} />;
};

export default UsersPage;
