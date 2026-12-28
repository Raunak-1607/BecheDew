import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";

import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import PublicLayout from "@/components/public-layout";
import Toaster from "@/components/Toaster";
import { cn } from "@/lib/utils";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
});

export const metadata: Metadata = {
  title: "Bechedaw.com — Community Buy & Sell Marketplace",
  description:
    "A clean, verified community marketplace for pre-owned goods with moderated listings, secure Stripe & SSLCommerz payments, and an AI shopping assistant.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={cn(plusJakartaSans.variable, "antialiased font-sans")}
    >
      <body className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
        >
          <PublicLayout>{children}</PublicLayout>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
