import { getTokenByClient } from "@/lib/GetTokenClient";
import type { ActionResult } from "@/types/api";
import type { Transaction } from "@/types/admin";

export type PaymentCheck = {
  orderCode: string;
  title: string;
  amount: number;
  paymentStatus: "unpaid" | "paid" | "failed" | "refunded";
};

const getBaseUrl = () => {
  return (
    process.env.NEXT_PUBLIC_API_URL?.trim() || "http://localhost:5000/api/v1"
  );
};

export const getTransactions = async (
  token: string | null
): Promise<Transaction[] | null> => {
  try {
    const res = await fetch(`${getBaseUrl()}/admin/transactions`, {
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

export const startCheckout = async (
  orderId: string
): Promise<ActionResult<{ url: string }>> => {
  const token = await getTokenByClient();
  try {
    const res = await fetch(`${getBaseUrl()}/payments/initiate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ orderId }),
    });
    const result = await res.json().catch(() => ({}));
    return { ...result, ok: res.ok };
  } catch {
    return { ok: false, message: "Could not reach the server." };
  }
};

export const checkoutVerify = async (
  sessionId: string, token: string | null
): Promise<ActionResult<PaymentCheck>> => {
  try {
    const res = await fetch(`${getBaseUrl()}/payments/verify`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ sessionId }),
    });
    const result = await res.json().catch(() => ({}));
    return { ...result, ok: res.ok };
  } catch {
    return { ok: false, message: "Could not reach the server." };
  }
};
