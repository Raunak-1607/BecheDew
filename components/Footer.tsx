"use client";

import React, { useState } from "react";
import Link from "next/link";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Browse Listings", href: "/listings" },
  { name: "Categories", href: "/categories" },
  { name: "Become a Seller", href: "/become-seller" },
];

const legalLinks = [
  { name: "About Us", href: "/about" },
  { name: "Contact Us", href: "/contact" },
  { name: "Terms of Service", href: "/terms" },
  { name: "Privacy Policy", href: "/privacy" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="w-full bg-[#0F172A] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="text-[20px] font-extrabold tracking-tight text-white">
                Bechedaw.com
              </span>
            </Link>
            <p className="mt-3.5 max-w-xs text-[13.5px] leading-relaxed text-[#94A3B8]">
              A trusted, verified community marketplace for buying and selling
              quality pre-owned goods with secure payments and full admin
              oversight.
            </p>

            {/* Social Links (New X Logo) */}
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (formerly Twitter)"
                className="flex size-8 items-center justify-center rounded-md bg-white/10 text-white transition-colors hover:bg-[#0D7A6F]"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex size-8 items-center justify-center rounded-md bg-white/10 text-[11px] font-bold text-[#CBD5E1] transition-colors hover:bg-[#0D7A6F] hover:text-white"
              >
                FB
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex size-8 items-center justify-center rounded-md bg-white/10 text-[11px] font-bold text-[#CBD5E1] transition-colors hover:bg-[#0D7A6F] hover:text-white"
              >
                IN
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex size-8 items-center justify-center rounded-md bg-white/10 text-[11px] font-bold text-[#CBD5E1] transition-colors hover:bg-[#0D7A6F] hover:text-white"
              >
                YT
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[13.5px] font-semibold text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-[13.5px] text-[#94A3B8] transition-colors hover:text-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Legal */}
          <div className="lg:col-span-2">
            <h3 className="text-[13.5px] font-semibold text-white">
              Company &amp; Legal
            </h3>
            <ul className="mt-4 space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-[13.5px] text-[#94A3B8] transition-colors hover:text-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="text-[13.5px] font-semibold text-white">Contact</h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#94A3B8]">
              <li>support@bechedaw.com</li>
              <li>+880 1700-000000</li>
              <li>Dhanmondi, Dhaka 1209</li>
            </ul>
          </div>

          {/* Newsletter (UI Only) */}
          <div className="sm:col-span-2 lg:col-span-3">
            <h3 className="text-[13.5px] font-semibold text-white">
              Stay Updated
            </h3>
            <p className="mt-4 text-[13.5px] leading-relaxed text-[#94A3B8]">
              Get weekly curated deals &amp; verified seller drops.
            </p>
            <form
              onSubmit={handleSubscribe}
              className="mt-4 flex flex-col gap-2.5 sm:flex-row lg:flex-col xl:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Enter your email"
                aria-label="Email address for newsletter"
                className="h-10 min-w-0 flex-1 rounded-lg border border-white/15 bg-white/5 px-3.5 text-[13.5px] text-white placeholder:text-[#64748B] transition-colors focus:border-[#0D7A6F] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#0D7A6F] px-4 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#095C54]"
              >
                Subscribe
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 text-xs text-[#5EEAD4]">
                Thanks for subscribing! (UI preview)
              </p>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-[12.5px] text-[#64748B] sm:flex-row">
          <p>© 2026 Bechedaw.com. All rights reserved.</p>
          <p>
            Secure payments via Stripe &amp; SSLCommerz • Powered by Bechedaw AI
            Assistant
          </p>
        </div>
      </div>
    </footer>
  );
}
