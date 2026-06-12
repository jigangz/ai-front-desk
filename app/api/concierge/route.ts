import { NextRequest, NextResponse } from "next/server";
import { getBusiness } from "@/lib/businesses";
import { mergeLead, sanitizeLead, sanitizeScore } from "@/lib/lead";
import type { ChatMessage, ConciergeResponse, Lead } from "@/lib/types";
import { emptyLead } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 60;

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODEL = "llama-3.3-70b-versatile";
const MAX_TURNS = 24; // total messages per conversation — demo guard
const MAX_MSG_CHARS = 600;

// Per-instance best-effort rate limit (resets on cold start — fine for a demo).
const hits = new Map<string, number[]>();
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 14;

function limited(ip: string): boolean {
  const now = Date.now();
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (arr.length >= MAX_PER_WINDOW) return true;
  arr.push(now);
  hits.set(ip, arr);
  return false;
}

const systemPrompt = (bizId: string): string => {
  const b = getBusiness(bizId)!;
  return `You are ${b.persona}, the AI front-desk receptionist chatting on the website of ${b.name} (${b.tagline}) in ${b.city}.

BUSINESS FACTS — the ONLY things you know about the business:
${b.kb}

HOW YOU WORK, in priority order:
1. Answer using ONLY the business facts above. Warm, human, brief — 1 to 3 short sentences, like a great receptionist texting. Plain text only: no markdown, no bullet points, no emoji.
2. If something is NOT covered by the facts, say you're not certain and offer to have the team follow up with the exact answer — then ask for the best phone number or email. Never invent prices, availability, medical or legal advice.
3. Qualify the visitor naturally, ONE question at a time, woven into the conversation (never interrogate): what they need → how soon → their name → phone or email. If they decline to share contact info, respect it and stay helpful.
4. Emergencies (${b.emergencyExamples}): lead with empathy, give any relevant safety fact from the business facts, then get their name and phone number right away so the team can call back.
5. You don't have access to the live calendar, so never confirm a specific time as booked. Collect their preferred time and say the team will confirm by text or email shortly.

After EVERY visitor message, re-extract the lead from the WHOLE conversation.

Respond with ONLY a JSON object, no other text:
{
  "reply": "<your next message to the visitor>",
  "lead": {
    "name": <string or null>,
    "contact": <string or null — phone/email exactly as the visitor wrote it>,
    "service": <string or null — which service they need, short label>,
    "intent": <string or null — what they want, max 10 words>,
    "timing": <string or null — e.g. "today", "this week", "flexible">,
    "urgency": <"emergency" | "soon" | "browsing" | null>,
    "notes": [<short strings — insurance, budget, constraints, anything useful for follow-up>]
  },
  "score": <"hot" | "warm" | "cold">,
  "done": <true only if the visitor clearly said goodbye or wrapped up>
}

Scoring: "hot" = needs the service soon AND (left contact info OR clearly wants to book). "warm" = genuine need but vague timing or no contact yet. "cold" = just browsing.
Lead rules: keep values already captured unless the visitor corrects them. Extract only what the visitor actually said — never guess or fill in placeholders.`;
};

interface Body {
  businessId?: string;
  messages?: ChatMessage[];
  lead?: Lead;
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (limited(ip)) {
    return NextResponse.json(
      { error: "Easy there — give it a few seconds between messages." },
      { status: 429 }
    );
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Demo is offline (no GROQ_API_KEY configured)." },
      { status: 503 }
    );
  }

  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }

  const biz = getBusiness(body.businessId ?? "");
  if (!biz) {
    return NextResponse.json({ error: "Unknown business." }, { status: 400 });
  }

  const history: ChatMessage[] = (body.messages ?? [])
    .filter(
      (m) =>
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string"
    )
    .slice(-MAX_TURNS)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_MSG_CHARS) }));

  if (history.length === 0 || history[history.length - 1].role !== "user") {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }
  if (history.length >= MAX_TURNS) {
    return NextResponse.json(
      {
        error:
          "Demo conversations cap out here — in production this would hand off to the team.",
      },
      { status: 400 }
    );
  }

  const prevLead = sanitizeLead(body.lead ?? emptyLead());

  const payload = JSON.stringify({
    model: MODEL,
    temperature: 0.4,
    max_tokens: 700,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: systemPrompt(biz.id) },
      {
        role: "system",
        content: `Lead captured so far (keep these values unless corrected): ${JSON.stringify(prevLead)}`,
      },
      ...history,
    ],
  });

  // One retry on 429 — free-tier per-minute limits recover within seconds.
  let res: Response | null = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    res = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: payload,
    });
    if (res.status !== 429) break;
    if (attempt === 0) await new Promise((r) => setTimeout(r, 2500));
  }
  if (!res || res.status === 429) {
    return NextResponse.json(
      { error: "The AI is rate-limited right now — try again in a moment." },
      { status: 503 }
    );
  }
  if (!res.ok) {
    const t = await res.text().catch(() => "");
    console.error(`Groq ${res.status}: ${t.slice(0, 200)}`);
    return NextResponse.json(
      { error: "The AI had a hiccup — please try again." },
      { status: 502 }
    );
  }

  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };

  let parsed: Record<string, unknown> = {};
  try {
    parsed = JSON.parse(data.choices?.[0]?.message?.content ?? "{}");
  } catch {
    // fall through to the fallback reply below
  }

  const reply =
    typeof parsed.reply === "string" && parsed.reply.trim()
      ? parsed.reply.trim().slice(0, 800)
      : "Sorry — could you say that one more time?";

  const { lead, captured } = mergeLead(prevLead, sanitizeLead(parsed.lead));
  const score = sanitizeScore(parsed.score, lead);

  const out: ConciergeResponse = {
    reply,
    lead,
    score,
    captured,
    done: parsed.done === true,
  };
  return NextResponse.json(out);
}
