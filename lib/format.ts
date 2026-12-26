export const formatPrice = (amount: number) =>
  `৳ ${amount.toLocaleString("en-IN")}`;

export const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
  });

export const capitalize = (value: string) =>
  value.charAt(0).toUpperCase() + value.slice(1);
