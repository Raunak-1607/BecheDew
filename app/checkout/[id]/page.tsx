"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useApiData } from "@/hooks/use-api-data";
import { apiRequest, getErrorMessage } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { formatPrice } from "@/lib/format";
import type { ListingDetails } from "@/types/listing";

const cardClass = "rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs";
const inputClass =
  "mt-1.5 block w-full rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-[14px] font-normal focus:border-[#0D7A6F] focus:outline-none";

const CheckoutPage = () => {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const {
    data: listing,
    error,
    isLoading,
  } = useApiData<ListingDetails>(`/listings/${encodeURIComponent(id)}`);
  const [isPaying, setIsPaying] = useState(false);
  const [payError, setPayError] = useState("");

  useEffect(() => {
    if (!isPending && !session) router.replace("/login");
  }, [isPending, session, router]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setIsPaying(true);
    setPayError("");
    try {
      // Only the listing id is sent. The server reads the price itself.
      const order = await apiRequest<{ _id: string }>("/orders", {
        method: "POST",
        body: JSON.stringify({
          listingId: id,
          shippingAddress: form.get("shippingAddress"),
          phone: form.get("phone"),
        }),
      });
      const { url } = await apiRequest<{ url: string }>("/payments/initiate", {
        method: "POST",
        body: JSON.stringify({ orderId: order._id }),
      });
      window.location.assign(url);
    } catch (err) {
      setPayError(getErrorMessage(err));
      setIsPaying(false);
    }
  };

  return (
    <section className="w-full flex-1 bg-[#F8FAFC] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-[24px] font-extrabold text-[#0F172A]">Checkout</h1>

        {isLoading || isPending ? (
          <Skeleton className="mt-6 h-[320px] rounded-2xl" />
        ) : !listing ? (
          <p className="mt-6 text-[15px] text-[#64748B]">
            {error}{" "}
            <Link href="/listings" className="font-semibold text-[#0D7A6F]">
              Back to listings
            </Link>
          </p>
        ) : (
          <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <form onSubmit={handleSubmit} className={`space-y-4 ${cardClass}`}>
              <h2 className="text-[17px] font-bold text-[#0F172A]">
                Shipping Details
              </h2>
              <label className="block text-[13.5px] font-semibold text-[#0F172A]">
                Address
                <textarea
                  name="shippingAddress"
                  rows={3}
                  required
                  minLength={10}
                  maxLength={300}
                  placeholder="House, road, area, city"
                  className={`resize-none ${inputClass}`}
                />
              </label>
              <label className="block text-[13.5px] font-semibold text-[#0F172A]">
                Phone
                <input
                  name="phone"
                  type="tel"
                  required
                  pattern="\+?[0-9 \-]{7,20}"
                  placeholder="01XXXXXXXXX"
                  className={inputClass}
                />
              </label>

              {payError && (
                <p
                  role="alert"
                  className="rounded-xl bg-[#FEE2E2] px-4 py-3 text-[13.5px] font-medium text-[#B91C1C]"
                >
                  {payError}
                </p>
              )}

              <button
                type="submit"
                disabled={isPaying}
                className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#0D7A6F] text-[14px] font-semibold text-white hover:bg-[#095C54] disabled:opacity-70"
              >
                <Lock className="size-4" aria-hidden="true" />
                {isPaying ? "Opening Stripe…" : "Pay with Stripe"}
              </button>
            </form>

            <aside className={`h-fit ${cardClass}`}>
              <h2 className="text-[17px] font-bold text-[#0F172A]">
                Order Summary
              </h2>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={listing.images[0]}
                alt={listing.title}
                className="mt-4 aspect-[16/10] w-full rounded-xl object-cover"
              />
              <p className="mt-3 text-[14px] font-semibold break-words text-[#0F172A]">
                {listing.title}
              </p>
              <p className="mt-3 flex items-center justify-between border-t border-[#E2E8F0] pt-3 text-[14px] text-[#64748B]">
                Total
                <span className="text-[22px] font-extrabold text-[#0D7A6F]">
                  {formatPrice(listing.price)}
                </span>
              </p>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
};

export default CheckoutPage;
