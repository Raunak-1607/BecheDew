"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { UserRound } from "lucide-react";
import { BuyerSidebar } from "@/components/buyer-sidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { authClient } from "@/lib/auth-client";

const buyerPageTitles: Record<string, string> = {
  "/dashboard/user": "Dashboard Overview",
  "/dashboard/user/orders": "My Orders",
  "/dashboard/user/wishlist": "Wishlist",
  "/dashboard/user/reviews": "My Reviews",
  "/dashboard/user/become-seller": "Become a Seller",
  "/dashboard/user/profile": "Profile Settings",
};

export default function BuyerDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const isSignedOut = !isPending && !session?.user;
  const title =
    buyerPageTitles[pathname] ||
    (pathname.startsWith("/dashboard/user/orders/")
      ? "Order Details"
      : "Buyer Dashboard");

  // Redirect only after the session has loaded, so a refresh stays put.
  useEffect(() => {
    if (isSignedOut) {
      router.replace(`/login?callbackUrl=${encodeURIComponent(pathname)}`);
    }
  }, [isSignedOut, pathname, router]);

  if (isSignedOut) return null;

  return (
    <SidebarProvider className="min-h-screen w-full bg-[#F8FAFC]">
      <BuyerSidebar />
      <SidebarInset className="flex min-w-0 flex-1 flex-col bg-[#F8FAFC]">
        {/* Top Header */}
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-[#E2E8F0] bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <SidebarTrigger className="cursor-pointer rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:bg-[#F1F5F9]" />
            <h1 className="truncate text-[16px] font-bold text-[#0F172A] sm:text-[18px]">
              {title}
            </h1>
          </div>

          <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-[12px] font-semibold text-[#0F172A] sm:px-3.5 sm:text-[12.5px]">
            <UserRound className="size-3.5 text-[#0D7A6F]" aria-hidden="true" />
            <span className="max-w-[120px] truncate sm:max-w-[180px]">
              {session?.user?.name || "Buyer Account"}
            </span>
            <span className="hidden text-[#94A3B8] sm:inline">•</span>
            <span className="hidden text-[#475569] sm:inline">
              USER (BUYER)
            </span>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto w-full max-w-7xl">{children}</div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
