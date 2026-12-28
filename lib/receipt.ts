import { formatDateTime, formatPrice } from "@/lib/format";
import type { OrderDetails } from "@/types/seller";

// A4 in points. Drawn three times larger so the text stays sharp.
const WIDTH = 595;
const HEIGHT = 842;
const SCALE = 3;
const MARGIN = 48;

const splitLines = (
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
) => {
  const lines = [""];
  for (const word of text.split(/\s+/)) {
    const last = lines.length - 1;
    const next = lines[last] ? `${lines[last]} ${word}` : word;
    if (ctx.measureText(next).width <= maxWidth || !lines[last]) {
      lines[last] = next;
    } else {
      lines.push(word);
    }
  }
  return lines;
};

// Drawn on a canvas first, because PDF fonts have no Bangla letters or ৳ sign.
export const downloadReceipt = async (order: OrderDetails) => {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH * SCALE;
  canvas.height = HEIGHT * SCALE;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not available.");
  const family = getComputedStyle(document.body).fontFamily;

  const write = (
    text: string,
    x: number,
    y: number,
    { size = 11, weight = 400, color = "#0F172A", right = false } = {}
  ) => {
    ctx.font = `${weight} ${size}px ${family}`;
    ctx.fillStyle = color;
    ctx.textAlign = right ? "right" : "left";
    ctx.fillText(text, x, y);
  };
  const line = (y: number) => {
    ctx.fillStyle = "#E2E8F0";
    ctx.fillRect(MARGIN, y, WIDTH - MARGIN * 2, 1);
  };

  ctx.scale(SCALE, SCALE);
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.fillStyle = "#0D7A6F";
  ctx.fillRect(0, 0, WIDTH, 8);

  const end = WIDTH - MARGIN;
  const isRefunded = order.paymentStatus === "refunded";
  write("Bechedaw.com", MARGIN, 66, { size: 22, weight: 800 });
  write("Payment Receipt", MARGIN, 86, { size: 12, color: "#64748B" });
  write(isRefunded ? "REFUNDED" : "PAID", end, 66, {
    size: 16,
    weight: 800,
    color: isRefunded ? "#B91C1C" : "#15803D",
    right: true,
  });
  write(`#${order.orderCode}`, end, 86, {
    size: 12,
    color: "#64748B",
    right: true,
  });
  line(106);

  const rows: [string, string][] = [
    ["Item", order.listingSnapshot.title],
    ["Order date", formatDateTime(order.createdAt)],
    ["Payment date", order.paidAt ? formatDateTime(order.paidAt) : "—"],
    ["Payment method", "Stripe"],
    ["Buyer", order.buyerName || "—"],
    ["Shipping address", order.shippingAddress],
    ["Phone", order.phone],
    ["Seller", order.seller.name || "—"],
  ];
  let y = 136;
  for (const [label, value] of rows) {
    write(label, MARGIN, y, { color: "#64748B" });
    ctx.font = `600 11px ${family}`;
    for (const part of splitLines(ctx, value, end - 190)) {
      write(part, 190, y, { weight: 600 });
      y += 16;
    }
    y += 10;
  }

  line(y);
  write(isRefunded ? "Refunded amount" : "Total paid", MARGIN, y + 32, {
    size: 13,
    weight: 700,
  });
  write(formatPrice(order.amount), end, y + 32, {
    size: 18,
    weight: 800,
    color: "#0D7A6F",
    right: true,
  });
  write("Thank you for buying on Bechedaw.com.", MARGIN, HEIGHT - 48, {
    size: 10,
    color: "#64748B",
  });

  // Loaded only when someone asks for a receipt.
  const { jsPDF } = await import("jspdf");
  const pdf = new jsPDF({ unit: "pt", format: "a4" });
  pdf.addImage(
    canvas.toDataURL("image/jpeg", 0.92),
    "JPEG",
    0,
    0,
    pdf.internal.pageSize.getWidth(),
    pdf.internal.pageSize.getHeight()
  );
  pdf.save(`Bechedaw-receipt-${order.orderCode}.pdf`);
};
