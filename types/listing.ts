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

export type ListingDetails = PublicListing & {
  views: number;
  seller: {
    name: string;
    isVerified: boolean;
    memberSince: number | null;
    rating: number | null;
    reviewCount: number;
    completedSales: number;
  };
  reviews: {
    _id: string;
    rating: number;
    comment: string;
    buyerName: string;
  }[];
};

export type ListingPage = {
  items: PublicListing[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};
