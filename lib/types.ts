export type Urgency = "emergency" | "soon" | "browsing";
export type Score = "hot" | "warm" | "cold";

export interface Lead {
  name: string | null;
  contact: string | null;
  service: string | null;
  intent: string | null;
  timing: string | null;
  urgency: Urgency | null;
  notes: string[];
}

export const emptyLead = (): Lead => ({
  name: null,
  contact: null,
  service: null,
  intent: null,
  timing: null,
  urgency: null,
  notes: [],
});

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

/** One captured-field event, used to drive the back-office feed + animations. */
export interface CaptureEvent {
  field: keyof Lead | "score";
  label: string;
  value: string;
}

export interface ConciergeResponse {
  reply: string;
  lead: Lead;
  score: Score;
  captured: CaptureEvent[];
  done: boolean;
}

export interface BusinessTheme {
  /** main brand color of the fake business site */
  accent: string;
  accentDeep: string;
  /** very light wash for sections / chips */
  wash: string;
  /** hero background gradient stops */
  heroFrom: string;
  heroTo: string;
}

export interface BusinessService {
  name: string;
  price: string;
  blurb: string;
}

export interface Business {
  id: string;
  /** short label for the switcher */
  short: string;
  name: string;
  domain: string;
  tagline: string;
  city: string;
  monogram: string;
  theme: BusinessTheme;
  hero: { kicker: string; headline: string; sub: string; cta: string };
  services: BusinessService[];
  hours: [string, string][];
  address: string;
  phone: string;
  reviews: { quote: string; author: string }[];
  /** receptionist persona name */
  persona: string;
  /** everything the AI is allowed to know — injected into the system prompt */
  kb: string;
  emergencyExamples: string;
  starterQuestions: string[];
  /** pre-seeded "earlier today" leads so the console never looks empty */
  seedLeads: { name: string; summary: string; score: Score; time: string }[];
  ownerEmail: string;
}
