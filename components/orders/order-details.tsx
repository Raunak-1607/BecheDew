"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, BadgeCheck, Download } from "lucide-react";
import { toast } from "@heroui/react";
import { OrderActions } from "@/components/orders/order-actions";
import { OrderTimeline } from "@/components/orders/order-timeline";
import { capitalize, formatDateTime, formatPrice } from "@/lib/format";
import { LOAD_ERROR } from "@/lib/messages";
import { downloadReceipt } from "@/lib/receipt";
import type { OrderDetails as Details } from "@/types/seller";

const cardClass =
  "rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs sm:p-6";
const headingClass = "text-[16px] font-bold text-[#0F172A]";

const statusTone: Record<string, string> = {
  delivered: "bg-[#DCFCE7] text-[#15803D]",
  paid: "bg-[#DCFCE7] text-[#15803D]",
  confirmed: "bg-[#DBEAFE] text-[#1D4ED8]",
  shipped: "bg-[#DBEAFE] text-[#1D4ED8]",
  cancelled: "bg-[#FEE2E2] text-[#B91C1C]",
  failed: "bg-[#FEE2E2] text-[#B91C1C]",
  refunded: "bg-[#FEE2E2] text-[#B91C1C]",
};

const Badge = ({ value }: { value: string }) => (
  <span
    className={`inline-flex rounded-full px-2.5 py-0.5 text-[12px] font-bold ${statusTone[value] ?? "bg-[#FEF3C7] text-[#B45309]"}`}
  >
    {capitalize(value)}
  </span>
);

const Rows = ({ rows }: { rows: [string, React.ReactNode][] }) => (
  <dl className="mt-4 space-y-3 text-[14px]">
    {rows.map(([label, value]) => (
      <div key={label} className="flex justify-between gap-4">
        <dt className="shrink-0 text-[#64748B]">{label}</dt>
        <dd className="min-w-0 text-right font-medium break-words text-[#0F172A]">
          {value}
        </dd>
      </div>
    ))}
  </dl>
);

export const OrderDetails = ({
  order,
  backHref,
}: {
  // undefined = the request failed.
  order: Details | undefined;
  backHref: string;
}) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const backLink = (
    <Link
      href={backHref}
      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0D7A6F] hover:underline"
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      Back to orders
    </Link>
  );

  if (!order) {
    return (
      <div className="space-y-5">
        {backLink}
        <p role="alert" className={`${cardClass} text-[14px] text-[#475569]`}>
          {LOAD_ERROR}
        </p>
      </div>
    );
  }

  const hasReceipt =
    order.paymentStatus === "paid" || order.paymentStatus === "refunded";

  const handleReceipt = async () => {
    setIsDownloading(true);
    try {
      await downloadReceipt(order);
      toast.success("Receipt downloaded");
    } catch {
      toast.danger("Could not create the receipt", {
        description: "Please try again.",
      });
    }
    setIsDownloading(false);
  };

  return (
    <div className="space-y-5">
      {backLink}

      <div className={`flex flex-wrap items-center gap-4 ${cardClass}`}>
        {order.listingSnapshot.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={order.listingSnapshot.image}
            alt={order.listingSnapshot.title}
            className="size-20 rounded-xl border border-[#E2E8F0] object-cover"
          />
        )}
        <div className="min-w-0 flex-1 basis-60">
          <p className="text-[13px] text-[#64748B]">Order #{order.orderCode}</p>
          <h2 className="mt-0.5 text-[18px] font-bold break-words text-[#0F172A]">
            {order.listingSnapshot.title}
          </h2>
          <p className="mt-1 text-[17px] font-extrabold text-[#0D7A6F]">
            {formatPrice(order.amount)}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <OrderActions order={order} look="button" />
          {hasReceipt && (
            <button
              type="button"
              onClick={handleReceipt}
              disabled={isDownloading}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-[10px] border border-[#CBD5E1] bg-white px-5 text-[13.5px] font-semibold text-[#0F172A] hover:bg-[#F1F5F9] disabled:opacity-70"
            >
              <Download className="size-4" aria-hidden="true" />
              {isDownloading ? "Preparing..." : "Download Receipt"}
            </button>
          )}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className={cardClass}>
          <h3 className={headingClass}>Order Timeline</h3>
          <OrderTimeline order={order} />
        </div>

        <div className="space-y-5">
          <div className={cardClass}>
            <h3 className={headingClass}>Payment &amp; Delivery</h3>
            <Rows
              rows={[
                ["Order status", <Badge key="status" value={order.status} />],
                [
                  "Payment status",
                  <Badge key="payment" value={order.paymentStatus} />,
                ],
                ["Order date", formatDateTime(order.createdAt)],
                ["Shipping address", order.shippingAddress],
                ["Phone", order.phone],
              ]}
            />
          </div>

          <div className={cardClass}>
            <h3 className={headingClass}>Seller</h3>
            <Rows
              rows={[
                [
                  "Name",
                  <span key="name" className="inline-flex items-center gap-1.5">
                    {order.seller.name || "—"}
                    {order.seller.isVerified && (
                      <BadgeCheck
                        className="size-4 text-[#0D7A6F]"
                        aria-label="Verified seller"
                      />
                    )}
                  </span>,
                ],
                ...(hasReceipt
                  ? ([
                      ["Email", order.seller.email || "—"],
                      ["Phone", order.seller.phone || "—"],
                    ] as [string, string][])
                  : []),
              ]}
            />
            {!hasReceipt && (
              <p className="mt-3 text-[13px] text-[#64748B]">
                Contact details appear after payment.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
