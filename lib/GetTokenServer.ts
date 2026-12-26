import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export const getTokenByServer = async () => {
  // Outside the try, so Next.js knows this page depends on the request.
  const requestHeaders = await headers();
  try {
    const result = await auth.api.getToken({ headers: requestHeaders });
    return result?.token ?? null;
  } catch {
    return null;
  }
};
