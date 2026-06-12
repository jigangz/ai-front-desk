import Demo from "@/components/Demo";

export default function Home() {
  return (
    <div className="relative flex flex-1 flex-col">
      {/* nav */}
      <nav className="relative z-10 mx-auto flex w-full max-w-7xl items-center gap-3 px-4 py-5 sm:px-6">
        <span className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-lg bg-ink text-brass-bright shadow">
            <BellIcon className="size-4.5" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-ink">
            AI Front Desk
          </span>
        </span>
        <a
          href="https://github.com/jigangz/ai-front-desk"
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto rounded-lg border border-line-strong bg-card px-3 py-1.5 font-mono text-[11px] text-ink-soft transition hover:border-brass hover:text-brass-deep"
        >
          GitHub ↗
        </a>
      </nav>

      {/* hero */}
      <header className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-8 pb-10 sm:px-6 sm:pt-12 sm:pb-14">
        <p className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-card px-3 py-1 font-mono text-[10px] tracking-wide text-ink-soft uppercase">
          <span className="pulse-dot inline-block size-1.5 rounded-full bg-ok" />
          Live demo · AI receptionist + lead capture
        </p>

        <h1 className="mt-6 max-w-3xl font-display text-[2.6rem] leading-[1.02] font-bold tracking-tight text-ink sm:text-6xl">
          Most visitors leave your website without a word.
          <span className="mt-2 block text-brass italic">
            This one doesn&apos;t let them.
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
          An AI front desk that answers visitors from{" "}
          <em className="font-medium text-ink not-italic">
            your business info
          </em>{" "}
          — and only that — asks the right questions, and drops a qualified
          lead in your inbox. Play the customer on the left.{" "}
          <span className="text-ink">
            Watch what the owner receives on the right.
          </span>
        </p>

        <div className="mt-7 flex flex-wrap gap-x-7 gap-y-2.5 font-mono text-xs text-ink-soft">
          {[
            ["62%", "of calls to small businesses go unanswered"],
            ["78%", "of customers buy from the business that replies first"],
            ["24/7", "this one never steps away from the counter"],
          ].map(([n, t]) => (
            <span key={t} className="flex items-baseline gap-2">
              <span className="font-display text-xl font-bold text-brass-deep">
                {n}
              </span>
              <span>{t}</span>
            </span>
          ))}
        </div>
        <p className="mt-2 font-mono text-[10px] text-ink-faint">
          industry estimates — sources in the README
        </p>
      </header>

      {/* the two-sided stage */}
      <main className="pb-14">
        <Demo />
      </main>

      {/* how it works */}
      <section className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line-strong bg-line-strong sm:grid-cols-3">
          {[
            [
              "1 · A visitor asks",
              "Pricing, hours, insurance, “can you come today?” — the questions that usually end in a closed tab at 11pm.",
            ],
            [
              "2 · It answers honestly",
              "Grounded in your business info and nothing else. When it doesn't know, it says so and takes a message — it never invents a price or confirms a slot it can't see.",
            ],
            [
              "3 · You get a lead",
              "Name, contact, what they want, how urgent — scored hot / warm / cold and delivered to email, Slack, SMS or your CRM.",
            ],
          ].map(([h, b]) => (
            <div key={h} className="bg-card p-5">
              <p className="font-mono text-xs font-semibold tracking-wide text-brass-deep uppercase">
                {h}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{b}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            [
              "Honest by design",
              "Answers only from the knowledge you approve. Off-script questions become a polite “let me have the team confirm” — plus a captured contact.",
            ],
            [
              "Qualifies, not just chats",
              "One natural question at a time: what they need, how soon, who they are, how to reach them. Emergencies jump the queue.",
            ],
            [
              "Fits your stack",
              "A drop-in widget for any website. Leads flow to email, Slack, SMS or your CRM via n8n, Make, Zapier or a custom webhook.",
            ],
          ].map(([h, b]) => (
            <div
              key={h}
              className="rounded-2xl border border-line-strong bg-card p-5"
            >
              <p className="font-display text-base font-semibold text-ink">
                {h}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{b}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA footer */}
      <footer className="relative z-10 border-t border-line-strong bg-card">
        <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6">
          <h2 className="max-w-xl font-display text-3xl font-bold text-ink sm:text-4xl">
            Want this catching leads on{" "}
            <span className="text-brass">your site</span>?
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-soft sm:text-base">
            I build these end-to-end: your real business knowledge, your
            branding, your delivery channel (email, Slack, SMS, CRM), live on
            your website in about a week. A missed after-hours question is a
            customer someone else books tomorrow.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="mailto:zjg0907008@gmail.com?subject=AI%20Front%20Desk%20for%20my%20website"
              className="rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-cream transition hover:bg-brass-deep"
            >
              Get this built → zjg0907008@gmail.com
            </a>
            <a
              href="https://github.com/jigangz/ai-front-desk"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-line-strong px-5 py-3 text-sm font-medium text-ink transition hover:border-brass"
            >
              Source on GitHub
            </a>
          </div>

          <p className="mt-10 text-xs leading-relaxed text-ink-soft">
            Built by <span className="text-ink">Harry Zhou</span> — full-stack
            &amp; ML engineer, Vancouver. More live demos:{" "}
            <a
              href="https://github.com/jigangz/ask-your-docs"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brass-deep hover:underline"
            >
              Ask Your Docs
            </a>{" "}
            ·{" "}
            <a
              href="https://github.com/jigangz/inbox-autopilot"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brass-deep hover:underline"
            >
              Inbox Autopilot
            </a>{" "}
            ·{" "}
            <a
              href="https://github.com/jigangz/url-to-spreadsheet"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brass-deep hover:underline"
            >
              URL → Spreadsheet
            </a>
            .
          </p>
          <p className="mt-3 font-mono text-[10px] leading-relaxed text-ink-faint">
            Next.js · Groq Llama 3.3 70B · single JSON-mode call per turn
            (reply + lead extraction together) · the three businesses are
            fictional · stats: Numa missed-call study, Lead Connect /
            Harvard Business Review response-time research.
          </p>
        </div>
      </footer>
    </div>
  );
}

function BellIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* counter bell */}
      <path d="M4 17h16" />
      <path d="M6 17a6 6 0 0 1 12 0" />
      <path d="M12 11V9" />
      <path d="M10.5 9h3" />
      <path d="M2.5 20h19" />
    </svg>
  );
}
