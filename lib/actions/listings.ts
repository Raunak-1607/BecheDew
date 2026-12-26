import { getTokenByClient } from "@/lib/GetTokenClient";
import type { ActionResult } from "@/types/api";
import type { ListingDetails, ListingPage } from "@/types/listing";
import type { AdminListing } from "@/types/admin";
import type { SellerListing } from "@/types/seller";

export type ListingInput = {
  title: string;
  description: string;
  categoryId: string;
  condition: string;
  price: number;
  location: string;
  images: string[];
};

const getBaseUrl = () => {
  return (
    process.env.NEXT_PUBLIC_API_URL?.trim() || "http://localhost:5000/api/v1"
  );
};

export const getListings = async (
  query: string
): Promise<ListingPage | null> => {
  try {
    const res = await fetch(`${getBaseUrl()}/listings?${query}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    const result = await res.json();
    return result.data;
  } catch {
    return null;
  }
};

export const getListing = async (
  id: string
): Promise<ListingDetails | null> => {
  try {
    const res = await fetch(`${getBaseUrl()}/listings/${encodeURIComponent(id)}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    const result = await res.json();
    return result.data;
  } catch {
    return null;
  }
};

export const getMyListings = async (
  token: string | null
): Promise<SellerListing[] | null> => {
  try {
    const res = await fetch(`${getBaseUrl()}/listings/seller/me`, {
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

export const getAdminListings = async (
  query: string, token: string | null
): Promise<AdminListing[] | null> => {
  try {
    const res = await fetch(`${getBaseUrl()}/admin/listings?${query}`, {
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

export const createListing = async (
  listing: ListingInput
): Promise<ActionResult<unknown>> => {
  const token = await getTokenByClient();
  try {
    const res = await fetch(`${getBaseUrl()}/listings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(listing),
    });
    const result = await res.json().catch(() => ({}));
    return { ...result, ok: res.ok };
  } catch {
    return { ok: false, message: "Could not reach the server." };
  }
};

export const updateListing = async (
  id: string, listing: ListingInput
): Promise<ActionResult<unknown>> => {
  const token = await getTokenByClient();
  try {
    const res = await fetch(`${getBaseUrl()}/listings/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(listing),
    });
    const result = await res.json().catch(() => ({}));
    return { ...result, ok: res.ok };
  } catch {
    return { ok: false, message: "Could not reach the server." };
  }
};

export const deleteListing = async (
  id: string
): Promise<ActionResult<unknown>> => {
  const token = await getTokenByClient();
  try {
    const res = await fetch(`${getBaseUrl()}/listings/${id}`, {
      method: "DELETE",
      headers: {
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
    });
    const result = await res.json().catch(() => ({}));
    return { ...result, ok: res.ok };
  } catch {
    return { ok: false, message: "Could not reach the server." };
  }
};

export const moderateListing = async (
  id: string, status: "approved" | "rejected" | "removed"
): Promise<ActionResult<unknown>> => {
  const token = await getTokenByClient();
  try {
    const res = await fetch(`${getBaseUrl()}/admin/listings/${id}/status`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ status }),
    });
    const result = await res.json().catch(() => ({}));
    return { ...result, ok: res.ok };
  } catch {
    return { ok: false, message: "Could not reach the server." };
  }
};

export const featureListing = async (
  id: string, isFeatured: boolean
): Promise<ActionResult<unknown>> => {
  const token = await getTokenByClient();
  try {
    const res = await fetch(`${getBaseUrl()}/admin/listings/${id}/featured`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ isFeatured }),
    });
    const result = await res.json().catch(() => ({}));
    return { ...result, ok: res.ok };
  } catch {
    return { ok: false, message: "Could not reach the server." };
  }
};
