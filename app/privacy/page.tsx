import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy — Bechedaw.com",
  description: "What Bechedaw.com collects, why, and who can see it.",
};

const sections: LegalSection[] = [
  {
    id: "what-we-collect",
    title: "What we collect",
    points: [
      "Account details: your name, email, password and profile image. Passwords are stored in hashed form, never as plain text.",
      "Order details: your shipping address, phone number and order history.",
      "Seller details: your business name, description and NID or business document.",
      "Activity: your listings, wishlist and reviews.",
    ],
  },
  {
    id: "how-we-use-it",
    title: "How we use it",
    points: [
      "To run your account, process orders and show your dashboard.",
      "To check sellers before they can list products.",
      "To handle refunds and support requests, and to stop fraud and abuse.",
      "We do not sell your personal information.",
    ],
  },
  {
    id: "who-can-see-it",
    title: "Who can see it",
    points: [
      "Everyone can see listings, the seller's name and rating, and reviews with a shortened reviewer name.",
      "A seller can see the name and delivery details of buyers who ordered from them.",
      "Admins can see accounts, seller applications, orders and payment records so they can manage the platform.",
    ],
  },
  {
    id: "other-services",
    title: "Services we use",
    points: [
      "Stripe processes payments. Your card details go to Stripe, not to us.",
      "ImgBB hosts uploaded images, including seller documents. Anyone who has an image's link can open it.",
      "Google Gemini powers Bechedaw Assistant. It receives your chat messages and, if you ask about your order, your latest order's product, amount, date and status. It does not receive your address or phone number.",
    ],
  },
  {
    id: "assistant",
    title: "Chatting with the assistant",
    points: [
      "Do not type passwords, card numbers, NID numbers or other private details into the chat.",
      "We do not save your chat in our database. Google handles the messages it receives under its own terms.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies",
    points: [
      "We use cookies to keep you logged in. We do not use advertising cookies.",
    ],
  },
  {
    id: "your-choices",
    title: "Your choices",
    points: [
      "You can ask us for a copy of your information, or ask us to correct or delete it.",
      "Some order and payment records may be kept after your account is deleted, so past sales stay correct.",
      "We may update this policy. The date at the top shows the latest version.",
    ],
  },
];

const PrivacyPage = () => (
  <LegalPage
    label="Legal"
    title="Privacy Policy"
    description="This page explains what information Bechedaw.com collects, why we need it, and who can see it."
    updatedAt="28 December 2026"
    sections={sections}
  />
);

export default PrivacyPage;
