import type { ListingCondition } from "@/types/seller";

export type PublicListing = {
  _id: string;
  title: string;
  description: string;
  images: string[];
  price: number;
  condition: ListingCondition;
  location: string;
  isFeatured: boolean;
  categoryName: string;
  createdAt: string;
};
