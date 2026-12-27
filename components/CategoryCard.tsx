import Link from "next/link";
import { Smartphone } from "lucide-react";
import type { Category } from "@/types/admin";

type CategoryCardProps = {
  category: Category & { slug: string; listingCount: number };
};

const CategoryCard = ({ category }: CategoryCardProps) => (
  <Link
    href={`/categories/${category.slug}`}
    className="flex flex-col items-center rounded-2xl border border-[#E2E8F0] bg-white px-3 py-5 text-center transition-colors hover:border-[#0D7A6F]"
  >
    <span className="flex size-[52px] items-center justify-center overflow-hidden rounded-full bg-[#E6F5F3] text-[#0D7A6F]">
      {category.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={category.image} alt="" className="size-full object-cover" />
      ) : (
        <Smartphone className="size-6" aria-hidden="true" />
      )}
    </span>
    <h3 className="mt-3 text-[15px] font-bold text-[#0F172A]">
      {category.name}
    </h3>
    <p className="mt-2 text-[13px] text-[#64748B]">
      {category.listingCount.toLocaleString("en-US")}{" "}
      {category.listingCount === 1 ? "listing" : "listings"}
    </p>
  </Link>
);

export default CategoryCard;
