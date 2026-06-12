"use client";

import type { Business, Lead, Score } from "@/lib/types";
import type { FeedEvent } from "./Demo";

const SCORE_META: Record<
  Score,
  { label: string; color: string; pos: string }
> = {
  cold: { label: "COLD", color: "var(--cold)", pos: "12%" },
  warm: { label: "WARM", color: "var(--warm)", pos: "50%" },
  hot: { label: "HOT", color: "var(--hot)", pos: "88%" },
};

/** The owner pane: a night-mode back office where the lead assembles itself. */
export default function OwnerConsole({
  biz,
  lead,
  score,
  events,
  mailed,
  muted,
  bellKey,
  onToggleMute,
  started,
}: {
  biz: Business;
  lead: Lead;
  score: Score;
  events: FeedEvent[];
  mailed: boolean;
  muted: boolean;
  bellKey: number;
  onToggleMute: () => void;
  started: boolean;
}) {
  const meta = SCORE_META[score];
  const captured = [lead.name, lead.contact, lead.service, lead.timing].filter(
    Boolean
  ).length;

  return (
    <div className="overflow-hidden rounded-2xl border border-console-line bg-console text-console-text shadow-[0_18px_50px_-20px_rgba(0,0,0,0.6)]">
      {/* console title bar */}
      <div className="flex items-center gap-2.5 border-b border-console-line bg-console-2 px-4 py-2.5">
        <span className="pulse-dot size-2 rounded-full bg-ok" />
        <p className="font-mono text-[11px] tracking-wide text-console-soft">
          back office · <span className="text-console-text">{biz.name}</span>
        </p>
        <div className="ml-auto flex items-center gap-1.5">
          <button
            onClick={onToggleMute}
            aria-label={muted ? "Unmute bell" : "Mute bell"}
            title={muted ? "Unmute bell" : "Mute bell"}
            className="rounded-md p-1.5 text-console-soft transition hover:bg-console-3 hover:text-console-text"
          >
            {muted ? (
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 5 6 9H2v6h4l5 4V5zM22 9l-6 6M16 9l6 6" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 5 6 9H2v6h4l5 4V5zM15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14" />
              </svg>
            )}
          </button>
          <span key={bellKey} className={bellKey > 0 ? "bell-ring" : ""}>
            <svg
              viewBox="0 0 24 24"
              className={`size-4 ${mailed ? "text-glow" : "text-console-faint"}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0" />
            </svg>
          </span>
        </div>
      </div>

      <div className="console-scroll h-[560px] space-y-4 overflow-y-auto p-4 sm:h-[560px] lg:h-[620px]">
        {/* live lead card */}
        <div className="rounded-xl border border-console-line bg-console-2 p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="font-mono text-[10px] tracking-[0.16em] text-console-soft uppercase">
              Live visitor · lead {captured}/4
            </p>
            <span
              key={`${score}-${started}`}
              className="stamp-in rounded-md border px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider"
              style={{
                color: meta.color,
                borderColor: `color-mix(in srgb, ${meta.color} 45%, transparent)`,
                background: `color-mix(in srgb, ${meta.color} 12%, transparent)`,
              }}
            >
              {started ? meta.label : "WAITING"}
            </span>
          </div>

          {/* thermometer */}
          <div className="mt-3">
            <div className="relative h-1.5 rounded-full bg-gradient-to-r from-cold via-warm to-hot opacity-90">
              <span
                className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-console bg-console-text shadow transition-all duration-700 ease-out"
                style={{ left: started ? meta.pos : "4%" }}
              />
            </div>
          </div>

          {/* slots */}
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <Slot label="Name" value={lead.name} />
            <Slot label="Phone / email" value={lead.contact} highlight />
            <Slot label="Service" value={lead.service} />
            <Slot label="Timing" value={lead.timing} />
          </div>

          <div className="mt-2.5">
            <Slot label="What they want" value={lead.intent} wide />
          </div>

          {lead.notes.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {lead.notes.map((n) => (
                <span
                  key={n}
                  className="slot-fill rounded-md border border-console-line bg-console-3 px-2 py-1 font-mono text-[10px] text-console-soft"
                >
                  {n}
                </span>
              ))}
            </div>
          )}

          {!started && (
            <p className="mt-4 rounded-lg border border-dashed border-console-line px-3 py-2.5 text-center font-mono text-[11px] leading-relaxed text-console-faint">
              ← chat on the website as a customer
              <br />
              and watch this card fill itself in
            </p>
          )}
        </div>

        {/* email notification */}
        {mailed && (
          <div className="mail-rise overflow-hidden rounded-xl border border-glow/30 bg-console-2">
            <div className="flex items-center gap-2 border-b border-console-line bg-glow/10 px-4 py-2">
              <svg viewBox="0 0 24 24" className="size-3.5 text-glow" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-10 6L2 7" />
              </svg>
              <p className="font-mono text-[10px] tracking-wide text-glow">
                EMAILED TO {biz.ownerEmail.toUpperCase()}
              </p>
            </div>
            <div className="px-4 py-3">
              <p className="text-sm font-semibold">
                New lead: {lead.name ?? "Website visitor"}
                {lead.service ? ` — ${lead.service}` : ""}{" "}
                <span style={{ color: meta.color }}>
                  ({meta.label.toLowerCase()})
                </span>
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-console-soft">
                {lead.intent ?? "Inquiry from the website chat"}
                {lead.timing ? ` · wants: ${lead.timing}` : ""}
                {lead.contact ? ` · reach back: ${lead.contact}` : ""}
              </p>
              <p className="mt-2.5 border-t border-console-line pt-2 font-mono text-[9.5px] leading-relaxed text-console-faint">
                also deliverable to Slack · SMS · your CRM — via n8n, Make,
                Zapier or a custom webhook
              </p>
            </div>
          </div>
        )}

        {/* activity feed */}
        <div className="rounded-xl border border-console-line bg-console-2 p-4">
          <p className="font-mono text-[10px] tracking-[0.16em] text-console-soft uppercase">
            Activity
          </p>
          <div className="mt-2.5 space-y-1.5">
            {events.length === 0 && (
              <p className="font-mono text-[11px] text-console-faint">
                — quiet for now
              </p>
            )}
            {events.map((e) => (
              <div
                key={e.id}
                className="feed-in flex items-start gap-2 font-mono text-[11px] leading-relaxed"
              >
                <span className="shrink-0 text-console-faint">{e.time}</span>
                <span
                  className={
                    e.kind === "capture"
                      ? "text-glow"
                      : e.kind === "mail"
                        ? "text-ok"
                        : e.kind === "score"
                          ? "text-warm"
                          : "text-console-soft"
                  }
                >
                  {e.kind === "capture" && "✓ "}
                  {e.kind === "mail" && "✉ "}
                  {e.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* earlier today */}
        <div className="rounded-xl border border-console-line bg-console-2 p-4">
          <p className="font-mono text-[10px] tracking-[0.16em] text-console-soft uppercase">
            Earlier today
          </p>
          <div className="mt-2.5 space-y-2">
            {biz.seedLeads.map((s) => {
              const sm = SCORE_META[s.score];
              return (
                <div
                  key={s.name}
                  className="flex items-center gap-3 rounded-lg border border-console-line-soft bg-console-3/50 px-3 py-2"
                >
                  <span
                    className="size-1.5 shrink-0 rounded-full"
                    style={{ background: sm.color }}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium text-console-text">
                      {s.name}
                      <span className="ml-2 font-normal text-console-soft">
                        {s.summary}
                      </span>
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] text-console-faint">
                    {s.time}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="mt-3 font-mono text-[9.5px] text-console-faint">
            demo data — in production this is your real lead inbox
          </p>
        </div>
      </div>
    </div>
  );
}

function Slot({
  label,
  value,
  wide,
  highlight,
}: {
  label: string;
  value: string | null;
  wide?: boolean;
  highlight?: boolean;
}) {
  return (
    <div className={wide ? "" : "min-w-0"}>
      <p className="font-mono text-[9px] tracking-[0.14em] text-console-faint uppercase">
        {label}
      </p>
      {value ? (
        <p
          key={value}
          className={`slot-fill mt-1 truncate px-1 py-0.5 text-[13px] font-medium ${
            highlight ? "text-glow" : "text-console-text"
          }`}
          title={value}
        >
          {value}
        </p>
      ) : (
        <p className="mt-1 px-1 py-0.5 font-mono text-[13px] text-console-faint">
          —
        </p>
      )}
    </div>
  );
}
