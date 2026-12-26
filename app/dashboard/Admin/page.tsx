import Link from "next/link";

export default function AdminDashboardPage() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-4 py-16">
      <div className="w-full max-w-lg rounded-2xl border border-[#E2E8F0] bg-white p-8 text-center shadow-xs">
        <span className="inline-flex items-center rounded-full bg-[#E6F5F3] px-3 py-1 text-[11.5px] font-bold text-[#0D7A6F]">
          PLATFORM ADMIN
        </span>
        <h1 className="mt-4 text-[26px] font-extrabold text-[#0F172A]">
          Admin Dashboard
        </h1>
        <p className="mt-2 text-[14px] text-[#64748B]">
          Admin sidebar, tabular analytics, seller verification, listing
          moderation, and user management will be built here next.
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
}
