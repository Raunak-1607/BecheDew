"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { authClient } from "@/lib/auth-client";

const dashboardPath = {
  user: "/dashboard/Buyer",
  seller: "/dashboard/Seller",
  admin: "/dashboard/Admin",
};

export default function DashboardPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (isPending) return;

    if (!session?.user) {
      router.replace("/login?callbackUrl=/dashboard");
      return;
    }

    const role = session.user.role;
    const destination =
      role === "seller" || role === "admin"
        ? dashboardPath[role]
        : dashboardPath.user;

    router.replace(destination);
  }, [isPending, router, session]);

  return (
    <section className="flex flex-1 flex-col items-center justify-center bg-[#F8FAFC] px-4 py-24">
      <div className="flex flex-col items-center gap-3 text-center">
        <span className="flex size-11 items-center justify-center rounded-2xl bg-[#E6F5F3] text-[#0D7A6F]">
          <Loader2 className="size-5 animate-spin" aria-hidden="true" />
        </span>
        <p className="text-[14.5px] font-medium text-[#475569]">
          Opening your dashboard...
        </p>
      </div>
    </section>
  );
}
