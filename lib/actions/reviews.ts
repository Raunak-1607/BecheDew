import { getTokenByClient } from "@/lib/GetTokenClient";
import type { ActionResult } from "@/types/api";
import type { AdminReview } from "@/types/admin";
import type { MyReviews } from "@/types/buyer";

const getBaseUrl = () => {
  return (
    process.env.NEXT_PUBLIC_API_URL?.trim() || "http://localhost:5000/api/v1"
  );
};

export const getMyReviews = async (
  token: string | null
): Promise<MyReviews | null> => {
  try {
    const res = await fetch(`${getBaseUrl()}/reviews/me`, {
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

export const getAdminReviews = async (
  token: string | null
): Promise<AdminReview[] | null> => {
  try {
    const res = await fetch(`${getBaseUrl()}/admin/reviews`, {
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

export const createReview = async (
  review: { orderId: string; rating: number; comment: string }
): Promise<ActionResult<unknown>> => {
  const token = await getTokenByClient();
  try {
    const res = await fetch(`${getBaseUrl()}/reviews`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(review),
    });
    const result = await res.json().catch(() => ({}));
    return { ...result, ok: res.ok };
  } catch {
    return { ok: false, message: "Could not reach the server." };
  }
};

export const removeReview = async (
  id: string
): Promise<ActionResult<unknown>> => {
  const token = await getTokenByClient();
  try {
    const res = await fetch(`${getBaseUrl()}/admin/reviews/${id}`, {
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
