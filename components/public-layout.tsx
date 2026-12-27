"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ChatWidget from "@/components/chat/ChatWidget";

function HeaderNav() {
  const pathname = usePathname();
  if (pathname.startsWith("/dashboard")) return null;
  return <Navbar />;
}

const Assistant = () => {
  const pathname = usePathname();
  if (pathname.startsWith("/dashboard")) return null;
  return <ChatWidget />;
};

function BottomFooter() {
  const pathname = usePathname();
  if (pathname.startsWith("/dashboard")) return null;
  return <Footer />;
}

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC]">
      <Suspense fallback={<div className="h-[72px] w-full bg-white" />}>
        <HeaderNav />
      </Suspense>
      <main className="flex flex-1 flex-col">{children}</main>
      <Suspense fallback={null}>
        <BottomFooter />
      </Suspense>
      <Suspense fallback={null}>
        <Assistant />
      </Suspense>
    </div>
  );
}
