"use client";

import { useRouter } from "next/navigation";
import { SellerApplicationForm } from "@/components/SellerApplicationForm";
import type { SellerApplication } from "@/lib/actions/users";

const BecomeSellerView = ({
  application,
}: {
  application: SellerApplication | null;
}) => {
  const router = useRouter();

  return (
    <section className="flex flex-1 items-center justify-center bg-[#F8FAFC] px-4 py-12 sm:px-6 sm:py-16">
      <div className="w-full max-w-[520px] rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-xs sm:p-10">
        <span className="inline-flex items-center rounded-full bg-[#FEF3C7] px-3 py-1 text-[11.5px] font-bold tracking-wide text-[#B45309]">
          SELLER UPGRADE APPLICATION
        </span>
        <h1 className="mt-4 text-[28px] font-extrabold tracking-tight text-[#0F172A] sm:text-[32px]">
          Become a Verified Seller
        </h1>
        <p className="mt-2 text-[14.5px] text-[#475569]">
          Submit your business details &amp; NID document for admin
          verification.
        </p>

        <SellerApplicationForm
          application={application}
          onSent={() => router.push("/seller-status")}
        />
      </div>
    </section>
  );
};

export default BecomeSellerView;
