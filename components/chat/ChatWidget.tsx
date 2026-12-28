"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Sparkles, X } from "lucide-react";
import { motion } from "motion/react";
import ChatPanel from "@/components/chat/ChatPanel";

const ChatWidget = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // Kept off the payment pages, so nothing covers the form.
  if (pathname.startsWith("/checkout")) return null;

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {/* Hidden instead of removed, so closing keeps the conversation. */}
      <motion.div
        initial={false}
        animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className={isOpen ? "" : "hidden"}
      >
        <ChatPanel isOpen={isOpen} />
      </motion.div>
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-label={
          isOpen ? "Close Bechedaw Assistant" : "Open Bechedaw Assistant"
        }
        className="inline-flex size-14 cursor-pointer items-center justify-center rounded-full bg-[#0D7A6F] text-white shadow-lg transition-colors hover:bg-[#095C54]"
      >
        {isOpen ? (
          <X className="size-6" aria-hidden="true" />
        ) : (
          <Sparkles className="size-6" aria-hidden="true" />
        )}
      </button>
    </div>
  );
};

export default ChatWidget;
