"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Heart, MapPin, MessageCircle } from "lucide-react";
import { toast } from "@heroui/react";
import { toggleWishlist } from "@/lib/actions/wishlist";
import { authClient } from "@/lib/auth-client";
import { capitalize, formatPrice } from "@/lib/format";
import type { ListingDetails } from "@/types/listing";
import { LOAD_ERROR } from "@/lib/messages";

const cardClass = "rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs";

const postedAgo = (date: string) => {
  const days = Math.floor((Date.now() - new Date(date).getTime()) / 86_400_000);
  if (days < 1) return "Posted today";
  return `Posted ${days} ${days === 1 ? "day" : "days"} ago`;
};

const Gallery = ({ images, title }: { images: string[]; title: string }) => {
  const [selected, setSelected] = useState(0);

  return (
    <div>
      <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-[#E2E8F0]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images[selected]}
          alt={title}
          className="size-full object-cover"
        />
      </div>

      {images.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-3">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setSelected(index)}
              aria-label={`Show photo ${index + 1}`}
              aria-pressed={index === selected}
              className={`h-16 w-24 cursor-pointer overflow-hidden rounded-xl border-2 bg-[#E2E8F0] ${
                index === selected ? "border-[#0D7A6F]" : "border-transparent"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt="" className="size-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

type PurchasePanelProps = {
  listing: ListingDetails;
  initiallySaved: boolean;
};

const PurchasePanel = ({ listing, initiallySaved }: PurchasePanelProps) => {
  const [isSaved, setIsSaved] = useState(initiallySaved);
  const [isSaving, setIsSaving] = useState(false);
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const user = session?.user as { role?: string } | undefined;
  const comingSoon = (feature: string) =>
    toast.info(`${feature} is not available yet`);

  const handleWishlist = async () => {
    if (!user) {
      router.push("/login");
      return;
    }
    setIsSaving(true);
    const res = await toggleWishlist(listing._id);
    if (res.ok && res.data) {
      setIsSaved(res.data.isSaved);
      toast.success(
        res.data.isSaved ? "Saved to wishlist" : "Removed from wishlist",
        { description: listing.title },
      );
    } else {
      toast.danger("Could not update your wishlist", {
        description: res.message,
      });
    }
    setIsSaving(false);
  };

  return (
    <div className={cardClass}>
      <div className="flex flex-wrap gap-2 text-[12px] font-bold">
        <span className="rounded-full bg-[#E6F5F3] px-3 py-1 text-[#0D7A6F]">
          {listing.categoryName}
        </span>
        <span className="rounded-full bg-[#DBEAFE] px-3 py-1 text-[#1D4ED8]">
          {capitalize(listing.condition)}
        </span>
        <span className="rounded-full bg-[#F1F5F9] px-3 py-1 text-[#475569]">
          {listing.views} {listing.views === 1 ? "view" : "views"}
        </span>
      </div>

      <h1 className="mt-4 text-[22px] leading-snug font-extrabold break-words text-[#0F172A] sm:text-[24px]">
        {listing.title}
      </h1>
      <p className="mt-3 text-[30px] font-extrabold text-[#0D7A6F]">
        {formatPrice(listing.price)}
      </p>
      <p className="mt-2 flex flex-wrap items-center gap-1.5 text-[13px] text-[#64748B]">
        <MapPin className="size-3.5" aria-hidden="true" />
        {listing.location} • {postedAgo(listing.createdAt)}
      </p>

      {/* Admins manage the platform, they do not buy. */}
      {user?.role !== "admin" && (
        <button
          type="button"
          onClick={() =>
            router.push(user ? `/checkout/${listing._id}` : "/login")
          }
          className="mt-5 h-11 w-full cursor-pointer rounded-[10px] bg-[#0D7A6F] px-4 text-[14px] font-semibold text-white transition-colors hover:bg-[#095C54]"
        >
          Buy Now — Secure Checkout
        </button>
      )}

      <div className="mt-3 flex flex-wrap gap-3">
        {user?.role !== "admin" && (
          <button
            type="button"
            onClick={handleWishlist}
            disabled={isSaving}
            aria-pressed={isSaved}
            className="inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-[#CBD5E1] text-[13.5px] font-semibold whitespace-nowrap text-[#0F172A] hover:bg-[#F8FAFC] disabled:opacity-60"
          >
            <Heart
              className={`size-4 ${isSaved ? "fill-[#DC2626] text-[#DC2626]" : ""}`}
              aria-hidden="true"
            />
            {isSaved ? "Saved" : "Save to Wishlist"}
          </button>
        )}
        <button
          type="button"
          onClick={() => comingSoon("Chat")}
          className="inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#E6F5F3] text-[13.5px] font-semibold text-[#0D7A6F] hover:bg-[#d3eeea]"
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          Chat with Seller
        </button>
      </div>
    </div>
  );
};

const SellerCard = ({ seller }: { seller: ListingDetails["seller"] }) => {
  const facts = [
    seller.rating === null
      ? "No reviews yet"
      : `${seller.rating.toFixed(1)} ★ (${seller.reviewCount} ${seller.reviewCount === 1 ? "review" : "reviews"})`,
    `${seller.completedSales} completed ${seller.completedSales === 1 ? "sale" : "sales"}`,
    seller.memberSince && `Member since ${seller.memberSince}`,
  ].filter(Boolean);

  return (
    <div className={cardClass}>
      {seller.isVerified && (
        <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-3 py-1 text-[12px] font-bold text-[#15803D]">
          <Check className="size-3.5" aria-hidden="true" />
          Verified Seller • Admin Approved
        </span>
      )}
      <h2 className="mt-3 text-[17px] font-bold text-[#0F172A]">
        {seller.name}
      </h2>
      <p className="mt-1.5 text-[13px] text-[#64748B]">{facts.join(" • ")}</p>
    </div>
  );
};

type ListingViewProps = {
  listing: ListingDetails | null;
  isSaved: boolean;
};

const ListingView = ({ listing, isSaved }: ListingViewProps) => {
  const router = useRouter();

  return (
    <section className="w-full flex-1 bg-[#F8FAFC] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {!listing ? (
          <div className="py-16 text-center">
            <p className="text-[15px] text-[#64748B]">{LOAD_ERROR}</p>
            <div className="mt-4 flex justify-center gap-5 text-[14px] font-semibold text-[#0D7A6F]">
              <button
                type="button"
                onClick={() => router.refresh()}
                className="cursor-pointer hover:underline"
              >
                Try again
              </button>
              <Link href="/listings" className="hover:underline">
                Back to listings
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
            <div className="min-w-0 lg:col-start-1 lg:row-start-1">
              <Gallery images={listing.images} title={listing.title} />
            </div>

            {/* Sits under the photos on mobile, beside them on desktop. */}
            <aside className="space-y-4 lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <PurchasePanel listing={listing} initiallySaved={isSaved} />
              <SellerCard seller={listing.seller} />
            </aside>

            <div className={`min-w-0 lg:col-start-1 ${cardClass}`}>
              <h2 className="text-[17px] font-bold text-[#0F172A]">
                Product Description
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed break-words whitespace-pre-line text-[#475569]">
                {listing.description}
              </p>

              <h2 className="mt-6 text-[16px] font-bold text-[#0F172A]">
                Seller Reviews ({listing.seller.reviewCount})
              </h2>
              {listing.reviews.length === 0 ? (
                <p className="mt-2 text-[13.5px] text-[#64748B]">
                  This seller has no reviews yet.
                </p>
              ) : (
                <ul className="mt-2 space-y-2">
                  {listing.reviews.map((review) => (
                    <li
                      key={review._id}
                      className="text-[13.5px] text-[#475569]"
                    >
                      <span className="text-[#D97706]">
                        {"★".repeat(Math.round(review.rating))}
                      </span>{" "}
                      “{review.comment}” — {review.buyerName}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ListingView;
