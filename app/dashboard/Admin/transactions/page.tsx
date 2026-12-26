import { getTokenByServer } from "@/lib/GetTokenServer";
import { getTransactions } from "@/lib/actions/payments";
import TransactionsTable from "./components/TransactionsTable";

const TransactionsPage = async () => {
  const token = await getTokenByServer();
  const transactions = await getTransactions(token);

  return <TransactionsTable transactions={transactions} />;
};

export default TransactionsPage;
