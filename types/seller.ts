export type ListingCondition = "new" | "like-new" | "used" | "refurbished";

export type ListingStatus =
  | "pending"
  | "approved"
  | "active"
  | "rejected"
  | "sold";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";

export type PaymentStatus = "unpaid" | "paid" | "failed" | "refunded";

export type SellerListing = {
  _id: string;
  title: string;
  description: string;
  images: string[];
  price: number;
  categoryId: string;
  categoryName?: string;
  condition: ListingCondition;
  location: string;
  status: ListingStatus;
  views: number;
  createdAt: string;
};

export type Order = {
  _id: string;
  orderCode: string;
  listingSnapshot: { title: string };
  buyerName?: string;
  sellerName?: string;
  amount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  createdAt: string;
  isReviewed?: boolean;
};

export type OrderDetails = Order & {
  listingSnapshot: { title: string; image: string };
  shippingAddress: string;
  phone: string;
  paidAt?: string;
  shippedAt?: string;
  deliveredAt?: string;
  cancelledAt?: string;
  refundedAt?: string;
  seller: { name: string; isVerified: boolean; email: string; phone: string };
};

export type SellerOverview = {
  activeListings: number;
  pendingListings: number;
  soldListings: number;
  ordersReceived: number;
  salesRevenue: number;
  pendingShipments: number;
  recentOrders: Order[];
};
