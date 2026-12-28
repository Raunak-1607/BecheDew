export const formatPrice = (amount: number) =>
  `৳ ${amount.toLocaleString("en-IN")}`;

export const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
  });

export const formatDateTime = (value: string) =>
  new Date(value).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    // Fixed, so the server and the browser print the same time.
    timeZone: "Asia/Dhaka",
  });

export const capitalize = (value: string) =>
  value.charAt(0).toUpperCase() + value.slice(1);
