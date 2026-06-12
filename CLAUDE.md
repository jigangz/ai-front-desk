# AI Front Desk

Live two-sided demo of an AI receptionist for small-business websites: visitors chat on a fake business site (left pane), the qualified lead assembles itself in the owner's back office (right pane).

## Architecture
- Next.js 16 App Router + Tailwind 4, zero extra runtime deps
- `POST /api/concierge` — ONE Groq call (llama-3.3-70b, JSON mode) returns both the receptionist reply AND the re-extracted lead; the server diffs against the previous lead to emit capture events
- `lib/businesses.ts` — three fictional clients (dental / law / HVAC); each carries site branding + the knowledge base injected into the system prompt + seed leads. Adding a business = adding one object.
- Lead state lives entirely on the client and is round-tripped through the API (stateless server, nothing stored)
- Sounds are synthesized WebAudio (lib/sounds.ts), no assets

## Conventions
- Functional components, typed props, no classes
- Design tokens in globals.css (`--cream/--brass` = product chrome, `--console-*` = back office, `--biz*` = per-business, set inline per pane)
- Display font Gambetta, body General Sans (Fontshare), mono JetBrains Mono (next/font)

## Run
npm run dev — needs GROQ_API_KEY in .env.local. Deploys on Vercel with just that one env var.
