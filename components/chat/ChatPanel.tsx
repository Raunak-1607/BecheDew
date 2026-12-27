"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MapPin, Sparkles } from "lucide-react";
import {
  sendChatMessage,
  type ChatListing,
  type ChatTurn,
} from "@/lib/actions/chat";
import { authClient } from "@/lib/auth-client";
import { capitalize, formatPrice } from "@/lib/format";

type Message = ChatTurn & {
  id: number;
  listings?: ChatListing[];
  isError?: boolean;
};

const WELCOME: Message = {
  id: 0,
  role: "assistant",
  content:
    "Hi! Tell me what you are looking for, or ask about buying, selling, payments and reviews.",
};

const suggestions = [
  "I need a used iPhone under 30,000 BDT in Dhaka",
  "How do I become a seller?",
  "What does refurbished mean?",
];

const ListingLink = ({ listing }: { listing: ChatListing }) => (
  <Link
    href={`/listings/${listing._id}`}
    className="flex items-center justify-between gap-3 rounded-[10px] border border-[#E2E8F0] bg-white px-3.5 py-2.5 transition-colors hover:border-[#0D7A6F]"
  >
    <span className="min-w-0">
      <span className="block truncate text-[13.5px] font-semibold text-[#0F172A]">
        {listing.title}
      </span>
      <span className="mt-0.5 flex items-center gap-1 text-[12px] text-[#64748B]">
        <MapPin className="size-3 shrink-0" aria-hidden="true" />
        <span className="truncate">
          {listing.location} • {capitalize(listing.condition)}
        </span>
      </span>
    </span>
    <span className="shrink-0 text-[14px] font-bold text-[#0D7A6F]">
      {formatPrice(listing.price)}
    </span>
  </Link>
);

const ChatPanel = ({ isOpen }: { isOpen: boolean }) => {
  const { data: session } = authClient.useSession();
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, isSending, isOpen]);

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || isSending) return;

    // Earlier turns let the assistant understand "any cheaper ones?".
    const history = messages
      .filter((item) => item.id !== WELCOME.id && !item.isError)
      .slice(-6)
      .map((item) => ({ role: item.role, content: item.content }));

    setMessages((current) => [
      ...current,
      { id: nextId.current++, role: "user", content },
    ]);
    setInput("");
    setIsSending(true);
    const res = await sendChatMessage(content, history);
    setMessages((current) => [
      ...current,
      {
        id: nextId.current++,
        role: "assistant",
        content:
          res.data?.message ||
          res.message ||
          "Sorry, I could not reply. Please try again.",
        listings: res.data?.listings,
        isError: !res.ok,
      },
    ]);
    setIsSending(false);
  };

  return (
    <section
      aria-label="Bechedaw Assistant"
      className="flex h-[min(560px,calc(100dvh-10.75rem))] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-[#0D7A6F] bg-white shadow-xl sm:w-[400px]"
    >
      <header className="flex items-center justify-between gap-3 bg-[#0F172A] px-4 py-3.5">
        <h2 className="flex items-center gap-2 text-[15px] font-bold text-white">
          <Sparkles className="size-4 text-[#FBBF24]" aria-hidden="true" />
          Bechedaw Assistant
        </h2>
        <span className="rounded-full bg-[#1E293B] px-2.5 py-1 text-[11.5px] font-semibold text-[#CBD5E1]">
          Gemini AI
        </span>
      </header>

      <div
        ref={listRef}
        aria-live="polite"
        className="flex-1 space-y-3 overflow-y-auto p-4"
      >
        {messages.map((item) =>
          item.role === "user" ? (
            <p
              key={item.id}
              className="ml-auto w-fit max-w-[85%] rounded-xl bg-[#0D7A6F] px-3.5 py-2.5 text-[13.5px] break-words whitespace-pre-line text-white"
            >
              {item.content}
            </p>
          ) : (
            <div
              key={item.id}
              className={`max-w-[95%] rounded-xl border px-3.5 py-3 ${item.isError ? "border-[#FECACA] bg-[#FEF2F2]" : "border-[#E2E8F0] bg-[#F8FAFC]"}`}
            >
              <p
                className={`text-[13.5px] leading-relaxed break-words whitespace-pre-line ${item.isError ? "text-[#B91C1C]" : "text-[#0F172A]"}`}
              >
                {item.content}
              </p>
              {!!item.listings?.length && (
                <div className="mt-3 space-y-2">
                  {item.listings.map((listing) => (
                    <ListingLink key={listing._id} listing={listing} />
                  ))}
                </div>
              )}
            </div>
          )
        )}

        {session?.user && messages.length === 1 && (
          <div className="flex flex-col items-start gap-2">
            {suggestions.map((text) => (
              <button
                key={text}
                type="button"
                onClick={() => send(text)}
                className="cursor-pointer rounded-full border border-[#CBD5E1] bg-white px-3 py-1.5 text-left text-[12.5px] font-medium text-[#0D7A6F] transition-colors hover:bg-[#E6F5F3]"
              >
                {text}
              </button>
            ))}
          </div>
        )}

        {isSending && (
          <p
            role="status"
            className="flex items-center gap-1.5 text-[12.5px] text-[#64748B]"
          >
            {[0, 1, 2].map((dot) => (
              <span
                key={dot}
                aria-hidden="true"
                style={{ animationDelay: `${dot * 150}ms` }}
                className="size-1.5 animate-bounce rounded-full bg-[#64748B]"
              />
            ))}
            Thinking...
          </p>
        )}
      </div>

      {session?.user ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex gap-2 border-t border-[#E2E8F0] bg-[#F1F5F9] p-3"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={500}
            autoComplete="off"
            aria-label="Message to Bechedaw Assistant"
            placeholder="Ask about listings, conditions, or payments..."
            className="h-10 min-w-0 flex-1 rounded-[10px] border border-[#E2E8F0] bg-white px-3 text-[13.5px] text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0D7A6F] focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || isSending}
            className="h-10 cursor-pointer rounded-[10px] bg-[#0D7A6F] px-4 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#095C54] disabled:cursor-not-allowed disabled:opacity-60"
          >
            Send
          </button>
        </form>
      ) : (
        <div className="border-t border-[#E2E8F0] bg-[#F1F5F9] p-3 text-center">
          <Link
            href="/login"
            className="inline-flex h-10 w-full items-center justify-center rounded-[10px] bg-[#0D7A6F] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#095C54]"
          >
            Log in to chat
          </Link>
        </div>
      )}
    </section>
  );
};

export default ChatPanel;
