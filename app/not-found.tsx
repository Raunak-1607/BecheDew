import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex flex-1 items-center justify-center bg-[#F8FAFC] px-4 py-20 sm:px-6 lg:px-8">
      <div className="w-full max-w-lg rounded-2xl border border-[#E2E8F0] bg-white p-8 text-center shadow-xs sm:p-12">
        <p className="text-[72px] leading-none font-extrabold tracking-tight text-[#0D7A6F] sm:text-[88px]">
          404
        </p>

        <h1 className="mt-4 text-[24px] font-extrabold tracking-tight text-[#0F172A] sm:text-[28px]">
          Listing or Page Not Found
        </h1>

        <p className="mx-auto mt-3 max-w-sm text-[14.5px] leading-relaxed text-[#64748B]">
          The page you requested may have been sold or removed.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-[#0D7A6F] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#095C54]"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Return to Homepage</span>
          </Link>

          <Link
            href="/listings"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border border-[#CBD5E1] bg-white px-5 text-[14px] font-semibold text-[#0F172A] transition-colors hover:bg-[#F1F5F9]"
          >
            <Search className="size-4" aria-hidden="true" />
            <span>Explore Listings</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
