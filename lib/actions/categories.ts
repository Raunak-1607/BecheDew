import { getTokenByClient } from "@/lib/GetTokenClient";
import type { ActionResult } from "@/types/api";
import type { Category } from "@/types/admin";

export type CategoryInput = {
  name: string;
  description: string;
  image: string;
  isActive: boolean;
};

const getBaseUrl = () => {
  return (
    process.env.NEXT_PUBLIC_API_URL?.trim() || "http://localhost:5000/api/v1"
  );
};

export const getCategories = async (
  
): Promise<(Category & { slug: string; listingCount: number })[] | null> => {
  try {
    const res = await fetch(`${getBaseUrl()}/categories`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    const result = await res.json();
    return result.data;
  } catch {
    return null;
  }
};

export const getAllCategories = async (
  token: string | null
): Promise<Category[] | null> => {
  try {
    const res = await fetch(`${getBaseUrl()}/categories?includeInactive=true`, {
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

export const createCategory = async (
  category: CategoryInput
): Promise<ActionResult<unknown>> => {
  const token = await getTokenByClient();
  try {
    const res = await fetch(`${getBaseUrl()}/categories`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(category),
    });
    const result = await res.json().catch(() => ({}));
    return { ...result, ok: res.ok };
  } catch {
    return { ok: false, message: "Could not reach the server." };
  }
};

export const updateCategory = async (
  id: string, category: CategoryInput
): Promise<ActionResult<unknown>> => {
  const token = await getTokenByClient();
  try {
    const res = await fetch(`${getBaseUrl()}/categories/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(category),
    });
    const result = await res.json().catch(() => ({}));
    return { ...result, ok: res.ok };
  } catch {
    return { ok: false, message: "Could not reach the server." };
  }
};

export const deleteCategory = async (
  id: string
): Promise<ActionResult<unknown>> => {
  const token = await getTokenByClient();
  try {
    const res = await fetch(`${getBaseUrl()}/categories/${id}`, {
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
