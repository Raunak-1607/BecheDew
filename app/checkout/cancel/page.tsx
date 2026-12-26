import { ResultCard } from "@/components/orders/result-card";

const CheckoutCancelPage = () => (
  <ResultCard title="Payment cancelled">
    <p>
      You have not been charged. Your order is saved, so you can pay or cancel it
      from My Orders.
    </p>
  </ResultCard>
);

export default CheckoutCancelPage;
