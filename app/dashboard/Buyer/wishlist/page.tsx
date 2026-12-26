import Link from "next/link";
import { Heart } from "lucide-react";

export default function BuyerWishlistPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[18px] font-bold text-[#0F172A]">
            Saved Listings
          </h2>
          <p className="mt-1 text-[13.5px] text-[#64748B]">
            Saved pre-owned goods and price-drop alerts are loaded from your
            account.
          </p>
        </div>
        <Link
          href="/listings"
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-[10px] border border-[#CBD5E1] bg-white px-4 text-[13.5px] font-semibold text-[#0F172A] transition-colors hover:bg-[#F1F5F9]"
        >
          <Heart className="size-4 text-[#0D7A6F]" aria-hidden="true" />
          <span>Explore Listings</span>
        </Link>
      </div>

      {/* Empty State (Ready for API Data) */}
      <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E2E8F0] bg-white px-6 py-16 text-center shadow-xs">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-[#E6F5F3] text-[#0D7A6F]">
          <Heart className="size-6" aria-hidden="true" />
        </span>
        <h3 className="mt-4 text-[16px] font-bold text-[#0F172A]">
          No saved listings yet
        </h3>
        <p className="mt-1.5 max-w-sm text-[13.5px] text-[#64748B]">
          Listings you save to your wishlist will appear here once loaded from
          the API.
        </p>
        <Link
          href="/listings"
          className="mt-5 inline-flex h-10 items-center justify-center rounded-[10px] bg-[#0D7A6F] px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#095C54]"
        >
          Browse Marketplace
        </Link>
      </div>
    </div>
  );
}
