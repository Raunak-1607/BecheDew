import { getTokenByServer } from "@/lib/GetTokenServer";
import { getAllCategories } from "@/lib/actions/categories";
import CategoriesTable from "./components/CategoriesTable";

const CategoriesPage = async () => {
  const token = await getTokenByServer();
  const categories = await getAllCategories(token);

  return <CategoriesTable categories={categories} />;
};

export default CategoriesPage;
