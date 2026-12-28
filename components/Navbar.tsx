"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { toast } from "@heroui/react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Browse Listings", href: "/listings" },
  { name: "Categories", href: "/categories" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

// Also active on inner pages, such as /categories/books.
const isActiveLink = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const user = session?.user;

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setIsMobileMenuOpen(false);
    if (trimmed) {
      router.push(`/listings?search=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/listings");
    }
  };

  const handleSignOut = async () => {
    const { error } = await authClient.signOut();
    if (error) {
      toast.danger("Could not log out", { description: error.message });
      return;
    }
    toast.success("You are logged out");
    setIsMobileMenuOpen(false);
    router.push("/");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E2E8F0] bg-white">
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          onClick={() => setIsMobileMenuOpen(false)}
          className="flex shrink-0 items-center gap-2.5"
        >
          <span className="flex size-9 items-center justify-center rounded-[10px] bg-[#0D7A6F] text-white shadow-xs">
            <Image
              src="/images/bechedaw-logo.svg"
              alt="Bechedaw.com logo"
              width={20}
              height={20}
              priority
            />
          </span>
          <span className="text-[19px] font-extrabold tracking-tight text-[#0F172A]">
            Bechedaw.com
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden items-center gap-5 lg:flex xl:gap-7">
          {navLinks.map((link) => {
            const isActive = isActiveLink(pathname, link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                className={
                  isActive
                    ? "text-[14px] font-semibold whitespace-nowrap text-[#0D7A6F] transition-colors hover:text-[#095C54]"
                    : "text-[14px] font-medium whitespace-nowrap text-[#475569] transition-colors hover:text-[#0D7A6F]"
                }
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Desktop Search + Auth */}
        <div className="hidden items-center gap-3 lg:flex">
          <form onSubmit={handleSearch} className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#64748B]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search pre-owned goods..."
              aria-label="Search pre-owned goods"
              className="h-10 w-52 rounded-lg border border-[#E2E8F0] bg-[#F1F5F9] pr-3 pl-9.5 text-[13.5px] text-[#0F172A] placeholder:text-[#64748B] transition-colors focus:border-[#0D7A6F] focus:bg-white focus:outline-none xl:w-60"
            />
          </form>

          {user ? (
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-end leading-tight">
                <p className="max-w-[140px] truncate text-sm font-semibold text-[#0F172A]">
                  {user.name}
                </p>
                <p className="rounded-full bg-[#E6F5F3] px-2 py-0.5 text-[11px] font-medium text-[#0D7A6F] capitalize">
                  {user.role || "user"}
                </p>
              </div>

              <Button
                onClick={handleSignOut}
                variant="outline"
                className="h-9 cursor-pointer rounded-xl border-red-200 px-3.5 text-xs font-semibold text-red-600 hover:bg-red-50 hover:text-red-700"
              >
                Sign out
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2.5">
              <Link
                href="/login"
                className="inline-flex h-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white px-4 text-[13.5px] font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="inline-flex h-10 items-center justify-center rounded-lg bg-[#0D7A6F] px-4 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#095C54]"
              >
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          {user && (
            <span className="rounded-full bg-[#E6F5F3] px-2 py-0.5 text-[11px] font-medium text-[#0D7A6F] capitalize">
              {user.role || "user"}
            </span>
          )}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="inline-flex size-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] transition-colors hover:bg-[#F1F5F9]"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="border-t border-[#E2E8F0] bg-white px-4 pt-3 pb-5 lg:hidden">
          <form onSubmit={handleSearch} className="relative mb-4">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#64748B]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search pre-owned goods..."
              aria-label="Search pre-owned goods"
              className="h-10 w-full rounded-lg border border-[#E2E8F0] bg-[#F1F5F9] pr-3 pl-9.5 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0D7A6F] focus:bg-white focus:outline-none"
            />
          </form>

          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = isActiveLink(pathname, link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={
                    isActive
                      ? "rounded-lg bg-[#E6F5F3] px-3 py-2.5 text-sm font-semibold text-[#0D7A6F]"
                      : "rounded-lg px-3 py-2.5 text-sm font-medium text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0D7A6F]"
                  }
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {user ? (
            <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#0F172A]">
                  {user.name}
                </p>
                <p className="text-xs font-medium text-[#0D7A6F] capitalize">
                  {user.role || "user"}
                </p>
              </div>
              <Button
                onClick={handleSignOut}
                variant="outline"
                className="h-9 shrink-0 cursor-pointer rounded-xl border-red-200 px-3.5 text-xs font-semibold text-red-600 hover:bg-red-50 hover:text-red-700"
              >
                Sign out
              </Button>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#E2E8F0] pt-4">
              <Link
                href="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="inline-flex h-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
              >
                Login
              </Link>
              <Link
                href="/register"
                onClick={() => setIsMobileMenuOpen(false)}
                className="inline-flex h-10 items-center justify-center rounded-lg bg-[#0D7A6F] text-sm font-semibold text-white hover:bg-[#095C54]"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
