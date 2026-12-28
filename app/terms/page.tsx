import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service — Bechedaw.com",
  description: "The rules for buying and selling on Bechedaw.com.",
};

const sections: LegalSection[] = [
  {
    id: "accounts",
    title: "Your account",
    points: [
      "Give correct details when you register, and keep your password private.",
      "You are responsible for what happens under your account.",
      "We can ban accounts that break these terms. A banned account cannot log in.",
    ],
  },
  {
    id: "selling",
    title: "Selling",
    points: [
      "Sellers must send their business details and an NID or business document. An admin reviews each application before the seller can list products.",
      "Every new listing stays pending until an admin approves it.",
      "Describe the item honestly. The photos, condition, price and location must match the real product.",
      "Ship paid orders promptly and keep the order status up to date.",
      "Price and title are locked while a listing has an active order.",
    ],
  },
  {
    id: "prohibited-items",
    title: "Items you cannot sell",
    points: [
      "Stolen, counterfeit or illegal goods.",
      "Weapons, drugs and other dangerous or restricted products.",
      "Anything you do not own or do not have the right to sell.",
      "We can reject or remove any listing that breaks these rules.",
    ],
  },
  {
    id: "payments",
    title: "Buying and payments",
    points: [
      "Prices are in Bangladeshi Taka (BDT). You pay the price shown at checkout.",
      "Payments are processed by Stripe. We do not see or store your card details.",
      "An order is confirmed only after we have verified the payment.",
      "Please do not pay a seller outside Bechedaw.com. We cannot help with those payments.",
    ],
  },
  {
    id: "refunds",
    title: "Cancellations and refunds",
    points: [
      "You can cancel an order yourself while it is unpaid.",
      "For a paid order, contact support. An admin reviews the request and makes any refund through Stripe.",
      "If an item is sold to someone else before your payment completes, your payment is returned.",
    ],
  },
  {
    id: "reviews",
    title: "Reviews",
    points: [
      "Only buyers with a delivered order can leave a review, once per order.",
      "Reviews must be honest and respectful. Admins can remove abusive or fake reviews.",
    ],
  },
  {
    id: "assistant",
    title: "Bechedaw Assistant",
    points: [
      "The assistant uses AI and can make mistakes. Check the listing page before you buy.",
    ],
  },
  {
    id: "responsibility",
    title: "Our role",
    points: [
      "Bechedaw.com connects buyers and sellers. The seller, not Bechedaw.com, owns the item and is responsible for its description and condition.",
      "Nothing in these terms limits the rights you have under the laws of Bangladesh.",
      "We may update these terms. The date at the top shows the latest version.",
    ],
  },
];

const TermsPage = () => (
  <LegalPage
    label="Legal"
    title="Terms of Service"
    description="These are the rules for using Bechedaw.com. By creating an account, you agree to follow them."
    updatedAt="28 December 2026"
    sections={sections}
  />
);

export default TermsPage;
