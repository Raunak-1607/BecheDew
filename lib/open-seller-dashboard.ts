import { authClient } from "@/lib/auth-client";

// The session is cached in a cookie, so a new approval needs a fresh read.
export const openSellerDashboard = async () => {
  await authClient.getSession({ query: { disableCookieCache: true } });
  window.location.assign("/dashboard/seller");
};
