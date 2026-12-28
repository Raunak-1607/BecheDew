import Link from "next/link";
import { Check } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";

const benefits = [
  "Verified Sellers",
  "Moderated Listings",
  "Secure Payments",
  "Community Reviews",
  "AI Shopping Assistant",
];

export default function WhyChooseSection() {
  return (
    <section className="w-full bg-[#F8FAFC] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-[22px] font-bold tracking-tight text-[#0F172A] sm:text-[26px]">
          Why Choose Bechedaw.com?
        </h2>

        {/* Benefit Chips */}
        <RevealGroup className="mt-5 flex flex-wrap items-center gap-3">
          {benefits.map((benefit) => (
            <RevealItem
              key={benefit}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-[13.5px] font-semibold text-[#0F172A] shadow-2xs"
            >
              <Check
                className="size-4 stroke-[2.5] text-[#0F172A]"
                aria-hidden="true"
              />
              <span>{benefit}</span>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Sell CTA Banner */}
        <Reveal className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#0D7A6F] px-6 py-7 sm:flex-row sm:items-center sm:px-9 sm:py-8">
          <div>
            <h3 className="text-[20px] font-bold tracking-tight text-white sm:text-[24px]">
              Ready to sell your pre-owned items?
            </h3>
            <p className="mt-1 text-[13.5px] text-[#E6F5F3] sm:text-[14px]">
              Join thousands of verified community buyers and sellers.
            </p>
          </div>

          <Link
            href="/register?role=seller"
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-xl bg-white px-6 text-[14px] font-semibold text-[#0D7A6F] shadow-xs transition-colors hover:bg-[#E6F5F3]"
          >
            Start Selling Now
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
