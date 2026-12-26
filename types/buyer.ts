import type { Order } from "@/types/seller";

export type BuyerOverview = {
  totalOrders: number;
  totalSpent: number;
  wishlistCount: number;
  recentOrders: Order[];
  recentReviews: { _id: string; rating: number; comment: string }[];
};
