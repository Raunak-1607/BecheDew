import { authClient } from "@/lib/auth-client";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.trim() || "http://localhost:5000/api/v1";

type ApiBody<T> = {
  data?: T;
  message?: string;
  error?: { message?: string };
};

/** Calls the Express API with the BetterAuth JWT and unwraps `data`. */
export async function apiRequest<T>(
  path: string,
  init: RequestInit = {}
): Promise<T> {
  const { data: tokenData } = await authClient.token();
  const headers = new Headers(init.headers);

  if (init.body) headers.set("Content-Type", "application/json");
  if (tokenData?.token) {
    headers.set("Authorization", `Bearer ${tokenData.token}`);
  }

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...init,
      headers,
      cache: "no-store",
    });
  } catch {
    throw new Error("Could not reach the server. Check that the API is running.");
  }

  const body = (await response.json().catch(() => null)) as ApiBody<T> | null;

  if (!response.ok) {
    throw new Error(
      body?.error?.message ||
        body?.message ||
        (response.status === 404
          ? "This feature is not available from the API yet."
          : `Request failed (${response.status}).`)
    );
  }

  return body?.data as T;
}

export const getErrorMessage = (err: unknown) =>
  err instanceof Error ? err.message : "Something went wrong.";
