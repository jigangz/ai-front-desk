import type { Business } from "./types";

/**
 * Three fictional small businesses. Each one is a full "client": branding for
 * the fake website, a knowledge base the receptionist is allowed to use, and
 * seed leads for the back office. Swapping a business swaps the whole demo.
 */
export const BUSINESSES: Business[] = [
  {
    id: "dental",
    short: "Dental clinic",
    name: "Lumen Dental Studio",
    domain: "lumendental.example",
    tagline: "Modern family dentistry",
    city: "North Vancouver",
    monogram: "L",
    theme: {
      accent: "#0e7e74",
      accentDeep: "#0a5f58",
      wash: "#e9f5f3",
      heroFrom: "#0b4f4a",
      heroTo: "#16847a",
    },
    hero: {
      kicker: "Welcoming new patients",
      headline: "A calmer kind of dentistry.",
      sub: "Gentle, judgment-free care for the whole family — from checkups to same-day emergencies.",
      cta: "Book an appointment",
    },
    services: [
      {
        name: "Checkup & cleaning",
        price: "$189",
        blurb: "Exam, scaling, polish and X-rays when due.",
      },
      {
        name: "Teeth whitening",
        price: "$349",
        blurb: "In-office whitening, results in one visit.",
      },
      {
        name: "Invisalign",
        price: "from $4,200",
        blurb: "Free consult, payment plans available.",
      },
      {
        name: "Emergency visit",
        price: "$95 + treatment",
        blurb: "Same-day slots held every weekday.",
      },
    ],
    hours: [
      ["Mon – Thu", "8:00 – 18:00"],
      ["Friday", "8:00 – 15:00"],
      ["Saturday", "9:00 – 14:00"],
      ["Sunday", "Closed"],
    ],
    address: "204–1551 Marine Dr, North Vancouver",
    phone: "(604) 555-0142",
    reviews: [
      {
        quote: "First dentist my kids actually look forward to.",
        author: "Priya S.",
      },
      {
        quote: "Cracked a molar Sunday, fixed Monday 9am.",
        author: "Dan W.",
      },
    ],
    persona: "Noor",
    kb: `Services & prices: checkup + cleaning $189 (exam, scaling, polish, X-rays when due) · in-office teeth whitening $349, one visit · Invisalign from $4,200 with free consultation and 12–24 month payment plans · emergency visit $95 assessment + cost of treatment · fillings $160–$320 depending on size · crowns from $1,100.
New patients: yes, currently accepting. First visit takes ~60 min, bring photo ID and insurance card.
Emergencies: same-day emergency slots are held every weekday; severe pain, swelling, broken or knocked-out teeth are prioritized. For a knocked-out adult tooth: keep it moist (in milk), come in within 60 minutes if possible.
Insurance: direct billing to most Canadian plans including Sun Life, Manulife, Canada Life, Pacific Blue Cross, GreenShield. No insurance: 10% same-day-payment discount.
Hours: Mon–Thu 8:00–18:00, Fri 8:00–15:00, Sat 9:00–14:00, Sun closed.
Location: 204–1551 Marine Dr, North Vancouver (free patient parking behind the building, elevator access).
Team: Dr. Elena Faro (general & cosmetic), Dr. Sam Chiu (Invisalign lead). Sedation: nitrous oxide available for anxious patients at no extra cost.
Kids: welcome from age 3; first kids' visit is free.
Cancellation policy: 48 h notice, otherwise $50 fee.`,
    emergencyExamples:
      "severe tooth pain, facial swelling, a broken or knocked-out tooth, bleeding that will not stop",
    starterQuestions: [
      "I cracked a tooth — can I come in today?",
      "Do you direct-bill Sun Life insurance?",
      "How much is a cleaning for two kids?",
    ],
    seedLeads: [
      {
        name: "Maya R.",
        summary: "Whitening + cleaning, wants Saturday",
        score: "warm",
        time: "09:12",
      },
      {
        name: "Tom G.",
        summary: "Invisalign consult, asked about payment plans",
        score: "hot",
        time: "10:47",
      },
    ],
    ownerEmail: "frontdesk@lumendental.example",
  },
  {
    id: "law",
    short: "Law firm",
    name: "Hartwell Family Law",
    domain: "hartwell-law.example",
    tagline: "Family law, handled with care",
    city: "Vancouver",
    monogram: "H",
    theme: {
      accent: "#27457e",
      accentDeep: "#1c3360",
      wash: "#ecf1fa",
      heroFrom: "#16264a",
      heroTo: "#2c4d8f",
    },
    hero: {
      kicker: "Consultations this week",
      headline: "Clear advice for life's hardest chapters.",
      sub: "Divorce, separation, custody and agreements — explained in plain English, planned around your family.",
      cta: "Request a consultation",
    },
    services: [
      {
        name: "Initial consultation",
        price: "$250 / hr",
        blurb: "Your options, risks and likely costs, mapped out.",
      },
      {
        name: "Separation agreements",
        price: "from $2,800",
        blurb: "Drafted, negotiated and filed.",
      },
      {
        name: "Divorce filings",
        price: "from $1,900",
        blurb: "Uncontested filings handled end-to-end.",
      },
      {
        name: "Custody & parenting",
        price: "$350 / hr",
        blurb: "Parenting plans, mediation and court representation.",
      },
    ],
    hours: [
      ["Mon – Fri", "9:00 – 17:30"],
      ["Saturday", "By appointment"],
      ["Sunday", "Closed"],
    ],
    address: "880 Howe St, Suite 1200, Vancouver",
    phone: "(604) 555-0177",
    reviews: [
      {
        quote: "Explained in one hour what I'd misunderstood for a year.",
        author: "K. Alvarez",
      },
      {
        quote: "Calm, prepared, and always one step ahead.",
        author: "R. Osei",
      },
    ],
    persona: "Grace",
    kb: `Practice areas: divorce (uncontested filings from $1,900; contested billed hourly), separation agreements from $2,800, custody & parenting plans $350/hr, spousal & child support, mediation, prenuptial/cohabitation agreements from $1,600.
Initial consultation: $250 for up to one hour with a lawyer (not a paralegal); fee credited toward your file if you retain us within 30 days.
Lawyers: Dana Hartwell (20+ yrs, mediation-first), Priya Nair (custody & high-conflict files). Languages: English, Hindi, Punjabi, Mandarin (Mandarin via Ms. Chen, paralegal).
Hours: Mon–Fri 9:00–17:30, Saturday by appointment only. Downtown: 880 Howe St, Suite 1200.
Urgent matters: protection orders and urgent parenting matters get a same-day callback from a lawyer — flag these immediately.
Retainers: typical starting retainer $3,500–$7,500 depending on file; payment plans available. Legal aid: not accepted, but we offer unbundled (pay-per-task) services.
What to bring to a consult: any court documents, existing agreements, a timeline of key dates.
Confidentiality: everything shared is confidential, even before retaining the firm.
We cannot give legal advice in chat — only general information about the firm and process; advice happens in the consultation.`,
    emergencyExamples:
      "needing a protection order, a safety concern at home, being served court papers with a near deadline, a child not returned on time",
    starterQuestions: [
      "How much does an uncontested divorce cost?",
      "I was just served papers — what do I do?",
      "Do your lawyers speak Mandarin?",
    ],
    seedLeads: [
      {
        name: "S. Patel",
        summary: "Separation agreement, consult next week",
        score: "warm",
        time: "08:55",
      },
      {
        name: "J. Murphy",
        summary: "Served papers, 14-day deadline — callback today",
        score: "hot",
        time: "11:20",
      },
    ],
    ownerEmail: "intake@hartwell-law.example",
  },
  {
    id: "hvac",
    short: "Plumbing & heat",
    name: "Blue Fox Plumbing & Heat",
    domain: "bluefoxhvac.example",
    tagline: "24/7 plumbing, heating & cooling",
    city: "Burnaby",
    monogram: "B",
    theme: {
      accent: "#c2410c",
      accentDeep: "#9a3412",
      wash: "#fdf0e7",
      heroFrom: "#7c2d12",
      heroTo: "#d9580f",
    },
    hero: {
      kicker: "24/7 emergency line",
      headline: "Fixed today, or you don't pay the call-out.",
      sub: "Licensed plumbers and gas fitters across Metro Vancouver — burst pipes, dead furnaces, leaky water heaters.",
      cta: "Get a free quote",
    },
    services: [
      {
        name: "Emergency call-out",
        price: "$0 if we fix same-day",
        blurb: "Burst pipes, floods, no-heat. 60–90 min response.",
      },
      {
        name: "Water heater install",
        price: "from $1,650",
        blurb: "Tank & tankless, permits included.",
      },
      {
        name: "Furnace tune-up",
        price: "$149",
        blurb: "21-point inspection, keeps the warranty valid.",
      },
      {
        name: "Heat pump install",
        price: "from $5,900",
        blurb: "Rebate paperwork handled for you (up to $5,000 back).",
      },
    ],
    hours: [
      ["Mon – Sat", "7:00 – 21:00"],
      ["Emergencies", "24 / 7"],
      ["Office", "Mon – Fri 8:00 – 17:00"],
    ],
    address: "Unit 7, 4012 Norland Ave, Burnaby",
    phone: "(604) 555-0199",
    reviews: [
      {
        quote: "Pipe burst at 11pm, tech here by midnight. Unreal.",
        author: "Hannah L.",
      },
      {
        quote: "Quoted $400 less than the big guys, same heat pump.",
        author: "Victor M.",
      },
    ],
    persona: "Ray",
    kb: `Services & pricing: emergency call-out — free if we complete the repair same-day, otherwise $89; typical response 60–90 min across Metro Vancouver, 24/7. Water heater replacement from $1,650 (tank) / from $3,400 (tankless), permits included, usually installed within 24 h. Furnace tune-up $149 (21-point, keeps manufacturer warranty valid). Furnace repair $129 diagnostic + parts/labour. Heat pump installation from $5,900 — we file CleanBC + federal rebate paperwork (up to $5,000 back). Drain cleaning from $189. Leak detection from $240.
Coverage: Burnaby, Vancouver, North Van, New West, Coquitlam, Richmond. Strata/rental buildings: yes, we coordinate with property managers.
Crew: 9 licensed plumbers & Class-B gas fitters, fully insured, background-checked. Trucks are GPS-dispatched — we can give a live ETA window.
Quotes: free over chat/phone for standard jobs; complex jobs get a free on-site assessment.
Payment: card, e-transfer, financing over $1,000 (0% for 6 months).
Warranty: 2 years on labour, manufacturer warranty on parts.
Emergencies (burst pipe / flooding): tell the customer to shut off the main water valve (usually basement or garage) while we dispatch.
No heat in winter with infants/elderly in the home = priority dispatch.`,
    emergencyExamples:
      "a burst pipe, active flooding, no heat in winter, a gas smell (tell them to leave the house and call FortisBC first), no hot water",
    starterQuestions: [
      "My water heater is leaking — how fast can you come?",
      "Ballpark for replacing a 50-gal water heater?",
      "Do you handle the heat pump rebates?",
    ],
    seedLeads: [
      {
        name: "Hannah L.",
        summary: "Furnace tune-up, flexible this month",
        score: "warm",
        time: "07:31",
      },
      {
        name: "D. Kowalski",
        summary: "No hot water, tenant building — wants ETA",
        score: "hot",
        time: "10:02",
      },
    ],
    ownerEmail: "dispatch@bluefoxhvac.example",
  },
];

export const getBusiness = (id: string): Business | undefined =>
  BUSINESSES.find((b) => b.id === id);
