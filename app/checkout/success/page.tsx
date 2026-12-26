"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ResultCard } from "@/components/orders/result-card";
import { apiRequest, getErrorMessage } from "@/lib/api";
import { formatPrice } from "@/lib/format";

type Result = {
  orderCode: string;
  title: string;
  amount: number;
  paymentStatus: "unpaid" | "paid" | "failed" | "refunded";
};

const SuccessContent = () => {
  const sessionId = useSearchParams().get("session_id") ?? "";
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");

  // The server asks Stripe whether this session was really paid.
  const verify = useCallback(
    () =>
      apiRequest<Result>("/payments/verify", {
        method: "POST",
        body: JSON.stringify({ sessionId }),
      })
        .then((data) => {
          setError("");
          setResult(data);
        })
        .catch((err) => setError(getErrorMessage(err))),
    [sessionId]
  );

  useEffect(() => {
    verify();
  }, [verify]);

  if (!result) {
    return (
      <ResultCard title={error ? "Could not confirm yet" : "Checking payment…"}>
        {error && (
          <>
            <p>{error}</p>
            <button
              type="button"
              onClick={verify}
              className="mt-3 cursor-pointer font-semibold text-[#0D7A6F] hover:underline"
            >
              Check again
            </button>
          </>
        )}
      </ResultCard>
    );
  }

  const titles = {
    paid: "Payment successful",
    refunded: "Payment refunded",
    unpaid: "Payment not completed",
    failed: "Payment failed",
  };

  return (
    <ResultCard title={titles[result.paymentStatus]}>
      <p className="font-semibold text-[#0F172A]">{result.title}</p>
      <p className="mt-1">
        Order {result.orderCode} • {formatPrice(result.amount)}
      </p>
      {result.paymentStatus === "refunded" && (
        <p className="mt-2">
          This order could not be completed, so your money is being returned.
        </p>
      )}
    </ResultCard>
  );
};

const CheckoutSuccessPage = () => (
  <Suspense fallback={null}>
    <SuccessContent />
  </Suspense>
);

export default CheckoutSuccessPage;
