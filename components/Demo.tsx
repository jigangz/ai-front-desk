"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BUSINESSES } from "@/lib/businesses";
import type {
  ChatMessage,
  ConciergeResponse,
  Lead,
  Score,
} from "@/lib/types";
import { emptyLead } from "@/lib/types";
import { ding, tick } from "@/lib/sounds";
import BusinessSite from "./BusinessSite";
import OwnerConsole from "./OwnerConsole";

export interface FeedEvent {
  id: number;
  time: string;
  kind: "visitor" | "capture" | "score" | "mail" | "info";
  text: string;
}

const now = () =>
  new Date().toLocaleTimeString("en-CA", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

let eventId = 0;
const nextId = () => ++eventId;

export default function Demo() {
  const [bizId, setBizId] = useState(BUSINESSES[0].id);
  const biz = BUSINESSES.find((b) => b.id === bizId)!;

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [lead, setLead] = useState<Lead>(emptyLead());
  const [score, setScore] = useState<Score>("cold");
  const [events, setEvents] = useState<FeedEvent[]>([]);
  const [mailed, setMailed] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [muted, setMuted] = useState(false);
  const [pulses, setPulses] = useState<number[]>([]);
  const [bellKey, setBellKey] = useState(0);

  // refs so the async handler reads fresh state without re-creating per render
  const leadRef = useRef(lead);
  const scoreRef = useRef(score);
  const mutedRef = useRef(muted);
  const mailedRef = useRef(mailed);
  useEffect(() => {
    leadRef.current = lead;
    scoreRef.current = score;
    mutedRef.current = muted;
    mailedRef.current = mailed;
  }, [lead, score, muted, mailed]);

  const pushEvents = useCallback((items: Omit<FeedEvent, "id" | "time">[]) => {
    if (items.length === 0) return;
    const time = now();
    setEvents((prev) =>
      [...items.map((e) => ({ ...e, id: nextId(), time })), ...prev].slice(
        0,
        40
      )
    );
  }, []);

  const firePulse = useCallback(() => {
    const id = nextId();
    setPulses((p) => [...p, id]);
    setTimeout(() => setPulses((p) => p.filter((x) => x !== id)), 900);
  }, []);

  const switchBusiness = useCallback((id: string) => {
    setBizId(id);
    setMessages([]);
    setLead(emptyLead());
    setScore("cold");
    setEvents([]);
    setMailed(false);
    setSending(false);
    setError(null);
  }, []);

  const send = useCallback(
    async (text: string) => {
      const content = text.trim().slice(0, 600);
      if (!content || sending) return;
      setError(null);

      const history: ChatMessage[] = [
        ...messages,
        { role: "user", content },
      ];
      setMessages(history);
      setSending(true);
      pushEvents([
        {
          kind: "visitor",
          text: `visitor: “${content.length > 64 ? content.slice(0, 64) + "…" : content}”`,
        },
      ]);
      firePulse();

      try {
        const res = await fetch("/api/concierge", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            businessId: bizId,
            messages: history,
            lead: leadRef.current,
          }),
        });
        const data = (await res.json()) as ConciergeResponse & {
          error?: string;
        };
        if (!res.ok) {
          setError(data.error ?? "Something went wrong — try again.");
          return;
        }

        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.reply },
        ]);
        setLead(data.lead);

        const feed: Omit<FeedEvent, "id" | "time">[] = data.captured.map(
          (c) => ({
            kind: "capture" as const,
            text: `${c.label.toLowerCase()} captured → ${c.value}`,
          })
        );

        if (data.score !== scoreRef.current) {
          feed.push({
            kind: "score",
            text: `lead temperature → ${data.score.toUpperCase()}`,
          });
          setScore(data.score);
        }

        const ready = data.lead.contact !== null;
        if (ready && !mailedRef.current) {
          setMailed(true);
          feed.push({
            kind: "mail",
            text: `lead emailed to ${biz.ownerEmail}`,
          });
          setBellKey((k) => k + 1);
          if (!mutedRef.current) ding();
        } else if (data.captured.length > 0 && !mutedRef.current) {
          tick();
        }

        if (data.captured.length > 0 || ready) firePulse();
        pushEvents(feed);
      } catch {
        setError("Network hiccup — please try again.");
      } finally {
        setSending(false);
      }
    },
    [bizId, biz.ownerEmail, messages, sending, pushEvents, firePulse]
  );

  return (
    <section id="demo" className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6">
      {/* business switcher */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-5">
        <div>
          <p className="font-mono text-[11px] tracking-[0.18em] text-ink-faint uppercase">
            Pick a demo business
          </p>
          <div className="mt-2 inline-flex rounded-xl border border-line-strong bg-card p-1 shadow-sm">
            {BUSINESSES.map((b) => {
              const active = b.id === bizId;
              return (
                <button
                  key={b.id}
                  onClick={() => switchBusiness(b.id)}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition sm:px-4 ${
                    active
                      ? "bg-ink text-cream shadow"
                      : "text-ink-soft hover:bg-cream-deep hover:text-ink"
                  }`}
                >
                  <span
                    className="flex size-5 items-center justify-center rounded-md font-display text-[11px] font-bold text-white"
                    style={{ backgroundColor: b.theme.accent }}
                  >
                    {b.monogram}
                  </span>
                  {b.short}
                </button>
              );
            })}
          </div>
        </div>
        <p className="hidden max-w-55 pb-1 text-right font-mono text-[11px] leading-relaxed text-ink-faint md:block">
          same engine, three businesses —<br />
          switching swaps the site, the knowledge
          <br />
          and the receptionist
        </p>
      </div>

      {/* the stage */}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.16fr)_56px_minmax(0,1fr)] lg:gap-0">
        {/* visitor side */}
        <div className="fade-swap min-w-0" key={`site-${bizId}`}>
          <PaneLabel
            num="01"
            title="What your visitor sees"
            sub="your normal website — plus one little bubble"
          />
          <BusinessSite
            biz={biz}
            messages={messages}
            sending={sending}
            error={error}
            onSend={send}
          />
        </div>

        {/* the pipe */}
        <div className="relative hidden lg:block">
          <div className="absolute top-[54%] right-2 left-2">
            <div className="h-px border-t-2 border-dashed border-line-strong" />
            <div className="absolute -top-[5px] right-0 size-2.5 rotate-45 border-t-2 border-r-2 border-line-strong" />
            {pulses.map((id) => (
              <span
                key={id}
                className="pipe-flow absolute -top-[4px] left-1/2 size-2 rounded-full bg-brass-bright shadow-[0_0_8px_var(--brass-bright)]"
              />
            ))}
          </div>
          <p className="absolute top-[58%] left-1/2 mt-2 -translate-x-1/2 rotate-0 font-mono text-[9px] tracking-[0.14em] whitespace-nowrap text-ink-faint uppercase">
            live
          </p>
        </div>

        {/* owner side */}
        <div className="min-w-0" key={`console-${bizId}`}>
          <PaneLabel
            num="02"
            title="What you receive"
            sub="every conversation becomes a qualified lead"
            dark
          />
          <OwnerConsole
            biz={biz}
            lead={lead}
            score={score}
            events={events}
            mailed={mailed}
            muted={muted}
            bellKey={bellKey}
            onToggleMute={() => setMuted((m) => !m)}
            started={messages.length > 0}
          />
        </div>
      </div>
    </section>
  );
}

function PaneLabel({
  num,
  title,
  sub,
  dark,
}: {
  num: string;
  title: string;
  sub: string;
  dark?: boolean;
}) {
  return (
    <div className="mb-3 flex items-baseline gap-3">
      <span
        className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${
          dark
            ? "bg-console text-glow"
            : "bg-brass-wash text-brass-deep"
        }`}
      >
        {num}
      </span>
      <div>
        <span className="font-display text-lg font-semibold text-ink">
          {title}
        </span>
        <span className="ml-2 hidden text-xs text-ink-faint sm:inline">
          — {sub}
        </span>
      </div>
    </div>
  );
}
