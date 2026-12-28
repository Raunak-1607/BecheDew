"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Loader2, UserRound } from "lucide-react";
import { SellerSidebar } from "@/components/seller-sidebar";
import { SellerUnauthorized } from "@/components/seller/seller-status";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { authClient } from "@/lib/auth-client";

const sellerPageTitles: Record<string, string> = {
  "/dashboard/seller": "Seller Dashboard",
  "/dashboard/seller/listings": "My Listings",
  "/dashboard/seller/listings/create": "Create Listing",
  "/dashboard/seller/sales": "My Sales",
  "/dashboard/seller/purchases": "My Purchases",
  "/dashboard/seller/wishlist": "Wishlist",
  "/dashboard/seller/profile": "Business Profile",
};

export default function SellerDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const title =
    sellerPageTitles[pathname] ||
    (pathname.startsWith("/dashboard/seller/purchases/")
      ? "Order Details"
      : pathname.endsWith("/edit")
        ? "Edit Listing"
        : "Seller Dashboard");

  // Redirect only after the session has loaded, so a refresh stays put.
  useEffect(() => {
    if (!isPending && !user) {
      router.replace(`/login?callbackUrl=${encodeURIComponent(pathname)}`);
    }
  }, [isPending, user, pathname, router]);

  // Sellers who are not approved yet follow their application instead.
  const isWaiting =
    user?.role === "seller" && user.sellerStatus !== "approved";
  useEffect(() => {
    if (isWaiting) router.replace("/seller-status");
  }, [isWaiting, router]);

  if (isPending || !user || isWaiting) {
    return (
      <div
        role="status"
        aria-label="Loading seller dashboard"
        className="flex min-h-screen items-center justify-center"
      >
        <Loader2 className="size-6 animate-spin text-[#0D7A6F]" />
      </div>
    );
  }

  if (user.role !== "seller") {
    return <SellerUnauthorized />;
  }

  return (
    <SidebarProvider className="min-h-screen w-full bg-[#F8FAFC]">
      <SellerSidebar />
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
              {user.name}
            </span>
            <span className="hidden text-[#94A3B8] sm:inline">•</span>
            <span className="hidden text-[#475569] sm:inline">
              APPROVED SELLER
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
