import { connection } from "next/server";
import { ListingForm } from "@/components/seller/listing-form";
import { getCategories } from "@/lib/actions/categories";

const CreateListingPage = async () => {
  await connection();
  const categories = await getCategories();

  return <ListingForm categories={categories} />;
};

export default CreateListingPage;
