import type { AdminOverview } from "@/types/admin";
import type { BuyerOverview } from "@/types/buyer";
import type { SellerOverview } from "@/types/seller";

const getBaseUrl = () => {
  return (
    process.env.NEXT_PUBLIC_API_URL?.trim() || "http://localhost:5000/api/v1"
  );
};

export const getSellerOverview = async (
  token: string | null
): Promise<SellerOverview | null> => {
  try {
    const res = await fetch(`${getBaseUrl()}/analytics/seller`, {
      cache: "no-store",
      headers: token ? { authorization: `Bearer ${token}` } : {},
    });
    if (!res.ok) return null;
    const result = await res.json();
    return result.data;
  } catch {
    return null;
  }
};

export const getUserOverview = async (
  token: string | null
): Promise<BuyerOverview | null> => {
  try {
    const res = await fetch(`${getBaseUrl()}/analytics/user`, {
      cache: "no-store",
      headers: token ? { authorization: `Bearer ${token}` } : {},
    });
    if (!res.ok) return null;
    const result = await res.json();
    return result.data;
  } catch {
    return null;
  }
};

export const getAdminOverview = async (
  token: string | null
): Promise<AdminOverview | null> => {
  try {
    const res = await fetch(`${getBaseUrl()}/analytics/admin`, {
      cache: "no-store",
      headers: token ? { authorization: `Bearer ${token}` } : {},
    });
    if (!res.ok) return null;
    const result = await res.json();
    return result.data;
  } catch {
    return null;
  }
};
