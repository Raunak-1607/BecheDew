"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Loader2, UserRound } from "lucide-react";
import { AdminSidebar } from "@/components/admin-sidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { authClient } from "@/lib/auth-client";

const adminPageTitles: Record<string, string> = {
  "/dashboard/admin": "Admin Dashboard",
  "/dashboard/admin/users": "Manage Users",
  "/dashboard/admin/sellers": "Manage Sellers",
  "/dashboard/admin/listings": "Manage Listings",
  "/dashboard/admin/categories": "Manage Categories",
  "/dashboard/admin/orders": "Manage Orders",
  "/dashboard/admin/transactions": "Transactions",
  "/dashboard/admin/reviews": "Manage Reviews",
};

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const title = adminPageTitles[pathname] || "Admin Dashboard";

  // Redirect only after the session has loaded, so a refresh stays put.
  useEffect(() => {
    if (!isPending && !user) {
      router.replace(`/login?callbackUrl=${encodeURIComponent(pathname)}`);
    }
  }, [isPending, user, pathname, router]);

  if (isPending || !user) {
    return (
      <div
        role="status"
        aria-label="Loading admin dashboard"
        className="flex min-h-screen items-center justify-center"
      >
        <Loader2 className="size-6 animate-spin text-[#0D7A6F]" />
      </div>
    );
  }

  // Screen only. The API checks the admin role on every request.
  if (user.role !== "admin") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[#F8FAFC] px-4 text-center">
        <h1 className="text-[22px] font-extrabold text-[#0F172A]">
          Unauthorized
        </h1>
        <p className="text-[14px] text-[#64748B]">
          Only platform admins can open this dashboard.
        </p>
        <Link
          href="/"
          className="text-[13.5px] font-semibold text-[#0D7A6F] hover:underline"
        >
          Back to Marketplace
        </Link>
      </div>
    );
  }

  return (
    <SidebarProvider className="min-h-screen w-full bg-[#F8FAFC]">
      <AdminSidebar />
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
              PLATFORM ADMIN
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
