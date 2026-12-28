"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  Heart,
  LayoutDashboard,
  List,
  LogOut,
  Package,
  PlusCircle,
  ShoppingBag,
  Store,
} from "lucide-react";
import { toast } from "@heroui/react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { authClient } from "@/lib/auth-client";

type MenuItem = { label: string; href: string; icon: LucideIcon };

const sellerMenus: MenuItem[] = [
  {
    label: "Dashboard Overview",
    href: "/dashboard/seller",
    icon: LayoutDashboard,
  },
  { label: "My Listings", href: "/dashboard/seller/listings", icon: List },
  {
    label: "Create Listing",
    href: "/dashboard/seller/listings/create",
    icon: PlusCircle,
  },
  { label: "My Sales", href: "/dashboard/seller/sales", icon: Package },
  {
    label: "My Purchases",
    href: "/dashboard/seller/purchases",
    icon: ShoppingBag,
  },
  { label: "Wishlist", href: "/dashboard/seller/wishlist", icon: Heart },
  {
    label: "Business Profile",
    href: "/dashboard/seller/profile",
    icon: Store,
  },
];

const createPath = "/dashboard/seller/listings/create";

const isMenuActive = (pathname: string, href: string) => {
  if (href === "/dashboard/seller" || href === createPath) {
    return pathname === href;
  }
  if (pathname === createPath) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
};

const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export function SellerSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { isMobile, setOpenMobile } = useSidebar();
  const { data: session } = authClient.useSession();
  const user = session?.user;

  const handleNavClick = () => {
    if (isMobile) setOpenMobile(false);
  };

  const handleSignOut = async () => {
    const { error } = await authClient.signOut();
    if (error) {
      toast.danger("Could not log out", { description: error.message });
      return;
    }
    toast.success("You are logged out");
    if (isMobile) setOpenMobile(false);
    router.push("/");
    router.refresh();
  };

  return (
    <Sidebar
      collapsible="icon"
      className="border-r-0 bg-[#0F172A] text-[#CBD5E1]"
    >
      {/* Brand Header */}
      <SidebarHeader className="px-5 pt-6 pb-4 group-data-[collapsible=icon]:px-2 group-data-[collapsible=icon]:pt-4">
        <Link
          href="/"
          onClick={handleNavClick}
          className="flex flex-col gap-2 group-data-[collapsible=icon]:items-center"
        >
          <span className="text-[20px] font-extrabold tracking-tight text-white group-data-[collapsible=icon]:hidden">
            Bechedaw.com
          </span>
          <span className="hidden size-8 items-center justify-center rounded-lg bg-[#0D7A6F] text-xs font-extrabold text-white group-data-[collapsible=icon]:flex">
            BD
          </span>
          <span className="inline-flex w-fit items-center rounded-md bg-[#1E3A8A]/70 px-2.5 py-1 text-[10.5px] font-bold tracking-wide text-[#93C5FD] uppercase group-data-[collapsible=icon]:hidden">
            APPROVED SELLER
          </span>
        </Link>
      </SidebarHeader>

      {/* Main Navigation */}
      <SidebarContent className="px-3 py-2 group-data-[collapsible=icon]:px-2">
        <SidebarGroup className="p-0">
          <SidebarGroupContent>
            <SidebarMenu className="gap-1.5">
              {sellerMenus.map((item) => {
                const isActive = isMenuActive(pathname, item.href);

                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      render={
                        <Link href={item.href} onClick={handleNavClick} />
                      }
                      isActive={isActive}
                      tooltip={item.label}
                      className={
                        isActive
                          ? "h-11 rounded-xl bg-[#0D7A6F] px-3.5 text-[14px] font-semibold text-white hover:bg-[#095C54] hover:text-white data-active:bg-[#0D7A6F] data-active:text-white"
                          : "h-11 rounded-xl px-3.5 text-[14px] font-medium text-[#CBD5E1] transition-colors hover:bg-white/10 hover:text-white"
                      }
                    >
                      <item.icon className="size-4 shrink-0" />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Footer Actions */}
      <SidebarFooter className="gap-3 border-t border-white/10 p-4 group-data-[collapsible=icon]:p-2">
        <SidebarMenu className="gap-1.5">
          <SidebarMenuItem>
            <SidebarMenuButton
              render={<Link href="/" onClick={handleNavClick} />}
              tooltip="Back to Marketplace"
              className="h-10 rounded-xl bg-white/5 px-3.5 text-[13.5px] font-medium text-[#E2E8F0] transition-colors hover:bg-white/10 hover:text-white"
            >
              <ArrowLeft className="size-4 shrink-0" />
              <span>Back to Marketplace</span>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={handleSignOut}
              tooltip="Sign out"
              className="h-10 cursor-pointer rounded-xl px-3.5 text-[13.5px] font-medium text-[#FCA5A5] transition-colors hover:bg-red-500/15 hover:text-red-200"
            >
              <LogOut className="size-4 shrink-0" />
              <span>Sign out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        {/* User Profile Strip */}
        <div className="flex items-center gap-3 pt-1 group-data-[collapsible=icon]:justify-center">
          <Avatar className="size-8 shrink-0">
            <AvatarImage
              src={user?.image || undefined}
              alt={user?.name || "Seller"}
            />
            <AvatarFallback className="bg-[#0D7A6F] text-[11px] font-bold text-white">
              {getInitials(user?.name || "U")}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 group-data-[collapsible=icon]:hidden">
            <p className="truncate text-[13px] font-semibold text-white">
              {user?.name || "Guest User"}
            </p>
            <p className="truncate text-[11px] text-[#94A3B8] capitalize">
              {user?.role || "seller"}
            </p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
