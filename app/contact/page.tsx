"use client";

import React, { useState } from "react";
import { Clock, Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";

const contactDetails = [
  {
    label: "Email Support",
    value: "support@bechedaw.com",
    icon: Mail,
  },
  {
    label: "Phone",
    value: "+880 1700-000000",
    icon: Phone,
  },
  {
    label: "Office Address",
    value: "Dhanmondi, Dhaka 1209",
    icon: MapPin,
  },
  {
    label: "Support Hours",
    value: "Sat – Thu, 9:00 AM – 8:00 PM",
    icon: Clock,
  },
];

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
  };

  return (
    <section className="w-full flex-1 bg-[#F8FAFC] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-[#E6F5F3] px-3 py-1 text-[11.5px] font-bold tracking-wide text-[#0D7A6F]">
            CONTACT SUPPORT
          </span>
          <h1 className="mt-4 text-[30px] font-extrabold tracking-tight text-[#0F172A] sm:text-[40px]">
            How can we help you?
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
            Reach out for order support, seller verification inquiries, payment
            questions, or general feedback about Bechedaw.com.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left — Contact Information */}
          <div className="space-y-4 lg:col-span-5">
            {contactDetails.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#E6F5F3] text-[#0D7A6F]">
                  <item.icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[12.5px] font-medium text-[#64748B]">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-[15px] font-semibold text-[#0F172A]">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right — Contact Support Form */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-xs sm:p-9 lg:col-span-7">
            <h2 className="text-[20px] font-bold text-[#0F172A]">
              Send us a message
            </h2>
            <p className="mt-1 text-[13.5px] text-[#64748B]">
              support@bechedaw.com • +880 1700-000000 • Dhanmondi, Dhaka
            </p>

            {submitted && (
              <div className="mt-5 flex items-center gap-2.5 rounded-xl bg-[#DCFCE7] px-4 py-3 text-[13.5px] font-medium text-[#15803D]">
                <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
                <span>
                  Message received! Our support team will get back to you soon.
                  (UI preview)
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-1.5 block text-[13.5px] font-semibold text-[#0F172A]"
                  >
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    placeholder="Enter your name"
                    className="h-11 w-full rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0D7A6F] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-[13.5px] font-semibold text-[#0F172A]"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="h-11 w-full rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0D7A6F] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-1.5 block text-[13.5px] font-semibold text-[#0F172A]"
                >
                  Topic
                </label>
                <select
                  id="subject"
                  name="subject"
                  defaultValue="order-support"
                  className="h-11 w-full rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-[14px] text-[#0F172A] transition-colors focus:border-[#0D7A6F] focus:bg-white focus:outline-none"
                >
                  <option value="order-support">Order Support</option>
                  <option value="seller-verification">
                    Seller Verification
                  </option>
                  <option value="payment-issue">Payment / Refund Inquiry</option>
                  <option value="general">General Inquiry</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-[13.5px] font-semibold text-[#0F172A]"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Order support, seller verification, or general inquiry..."
                  className="w-full resize-none rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0D7A6F] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#0D7A6F] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#095C54]"
              >
                <Send className="size-4" aria-hidden="true" />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
