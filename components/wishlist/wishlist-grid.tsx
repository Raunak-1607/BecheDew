"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, MapPin } from "lucide-react";
import { toggleWishlist } from "@/lib/actions/wishlist";
import { formatPrice } from "@/lib/format";
import { LOAD_ERROR } from "@/lib/messages";
import type { WishlistItem } from "@/types/buyer";

const badge = (item: WishlistItem) => {
  if (item.availability === "sold") {
    return { label: "Sold", tone: "bg-[#FEE2E2] text-[#B91C1C]" };
  }
  if (item.availability === "unavailable") {
    return { label: "Not available", tone: "bg-[#F1F5F9] text-[#475569]" };
  }
  return {
    label: item.priceDrop
      ? `Price dropped ${formatPrice(item.priceDrop)}`
      : "Available",
    tone: "bg-[#E6F5F3] text-[#0D7A6F]",
  };
};

const WishlistCard = ({ item }: { item: WishlistItem }) => {
  const router = useRouter();
  const [isRemoving, setIsRemoving] = useState(false);
  const [error, setError] = useState("");
  const { label, tone } = badge(item);
  const isAvailable = item.availability === "available";

  const handleRemove = async () => {
    setIsRemoving(true);
    setError("");
    const res = await toggleWishlist(item._id);
    if (res.ok) {
      router.refresh();
    } else {
      setError(res.message || "Could not remove this listing.");
      setIsRemoving(false);
    }
  };

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xs">
      <div className="aspect-[16/10] bg-[#E2E8F0]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.image}
          alt=""
          loading="lazy"
          className={`size-full object-cover ${isAvailable ? "" : "opacity-60 grayscale"}`}
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span
          className={`w-fit rounded-full px-3 py-1 text-[12px] font-bold ${tone}`}
        >
          {label}
        </span>
        <h2 className="mt-3 line-clamp-2 text-[16px] font-bold break-words text-[#0F172A]">
          {isAvailable ? (
            <Link href={`/listings/${item._id}`} className="hover:underline">
              {item.title}
            </Link>
          ) : (
            item.title
          )}
        </h2>
        <p className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[13.5px] text-[#475569]">
          <span className="font-semibold">{formatPrice(item.price)}</span> •
          <MapPin className="size-3.5" aria-hidden="true" />
          {item.location}
        </p>

        <div className="mt-auto flex gap-2.5 pt-4">
          {isAvailable && (
            <Link
              href={`/checkout/${item._id}`}
              className="inline-flex h-10 items-center justify-center rounded-[10px] bg-[#0D7A6F] px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#095C54]"
            >
              Buy Now
            </Link>
          )}
          <button
            type="button"
            onClick={handleRemove}
            disabled={isRemoving}
            aria-label={`Remove ${item.title}`}
            className="h-10 cursor-pointer rounded-[10px] bg-[#FEE2E2] px-5 text-[13.5px] font-semibold text-[#B91C1C] transition-colors hover:bg-[#FECACA] disabled:opacity-60"
          >
            {isRemoving ? "Removing..." : "Remove"}
          </button>
        </div>
        {error && (
          <p role="alert" className="mt-3 text-[13px] text-[#B91C1C]">
            {error}
          </p>
        )}
      </div>
    </article>
  );
};

export const WishlistGrid = ({ items }: { items: WishlistItem[] | null }) => {
  if (!items?.length) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-[#E2E8F0] bg-white px-6 py-16 text-center shadow-xs">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-[#E6F5F3] text-[#0D7A6F]">
          <Heart className="size-6" aria-hidden="true" />
        </span>
        <h2 className="mt-4 text-[16px] font-bold text-[#0F172A]">
          {items ? "No saved listings yet" : LOAD_ERROR}
        </h2>
        {items && (
          <p className="mt-1.5 max-w-sm text-[13.5px] text-[#64748B]">
            Open a listing and choose Save to Wishlist to keep it here.
          </p>
        )}
        <Link
          href="/listings"
          className="mt-5 inline-flex h-10 items-center justify-center rounded-[10px] bg-[#0D7A6F] px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#095C54]"
        >
          Browse Marketplace
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <WishlistCard key={item._id} item={item} />
      ))}
    </div>
  );
};
