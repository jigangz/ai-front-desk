"use client";

import type { Business, ChatMessage } from "@/lib/types";
import ChatWidget from "./ChatWidget";

/**
 * The visitor pane: a fake browser window rendering the client's website,
 * with the AI receptionist widget floating bottom-right — exactly how it
 * would sit on a real site.
 */
export default function BusinessSite({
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
  const t = biz.theme;
  return (
    <div className="overflow-hidden rounded-2xl border border-line-strong bg-card shadow-[0_18px_50px_-22px_rgba(34,29,20,0.35)]">
      {/* browser chrome */}
      <div className="flex items-center gap-3 border-b border-line bg-cream-deep/60 px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#e8695a]" />
          <span className="size-2.5 rounded-full bg-[#e9b54e]" />
          <span className="size-2.5 rounded-full bg-[#67bf6b]" />
        </div>
        <div className="flex min-w-0 flex-1 items-center justify-center">
          <span className="flex max-w-full items-center gap-1.5 truncate rounded-md bg-card px-3 py-1 font-mono text-[11px] text-ink-soft shadow-inner">
            <svg
              viewBox="0 0 24 24"
              className="size-3 shrink-0 text-ink-faint"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
            >
              <rect x="5" y="11" width="14" height="9" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            {biz.domain}
          </span>
        </div>
        <span className="w-10" />
      </div>

      {/* the site itself — independently scrollable, widget pinned on top */}
      <div
        className="relative h-[460px] overflow-hidden sm:h-[560px] lg:h-[620px]"
        style={
          {
            "--biz": t.accent,
            "--biz-deep": t.accentDeep,
            "--biz-wash": t.wash,
          } as React.CSSProperties
        }
      >
        <div className="stage-scroll h-full overflow-y-auto">
        {/* site nav */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-black/5 bg-white/85 px-5 py-3 backdrop-blur">
          <div className="flex items-center gap-2.5">
            <span
              className="flex size-7 items-center justify-center rounded-lg font-display text-sm font-bold text-white"
              style={{ background: "var(--biz)" }}
            >
              {biz.monogram}
            </span>
            <div className="leading-none">
              <p className="font-display text-[15px] font-semibold text-neutral-900">
                {biz.name}
              </p>
              <p className="mt-0.5 text-[10px] text-neutral-400">
                {biz.tagline}
              </p>
            </div>
          </div>
          <div className="hidden items-center gap-4 text-xs font-medium text-neutral-500 sm:flex">
            <span>Services</span>
            <span>About</span>
            <span>Contact</span>
            <span
              className="rounded-lg px-3 py-1.5 font-semibold text-white"
              style={{ background: "var(--biz)" }}
            >
              {biz.phone}
            </span>
          </div>
        </div>

        {/* hero */}
        <div
          className="px-5 pt-10 pb-12 text-white sm:px-8 sm:pt-14 sm:pb-16"
          style={{
            background: `linear-gradient(135deg, ${t.heroFrom} 0%, ${t.heroTo} 100%)`,
          }}
        >
          <p className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold tracking-wide uppercase">
            <span className="size-1.5 rounded-full bg-white" />
            {biz.hero.kicker}
          </p>
          <h2 className="mt-4 max-w-md font-display text-3xl leading-[1.05] font-bold sm:text-4xl">
            {biz.hero.headline}
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/80">
            {biz.hero.sub}
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <span className="rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-neutral-900 shadow">
              {biz.hero.cta}
            </span>
            <span className="rounded-xl border border-white/35 px-4 py-2.5 text-sm font-medium text-white/90">
              {biz.phone}
            </span>
          </div>
        </div>

        {/* services */}
        <div className="px-5 py-8 sm:px-8">
          <p
            className="font-mono text-[10px] font-semibold tracking-[0.16em] uppercase"
            style={{ color: "var(--biz)" }}
          >
            Services & pricing
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {biz.services.map((s) => (
              <div
                key={s.name}
                className="rounded-xl border border-neutral-200/80 bg-white p-4"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold text-neutral-900">
                    {s.name}
                  </p>
                  <p
                    className="shrink-0 text-sm font-bold"
                    style={{ color: "var(--biz-deep)" }}
                  >
                    {s.price}
                  </p>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-500">
                  {s.blurb}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* hours + reviews */}
        <div
          className="grid gap-4 px-5 py-8 sm:grid-cols-2 sm:px-8"
          style={{ background: "var(--biz-wash)" }}
        >
          <div className="rounded-xl bg-white p-4">
            <p className="text-xs font-semibold tracking-wide text-neutral-400 uppercase">
              Hours
            </p>
            <dl className="mt-2.5 space-y-1.5">
              {biz.hours.map(([d, h]) => (
                <div key={d} className="flex justify-between text-sm">
                  <dt className="text-neutral-500">{d}</dt>
                  <dd className="font-medium text-neutral-800">{h}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="space-y-3">
            {biz.reviews.map((r) => (
              <figure key={r.author} className="rounded-xl bg-white p-4">
                <div
                  className="text-xs tracking-widest"
                  style={{ color: "var(--biz)" }}
                >
                  ★★★★★
                </div>
                <blockquote className="mt-1.5 text-sm leading-relaxed text-neutral-700">
                  “{r.quote}”
                </blockquote>
                <figcaption className="mt-1.5 text-xs text-neutral-400">
                  — {r.author}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* site footer */}
        <div className="px-5 py-6 text-center sm:px-8">
          <p className="text-xs text-neutral-400">
            {biz.name} · {biz.address} · {biz.phone}
          </p>
          <p className="mt-1 text-[10px] text-neutral-300">
            Fictional business — part of the AI Front Desk live demo.
          </p>
        </div>

        {/* room so content can scroll above the widget */}
        <div className="h-24" />
        </div>

        {/* the product */}
        <ChatWidget
          biz={biz}
          messages={messages}
          sending={sending}
          error={error}
          onSend={onSend}
        />
      </div>
    </div>
  );
}
