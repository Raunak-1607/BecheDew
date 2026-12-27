import { getTokenByClient } from "@/lib/GetTokenClient";
import type { ActionResult } from "@/types/api";
import type { WishlistItem } from "@/types/buyer";

const getBaseUrl = () => {
  return (
    process.env.NEXT_PUBLIC_API_URL?.trim() || "http://localhost:5000/api/v1"
  );
};

export const getWishlist = async (
  token: string | null,
): Promise<WishlistItem[] | null> => {
  try {
    const res = await fetch(`${getBaseUrl()}/users/me/wishlist`, {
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

// Saves the listing, or removes it when it is already saved.
export const toggleWishlist = async (
  listingId: string,
): Promise<ActionResult<{ isSaved: boolean }>> => {
  const token = await getTokenByClient();
  try {
    const res = await fetch(`${getBaseUrl()}/users/me/wishlist/${listingId}`, {
      method: "POST",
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
