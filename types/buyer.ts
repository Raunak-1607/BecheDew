import type { Order } from "@/types/seller";

export type MyReviews = {
  reviews: {
    _id: string;
    orderCode: string;
    title: string;
    sellerName: string;
    rating: number;
    comment: string;
    createdAt: string;
  }[];
  pending: { orderId: string; orderCode: string; title: string }[];
};

export type BuyerOverview = {
  totalOrders: number;
  totalSpent: number;
  wishlistCount: number;
  recentOrders: Order[];
  recentReviews: { _id: string; rating: number; comment: string }[];
};

export type UserProfile = {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  profileImage?: string;
};

export type WishlistItem = {
  _id: string;
  title: string;
  image: string;
  price: number;
  priceDrop: number;
  location: string;
  availability: "available" | "sold" | "unavailable";
};
