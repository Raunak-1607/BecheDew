import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <section
      className="flex flex-1 flex-col items-center justify-center bg-[#F8FAFC] px-4 py-24"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="flex flex-col items-center gap-4">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-[#E6F5F3] text-[#0D7A6F]">
          <Loader2 className="size-6 animate-spin" aria-hidden="true" />
        </span>

        <div className="text-center">
          <p className="text-[15px] font-semibold text-[#0F172A]">
            Loading Bechedaw.com...
          </p>
          <p className="mt-1 text-[13px] text-[#64748B]">
            Please wait a moment.
          </p>
        </div>
      </div>
    </section>
  );
}
