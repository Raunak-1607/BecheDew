import Link from "next/link";
import { ShieldAlert } from "lucide-react";

export const SellerUnauthorized = () => (
  <section className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-4 py-16">
    <div className="w-full max-w-lg rounded-2xl border border-[#E2E8F0] bg-white p-8 text-center shadow-xs">
      <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-[#FEE2E2] text-[#B91C1C]">
        <ShieldAlert className="size-6" aria-hidden="true" />
      </span>
      <h1 className="mt-4 text-[24px] font-extrabold text-[#0F172A]">
        Unauthorized access
      </h1>
      <p className="mt-2 text-[14px] text-[#64748B]">
        Only approved sellers can open the seller dashboard.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex h-10 items-center justify-center rounded-[10px] bg-[#0D7A6F] px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#095C54]"
      >
        Back to Marketplace
      </Link>
    </div>
  </section>
);
