import { Check, X } from "lucide-react";
import { formatDateTime } from "@/lib/format";
import type { OrderDetails } from "@/types/seller";

type Step = {
  label: string;
  date?: string;
  isDone: boolean;
  isStopped?: boolean;
};

const buildSteps = (order: OrderDetails): Step[] => {
  const placed: Step = {
    label: "Order placed",
    date: order.createdAt,
    isDone: true,
  };
  const paid: Step = {
    label: "Payment confirmed",
    date: order.paidAt,
    isDone:
      order.paymentStatus === "paid" || order.paymentStatus === "refunded",
  };
  const shipped: Step = {
    label: "Shipped by the seller",
    date: order.shippedAt,
    isDone: order.status === "shipped" || order.status === "delivered",
  };
  const delivered: Step = {
    label: "Delivered",
    date: order.deliveredAt,
    isDone: order.status === "delivered",
  };

  // A stopped order keeps the steps it reached, then shows how it ended.
  if (order.status === "cancelled" || order.status === "refunded") {
    const isRefunded = order.paymentStatus === "refunded";
    return [
      placed,
      ...(paid.isDone ? [paid] : []),
      ...(order.shippedAt ? [{ ...shipped, isDone: true }] : []),
      ...(order.deliveredAt ? [{ ...delivered, isDone: true }] : []),
      {
        label: isRefunded ? "Payment refunded" : "Order cancelled",
        date: isRefunded ? order.refundedAt : order.cancelledAt,
        isDone: true,
        isStopped: true,
      },
    ];
  }
  return [placed, paid, shipped, delivered];
};

export const OrderTimeline = ({ order }: { order: OrderDetails }) => {
  const steps = buildSteps(order);

  return (
    <ol className="mt-5">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        const dotClass = step.isStopped
          ? "border-[#B91C1C] bg-[#B91C1C] text-white"
          : step.isDone
            ? "border-[#0D7A6F] bg-[#0D7A6F] text-white"
            : "border-[#CBD5E1] bg-white text-[#64748B]";
        const StepIcon = step.isStopped ? X : Check;

        return (
          <li key={step.label} className="flex gap-4">
            <div className="flex flex-col items-center">
              <span
                className={`flex size-7 shrink-0 items-center justify-center rounded-full border-2 text-[12px] font-bold ${dotClass}`}
              >
                {step.isDone ? (
                  <StepIcon className="size-3.5" aria-hidden="true" />
                ) : (
                  index + 1
                )}
              </span>
              {!isLast && (
                <span
                  className={`w-0.5 flex-1 ${steps[index + 1].isDone ? "bg-[#0D7A6F]" : "bg-[#E2E8F0]"}`}
                />
              )}
            </div>
            <div className={isLast ? "" : "pb-6"}>
              <p className="text-[14.5px] font-semibold text-[#0F172A]">
                {step.label}
              </p>
              <p className="mt-0.5 text-[13px] text-[#64748B]">
                {step.date
                  ? formatDateTime(step.date)
                  : step.isDone
                    ? "Completed"
                    : "Waiting"}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
};
