"use client";

import { useEffect, useRef, useState } from "react";
import type { Business, ChatMessage } from "@/lib/types";

/** The embeddable receptionist widget — pinned bottom-right of the client site. */
export default function ChatWidget({
  biz,
  messages,
  sending,
  error,
  onSend,
}: {
  biz: Business;
  messages: ChatMessage[];
  sending: boolean;
  error: string | null;
  onSend: (text: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // invite the visitor in after a beat — the zero-friction entry
  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 1200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages.length, sending, open]);

  const submit = () => {
    if (!draft.trim() || sending) return;
    onSend(draft);
    setDraft("");
    inputRef.current?.focus();
  };

  const showChips = messages.filter((m) => m.role === "user").length === 0;

  return (
    <>
      {/* launcher */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Open chat"}
        className={`launcher-nudge absolute right-4 bottom-4 z-30 flex size-13 items-center justify-center rounded-full text-white shadow-[0_10px_28px_-6px_rgba(0,0,0,0.45)] transition hover:scale-105 ${
          open ? "scale-90 opacity-0 pointer-events-none" : ""
        }`}
        style={{ background: "var(--biz)" }}
      >
        <svg
          viewBox="0 0 24 24"
          className="size-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-9 8.4 8.5 8.5 0 0 1-3.4-.7L3 21l1.8-4.4a8.4 8.4 0 1 1 16.2-5.1z" />
        </svg>
        <span className="absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-white text-[9px] font-bold"
          style={{ color: "var(--biz-deep)" }}
        >
          1
        </span>
      </button>

      {/* panel */}
      <div
        className={`absolute right-3 bottom-3 z-30 flex w-[calc(100%-1.5rem)] max-w-85 flex-col overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-12px_rgba(0,0,0,0.45)] ring-1 ring-black/10 transition-all duration-300 sm:right-4 sm:bottom-4 ${
          open
            ? "h-[88%] translate-y-0 opacity-100 sm:h-[82%]"
            : "pointer-events-none h-[60%] translate-y-4 opacity-0"
        }`}
      >
        {/* header */}
        <div
          className="flex items-center gap-2.5 px-4 py-3 text-white"
          style={{
            background: `linear-gradient(120deg, var(--biz-deep), var(--biz))`,
          }}
        >
          <span className="relative flex size-8 items-center justify-center rounded-full bg-white/20 text-sm font-semibold">
            {biz.persona[0]}
            <span className="absolute -right-0 -bottom-0 size-2 rounded-full border border-white bg-emerald-400" />
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-sm font-semibold">
              {biz.persona} · {biz.name.split(" ")[0]} front desk
            </p>
            <p className="text-[10px] text-white/75">
              AI receptionist — replies in seconds, 24/7
            </p>
          </div>
          <button
            onClick={() => setOpen(false)}
            aria-label="Minimize chat"
            className="rounded-md p-1 text-white/80 transition hover:bg-white/15 hover:text-white"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            >
              <path d="M5 12h14" />
            </svg>
          </button>
        </div>

        {/* messages */}
        <div
          ref={listRef}
          className="stage-scroll flex-1 space-y-2.5 overflow-y-auto bg-neutral-50 px-3.5 py-3.5"
        >
          <Bubble role="assistant">
            Hi! I&apos;m {biz.persona}, {biz.name}&apos;s virtual front desk.
            How can I help you today?
          </Bubble>

          {messages.map((m, i) => (
            <Bubble key={i} role={m.role}>
              {m.content}
            </Bubble>
          ))}

          {sending && (
            <div className="msg-pop flex w-fit items-center gap-1 rounded-2xl rounded-bl-md border border-neutral-200 bg-white px-3.5 py-2.5">
              <span className="typing-dot size-1.5 rounded-full bg-neutral-400" />
              <span className="typing-dot size-1.5 rounded-full bg-neutral-400" />
              <span className="typing-dot size-1.5 rounded-full bg-neutral-400" />
            </div>
          )}

          {error && (
            <p className="msg-pop rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-800">
              {error}
            </p>
          )}

          {showChips && !sending && (
            <div className="space-y-1.5 pt-1">
              <p className="px-1 text-[10px] font-medium tracking-wide text-neutral-400 uppercase">
                Try asking
              </p>
              {biz.starterQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => onSend(q)}
                  className="block w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-left text-xs leading-snug text-neutral-700 transition hover:border-neutral-300 hover:bg-neutral-100"
                >
                  {q}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* input */}
        <div className="border-t border-neutral-200 bg-white p-2.5">
          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submit()}
              placeholder="Type a message…"
              maxLength={600}
              className="min-w-0 flex-1 rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-400 focus:outline-none"
            />
            <button
              onClick={submit}
              disabled={!draft.trim() || sending}
              aria-label="Send"
              className="flex size-10 shrink-0 items-center justify-center rounded-xl text-white transition disabled:opacity-40"
              style={{ background: "var(--biz)" }}
            >
              <svg
                viewBox="0 0 24 24"
                className="size-4.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
            </button>
          </div>
          <p className="mt-1.5 text-center text-[9px] text-neutral-300">
            AI front desk · answers from {biz.name.split(" ")[0]}&apos;s info
            only
          </p>
        </div>
      </div>
    </>
  );
}

function Bubble({
  role,
  children,
}: {
  role: "user" | "assistant";
  children: React.ReactNode;
}) {
  const user = role === "user";
  return (
    <div className={`msg-pop flex ${user ? "justify-end" : ""}`}>
      <p
        className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-wrap ${
          user
            ? "rounded-br-md text-white"
            : "rounded-bl-md border border-neutral-200 bg-white text-neutral-800"
        }`}
        style={user ? { background: "var(--biz)" } : undefined}
      >
        {children}
      </p>
    </div>
  );
}
