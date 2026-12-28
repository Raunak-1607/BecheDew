import { PaymentToast } from "@/components/orders/payment-toast";
import { ResultCard } from "@/components/orders/result-card";

const CheckoutCancelPage = () => (
  <ResultCard title="Payment cancelled">
    <PaymentToast
      id="cancelled"
      type="warning"
      title="Payment cancelled"
      description="You have not been charged."
    />
    <p>
      You have not been charged. Your order is saved, so you can pay or cancel it
      from My Orders.
    </p>
  </ResultCard>
);

export default CheckoutCancelPage;
