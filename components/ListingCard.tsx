import Link from "next/link";
import { MapPin, Star } from "lucide-react";
import { formatPrice } from "@/lib/format";
import type { PublicListing } from "@/types/listing";

const conditionLabels: Record<PublicListing["condition"], string> = {
  new: "New",
  "like-new": "Like-New",
  used: "Used",
  refurbished: "Refurbished",
};

const ListingCard = ({ listing }: { listing: PublicListing }) => {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xs">
      <div className="relative aspect-[16/10] bg-[#E2E8F0]">
        {/* Sellers paste links from any host, so next/image is not used. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={listing.images[0]}
          alt={listing.title}
          loading="lazy"
          className="size-full object-cover"
        />
        <span className="absolute top-3 left-3 rounded-full bg-[#DBEAFE] px-2.5 py-1 text-[11.5px] font-bold text-[#1D4ED8]">
          {conditionLabels[listing.condition]}
        </span>
        {listing.isFeatured && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2.5 py-1 text-[11.5px] font-bold text-[#B45309]">
            <Star className="size-3 fill-current" aria-hidden="true" />
            Featured
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11.5px] font-bold tracking-wide text-[#0D7A6F] uppercase">
          {listing.categoryName}
        </p>
        <h2 className="mt-1.5 line-clamp-2 text-[16px] font-bold text-[#0F172A]">
          {listing.title}
        </h2>
        <p className="mt-1.5 line-clamp-2 text-[13px] text-[#64748B]">
          {listing.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <p className="text-[19px] font-extrabold text-[#0F172A]">
            {formatPrice(listing.price)}
          </p>
          <p className="flex min-w-0 items-center gap-1 text-[12.5px] text-[#64748B]">
            <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{listing.location}</span>
          </p>
        </div>

        <Link
          href={`/listings/${listing._id}`}
          className="mt-3 inline-flex h-10 w-full items-center justify-center rounded-[10px] bg-[#E6F5F3] text-[13.5px] font-semibold text-[#0D7A6F] transition-colors hover:bg-[#0D7A6F] hover:text-white"
        >
          View Details
        </Link>
      </div>
    </article>
  );
};

export default ListingCard;
