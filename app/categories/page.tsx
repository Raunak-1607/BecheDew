import { connection } from "next/server";
import CategoryBanner from "@/components/CategoryBanner";
import CategoryCard from "@/components/CategoryCard";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { getCategories } from "@/lib/actions/categories";
import { LOAD_ERROR } from "@/lib/messages";

const CategoriesPage = async () => {
  await connection();
  const categories = await getCategories();

  return (
    <>
      <CategoryBanner
        label="Categories"
        title="Browse by Category"
        description="Choose a category to see its approved pre-owned listings."
      />
      <section className="w-full flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {!categories?.length ? (
            <p className="text-[14px] text-[#64748B]">
              {categories ? "No categories yet." : LOAD_ERROR}
            </p>
          ) : (
            <RevealGroup className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {categories.map((category) => (
                <RevealItem key={category._id} className="grid" isLifted>
                  <CategoryCard category={category} />
                </RevealItem>
              ))}
            </RevealGroup>
          )}
        </div>
      </section>
    </>
  );
};

export default CategoriesPage;
