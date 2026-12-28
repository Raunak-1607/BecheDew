import { getTokenByClient } from "@/lib/GetTokenClient";
import type { ActionResult } from "@/types/api";
import type { AdminOrder } from "@/types/admin";
import type { Order, OrderDetails } from "@/types/seller";

const getBaseUrl = () => {
  return (
    process.env.NEXT_PUBLIC_API_URL?.trim() || "http://localhost:5000/api/v1"
  );
};

export const getMyOrders = async (
  token: string | null
): Promise<Order[] | null> => {
  try {
    const res = await fetch(`${getBaseUrl()}/orders/my-orders`, {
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

// null = no such order for this person, undefined = the request failed.
export const getOrder = async (
  id: string, token: string | null
): Promise<OrderDetails | null | undefined> => {
  try {
    const res = await fetch(`${getBaseUrl()}/orders/${id}`, {
      cache: "no-store",
      headers: token ? { authorization: `Bearer ${token}` } : {},
    });
    if (res.status === 404) return null;
    if (!res.ok) return undefined;
    const result = await res.json();
    return result.data;
  } catch {
    return undefined;
  }
};

export const getMySales = async (
  token: string | null
): Promise<Order[] | null> => {
  try {
    const res = await fetch(`${getBaseUrl()}/orders/my-sales`, {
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

export const getAdminOrders = async (
  query: string, token: string | null
): Promise<AdminOrder[] | null> => {
  try {
    const res = await fetch(`${getBaseUrl()}/admin/orders?${query}`, {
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

export const createOrder = async (
  order: { listingId: string; shippingAddress: string; phone: string }
): Promise<ActionResult<{ _id: string }>> => {
  const token = await getTokenByClient();
  try {
    const res = await fetch(`${getBaseUrl()}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(order),
    });
    const result = await res.json().catch(() => ({}));
    return { ...result, ok: res.ok };
  } catch {
    return { ok: false, message: "Could not reach the server." };
  }
};

export const cancelOrder = async (
  id: string
): Promise<ActionResult<unknown>> => {
  const token = await getTokenByClient();
  try {
    const res = await fetch(`${getBaseUrl()}/orders/${id}/cancel`, {
      method: "PATCH",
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

export const shipOrder = async (
  id: string
): Promise<ActionResult<unknown>> => {
  const token = await getTokenByClient();
  try {
    const res = await fetch(`${getBaseUrl()}/orders/${id}/ship`, {
      method: "PATCH",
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

export const deliverOrder = async (
  id: string
): Promise<ActionResult<unknown>> => {
  const token = await getTokenByClient();
  try {
    const res = await fetch(`${getBaseUrl()}/orders/${id}/deliver`, {
      method: "PATCH",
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

export const refundOrder = async (
  id: string
): Promise<ActionResult<unknown>> => {
  const token = await getTokenByClient();
  try {
    const res = await fetch(`${getBaseUrl()}/admin/orders/${id}/refund`, {
      method: "PATCH",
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
