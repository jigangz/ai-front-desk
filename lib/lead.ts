import type { CaptureEvent, Lead, Score, Urgency } from "./types";
import { emptyLead } from "./types";

const URGENCIES: Urgency[] = ["emergency", "soon", "browsing"];
const SCORES: Score[] = ["hot", "warm", "cold"];

const FIELD_LABELS: Record<keyof Omit<Lead, "notes">, string> = {
  name: "Name",
  contact: "Contact",
  service: "Service",
  intent: "Intent",
  timing: "Timing",
  urgency: "Urgency",
};

const clean = (v: unknown): string | null => {
  if (typeof v !== "string") return null;
  const s = v.trim();
  if (!s || /^(null|none|n\/a|unknown|not provided)$/i.test(s.toLowerCase()))
    return null;
  return s.slice(0, 160);
};

/** Coerce whatever the model returned into a well-formed Lead. */
export function sanitizeLead(raw: unknown): Lead {
  const obj = (raw ?? {}) as Record<string, unknown>;
  const urgency = clean(obj.urgency)?.toLowerCase() as Urgency | undefined;
  const notes = Array.isArray(obj.notes)
    ? obj.notes
        .map(clean)
        .filter((n): n is string => n !== null)
        .slice(0, 6)
    : [];
  return {
    name: clean(obj.name),
    contact: clean(obj.contact),
    service: clean(obj.service),
    intent: clean(obj.intent),
    timing: clean(obj.timing),
    urgency: urgency && URGENCIES.includes(urgency) ? urgency : null,
    notes,
  };
}

export function sanitizeScore(raw: unknown, lead: Lead): Score {
  const s = clean(raw)?.toLowerCase() as Score | undefined;
  let score: Score = s && SCORES.includes(s) ? s : "cold";
  // A lead with contact info and real urgency is hot no matter what the model says.
  if (lead.contact && lead.urgency === "emergency") score = "hot";
  return score;
}

/**
 * Merge the model's fresh extraction into the previous lead. Previous values
 * survive unless the model produced a replacement (visitors correct typos,
 * upgrade urgency, etc.). Returns the capture events for the back-office feed.
 */
export function mergeLead(
  prev: Lead,
  next: Lead
): { lead: Lead; captured: CaptureEvent[] } {
  const captured: CaptureEvent[] = [];
  const merged = emptyLead();

  (Object.keys(FIELD_LABELS) as (keyof Omit<Lead, "notes">)[]).forEach(
    (field) => {
      const before = prev[field];
      const after = next[field] ?? before ?? null;
      (merged[field] as string | null) = after;
      if (after && after !== before) {
        captured.push({ field, label: FIELD_LABELS[field], value: after });
      }
    }
  );

  const seen = new Set(prev.notes.map((n) => n.toLowerCase()));
  merged.notes = [...prev.notes];
  for (const note of next.notes) {
    if (!seen.has(note.toLowerCase()) && merged.notes.length < 6) {
      merged.notes.push(note);
      captured.push({ field: "notes", label: "Note", value: note });
    }
  }

  return { lead: merged, captured };
}

/** Enough to notify the owner: we know how to reach them back. */
export const leadReady = (lead: Lead): boolean => lead.contact !== null;
