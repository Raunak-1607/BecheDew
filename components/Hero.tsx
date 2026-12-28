import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

export default function Hero() {
  return (
    <section className="w-full bg-[#F8FAFC] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
      <RevealGroup className="mx-auto max-w-3xl text-center">
        <RevealItem>
          <h1 className="text-[34px] leading-[1.15] font-extrabold tracking-[-0.025em] text-[#0F172A] sm:text-[44px] lg:text-[52px]">
            Buy &amp; Sell Pre-Owned Goods
            <br />
            Simply &amp; Safely.
          </h1>
        </RevealItem>

        <RevealItem>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-[#475569] sm:text-[16px]">
            A clean, verified community marketplace with moderated listings,
            secure Stripe &amp; SSLCommerz payments, and an AI shopping
            assistant.
          </p>
        </RevealItem>

        <RevealItem>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/register?role=seller"
              className="inline-flex h-11 items-center justify-center rounded-[10px] bg-[#0D7A6F] px-6 text-[14px] font-semibold text-white shadow-xs transition-colors hover:bg-[#095C54]"
            >
              Start Selling
            </Link>

            <Link
              href="/listings"
              className="inline-flex h-11 items-center justify-center rounded-[10px] border border-[#CBD5E1] bg-white px-6 text-[14px] font-semibold text-[#0F172A] transition-colors hover:bg-[#F1F5F9]"
            >
              Explore Listings
            </Link>

            <Link
              href="/dashboard"
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-[10px] bg-[#E6F5F3] px-6 text-[14px] font-semibold text-[#0D7A6F] transition-colors hover:bg-[#D1EDE9]"
            >
              <span>Go to Dashboard</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </RevealItem>
      </RevealGroup>
    </section>
  );
}
