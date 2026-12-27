import { getTokenByClient } from "@/lib/GetTokenClient";
import type { ActionResult } from "@/types/api";
import type { PublicListing } from "@/types/listing";

export type ChatListing = Pick<
  PublicListing,
  "_id" | "title" | "price" | "condition" | "location"
>;

export type ChatTurn = { role: "user" | "assistant"; content: string };

const getBaseUrl = () => {
  return (
    process.env.NEXT_PUBLIC_API_URL?.trim() || "http://localhost:5000/api/v1"
  );
};

export const sendChatMessage = async (
  message: string,
  history: ChatTurn[]
): Promise<ActionResult<{ message: string; listings: ChatListing[] }>> => {
  const token = await getTokenByClient();
  try {
    const res = await fetch(`${getBaseUrl()}/chats/general`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ message, history }),
    });
    const result = await res.json().catch(() => ({}));
    return { ...result, ok: res.ok };
  } catch {
    return { ok: false, message: "Could not reach the server." };
  }
};
