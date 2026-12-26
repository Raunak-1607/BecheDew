"use client";

import { useRouter } from "next/navigation";

const CheckAgain = () => {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.refresh()}
      className="mt-3 cursor-pointer font-semibold text-[#0D7A6F] hover:underline"
    >
      Check again
    </button>
  );
};

export default CheckAgain;
