import { getTokenByClient } from "@/lib/GetTokenClient";
import type { ActionResult } from "@/types/api";
import type { AdminSeller, AdminUser } from "@/types/admin";
import type { UserProfile } from "@/types/buyer";

export type SellerApplication = {
  status: "pending" | "approved" | "rejected";
  businessName: string;
  businessDescription: string;
  createdAt: string;
};

const getBaseUrl = () => {
  return (
    process.env.NEXT_PUBLIC_API_URL?.trim() || "http://localhost:5000/api/v1"
  );
};

export const getUser = async (
  id: string, token: string | null
): Promise<UserProfile | null> => {
  try {
    const res = await fetch(`${getBaseUrl()}/users/${id}`, {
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

export const updateUser = async (
  id: string,
  profile: { name: string; phone: string; address: string; profileImage: string }
): Promise<ActionResult<UserProfile>> => {
  const token = await getTokenByClient();
  try {
    const res = await fetch(`${getBaseUrl()}/users/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(profile),
    });
    const result = await res.json().catch(() => ({}));
    return { ...result, ok: res.ok };
  } catch {
    return { ok: false, message: "Could not reach the server." };
  }
};

export const getAdminUsers = async (
  query: string, token: string | null
): Promise<AdminUser[] | null> => {
  try {
    const res = await fetch(`${getBaseUrl()}/admin/users?${query}`, {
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

export const getAdminSellers = async (
  query: string, token: string | null
): Promise<AdminSeller[] | null> => {
  try {
    const res = await fetch(`${getBaseUrl()}/admin/sellers?${query}`, {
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

// null = never applied, undefined = the request failed.
export const getSellerApplication = async (
  token: string | null
): Promise<SellerApplication | null | undefined> => {
  try {
    const res = await fetch(`${getBaseUrl()}/seller-applications/me`, {
      cache: "no-store",
      headers: token ? { authorization: `Bearer ${token}` } : {},
    });
    if (!res.ok) return undefined;
    const result = await res.json();
    return result.data;
  } catch {
    return undefined;
  }
};

export const saveSellerApplication = async (
  application: { businessName: string; businessDescription: string; nidOrDocument: string }
): Promise<ActionResult<unknown>> => {
  const token = await getTokenByClient();
  try {
    const res = await fetch(`${getBaseUrl()}/seller-applications`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(application),
    });
    const result = await res.json().catch(() => ({}));
    return { ...result, ok: res.ok };
  } catch {
    return { ok: false, message: "Could not reach the server." };
  }
};

export const banUser = async (
  id: string, isBanned: boolean
): Promise<ActionResult<unknown>> => {
  const token = await getTokenByClient();
  try {
    const res = await fetch(`${getBaseUrl()}/admin/users/${id}/ban`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ isBanned }),
    });
    const result = await res.json().catch(() => ({}));
    return { ...result, ok: res.ok };
  } catch {
    return { ok: false, message: "Could not reach the server." };
  }
};

export const promoteUser = async (
  id: string
): Promise<ActionResult<unknown>> => {
  const token = await getTokenByClient();
  try {
    const res = await fetch(`${getBaseUrl()}/admin/users/${id}/promote`, {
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

export const reviewSeller = async (
  id: string, decision: "approve" | "reject"
): Promise<ActionResult<unknown>> => {
  const token = await getTokenByClient();
  try {
    const res = await fetch(`${getBaseUrl()}/admin/sellers/${id}/review`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ decision }),
    });
    const result = await res.json().catch(() => ({}));
    return { ...result, ok: res.ok };
  } catch {
    return { ok: false, message: "Could not reach the server." };
  }
};

export const suspendSeller = async (
  id: string
): Promise<ActionResult<unknown>> => {
  const token = await getTokenByClient();
  try {
    const res = await fetch(`${getBaseUrl()}/admin/sellers/${id}/suspend`, {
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
