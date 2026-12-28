import { connection } from "next/server";
import CategoryCard from "@/components/CategoryCard";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { getCategories } from "@/lib/actions/categories";

const CategorySection = async () => {
  await connection();
  const data = await getCategories();

  return (
    <section className="w-full px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-[24px] font-extrabold tracking-tight text-[#0F172A] sm:text-[28px]">
          Browse by Category
        </h2>

        {!data ? (
          <p className="mt-4 text-[14px] text-[#64748B]">
            Categories could not be loaded. Please refresh the page.
          </p>
        ) : (
          <RevealGroup className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {data.map((category) => (
              <RevealItem key={category._id} className="grid" isLifted>
                <CategoryCard category={category} />
              </RevealItem>
            ))}
          </RevealGroup>
        )}
      </div>
    </section>
  );
};

export default CategorySection;
