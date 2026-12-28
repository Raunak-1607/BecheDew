import type { Order, SellerListing } from "@/types/seller";

export type AdminUser = {
  _id: string;
  name: string;
  email: string;
  isBanned: boolean;
  orderCount?: number;
};

export type AdminSeller = {
  _id: string;
  name: string;
  email: string;
  businessName?: string;
  businessDescription?: string;
  nidOrDocument?: string;
  sellerStatus: "pending" | "approved" | "rejected";
  sellerAppliedAt?: string;
  // A buyer who applied to become a seller.
  isBuyer?: boolean;
  isBanned: boolean;
};

export type AdminListing = SellerListing & {
  sellerName?: string;
  isFeatured?: boolean;
};

export type Category = {
  _id: string;
  name: string;
  description: string;
  image: string;
  isActive: boolean;
  listingCount?: number;
};

export type AdminOrder = Order;

export type Transaction = {
  _id: string;
  transactionId: string;
  orderCode: string;
  buyerName?: string;
  sellerName?: string;
  amount: number;
  method: string;
  status: string;
};

export type AdminReview = {
  _id: string;
  orderCode?: string;
  buyerName?: string;
  sellerName?: string;
  rating: number;
  comment: string;
};

export type AdminOverview = {
  totalListings: number;
  activeListings: number;
  pendingListings: number;
  soldListings: number;
  totalOrders: number;
  totalRevenue: number;
  paidOrders: number;
  monthly: {
    month: string;
    newListings: number;
    paidOrders: number;
    revenue: number;
  }[];
  popularCategories: { name: string; listings: number; share: number }[];
};
