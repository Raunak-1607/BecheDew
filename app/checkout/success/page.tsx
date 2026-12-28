import { PaymentToast } from "@/components/orders/payment-toast";
import { ResultCard } from "@/components/orders/result-card";
import { getTokenByServer } from "@/lib/GetTokenServer";
import { checkoutVerify } from "@/lib/actions/payments";
import { formatPrice } from "@/lib/format";
import CheckAgain from "./components/CheckAgain";

const CheckoutSuccessPage = async ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) => {
  const { session_id: sessionId = "" } = await searchParams;
  const token = await getTokenByServer();
  // The API asks Stripe whether this session was really paid.
  const res = await checkoutVerify(sessionId, token);
  const result = res.ok ? res.data : undefined;

  if (!result) {
    return (
      <ResultCard title="Could not confirm yet">
        <p>{res.message || "Please try again."}</p>
        <CheckAgain />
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
      <PaymentToast
        id={sessionId}
        type={
          result.paymentStatus === "paid"
            ? "success"
            : result.paymentStatus === "failed"
              ? "danger"
              : "warning"
        }
        title={titles[result.paymentStatus]}
        description={`Order ${result.orderCode} • ${formatPrice(result.amount)}`}
      />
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

export default CheckoutSuccessPage;
