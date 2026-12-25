import Link from "next/link";
import {
  BadgeCheck,
  ShieldCheck,
  Sparkles,
  Star,
  CreditCard,
  ArrowRight,
} from "lucide-react";

const trustPillars = [
  {
    title: "Verified Sellers",
    description:
      "Every seller submits business details and NID verification documents for admin approval before listing products.",
    icon: BadgeCheck,
  },
  {
    title: "Moderated Listings",
    description:
      "New listings remain pending until reviewed by our moderation team, keeping spam and counterfeit items off the marketplace.",
    icon: ShieldCheck,
  },
  {
    title: "Secure Payments",
    description:
      "Every transaction is verified server-side through Stripe and SSLCommerz using authoritative database pricing and unique transaction IDs.",
    icon: CreditCard,
  },
  {
    title: "Community Reviews",
    description:
      "Only buyers with delivered orders can leave one verified rating and review, building real seller trust scores.",
    icon: Star,
  },
];

const steps = [
  {
    step: "Step 1",
    title: "Create Account",
    description: "Sign up as a buyer immediately or apply to become a verified seller.",
  },
  {
    step: "Step 2",
    title: "List or Browse",
    description: "Post moderated listings or filter pre-owned goods by category, price, and location.",
  },
  {
    step: "Step 3",
    title: "Pay Securely",
    description: "Complete checkout safely using Stripe or SSLCommerz with server verification.",
  },
  {
    step: "Step 4",
    title: "Receive & Review",
    description: "Confirm delivery in your dashboard and share a verified seller rating.",
  },
];

const AboutPage = () => {
  return (
    <section className="w-full flex-1 bg-[#F8FAFC] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-12">
        {/* Intro Card */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-xs sm:p-10 lg:p-12">
          <span className="inline-flex items-center rounded-full bg-[#E6F5F3] px-3 py-1 text-[11.5px] font-bold tracking-wide text-[#0D7A6F]">
            ABOUT BECHEDAW.COM
          </span>
          <h1 className="mt-4 max-w-3xl text-[30px] font-extrabold leading-[1.18] tracking-tight text-[#0F172A] sm:text-[40px]">
            Built to Make Pre-Owned Buying &amp; Selling Safe Again.
          </h1>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-[#475569] sm:text-[16px]">
            Bechedaw.com replaces unverified social media buy-and-sell groups
            with a structured community marketplace featuring mandatory seller
            verification, moderated listings, verified buyer reviews, and
            server-verified Stripe &amp; SSLCommerz payments.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/listings"
              className="inline-flex h-11 items-center justify-center rounded-[10px] bg-[#0D7A6F] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#095C54]"
            >
              Explore Listings
            </Link>
            <Link
              href="/register?role=seller"
              className="inline-flex h-11 items-center justify-center rounded-[10px] border border-[#CBD5E1] bg-white px-6 text-[14px] font-semibold text-[#0F172A] transition-colors hover:bg-[#F1F5F9]"
            >
              Start Selling
            </Link>
          </div>
        </div>

        {/* Trust Pillars */}
        <div>
          <h2 className="text-[22px] font-bold tracking-tight text-[#0F172A] sm:text-[26px]">
            Why Choose Bechedaw.com?
          </h2>
          <p className="mt-1.5 text-[14.5px] text-[#64748B]">
            Every layer of the platform is designed for accountability and trust.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {trustPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-[#E6F5F3] text-[#0D7A6F]">
                  <pillar.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-[16px] font-bold text-[#0F172A]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#475569]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* How It Works */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-xs sm:p-10">
          <h2 className="text-[22px] font-bold tracking-tight text-[#0F172A] sm:text-[24px]">
            How It Works
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5"
              >
                <span className="text-[12px] font-bold text-[#0D7A6F]">
                  {item.step}
                </span>
                <h3 className="mt-1.5 text-[15.5px] font-bold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#475569]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* AI Assistant & Contact Banner */}
        <div className="flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#0D7A6F] p-7 text-white sm:flex-row sm:items-center sm:p-9">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11.5px] font-semibold text-white">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Powered by Bechedaw AI Assistant
            </span>
            <h2 className="mt-3 text-[22px] font-bold tracking-tight sm:text-[24px]">
              Have questions about buying, selling, or verification?
            </h2>
            <p className="mt-1.5 text-[14px] text-[#E6F5F3]">
              Our support team in Dhaka is here to help with orders, seller
              approvals, and general inquiries.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-[10px] bg-white px-6 text-[14px] font-semibold text-[#0D7A6F] transition-colors hover:bg-[#E6F5F3]"
          >
            <span>Contact Support</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
