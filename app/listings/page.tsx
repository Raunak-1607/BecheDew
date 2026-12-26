import { getCategories } from "@/lib/actions/categories";
import { getListings } from "@/lib/actions/listings";
import BrowseListings from "./components/BrowseListings";

const ListingsPage = async ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) => {
  const query = new URLSearchParams(await searchParams).toString();
  const [data, categories] = await Promise.all([
    getListings(query),
    getCategories(),
  ]);

  return <BrowseListings data={data} categories={categories} />;
};

export default ListingsPage;
