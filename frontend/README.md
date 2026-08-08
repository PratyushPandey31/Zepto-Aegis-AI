# Zepto Support Resolution Manager — Frontend

A complete, ready-to-run React + Vite + Tailwind frontend for the Zepto Support
Ticket Manager described in the product spec: login → dashboard → two-lane
ticket board → full decision detail, with a live in-browser simulation so the
UI is fully demoable **before** the FastAPI backend exists.

## Quick start

```bash
npm install
npm run dev
```

Open the printed local URL. Sign in with the demo credentials shown on the
login screen (`agent.priya / zepto123`), or continue as a guest reviewer.
Tickets start flowing into the dashboard immediately — a new one lands every
~5 seconds via the built-in live simulation.

## How this stays "frontend only" today but integrates cleanly later

Every piece of backend-shaped logic lives behind **one file**, `src/api.js`,
which exposes exactly the endpoints in the product spec:

```
getDashboard()          → GET  /api/dashboard
getTickets()             → GET  /api/tickets
getTicket(id)             → GET  /api/tickets/{id}
processTicket({...})      → POST /api/tickets/{id}/process
approveTicket(id)          → POST /api/tickets/{id}/approve
overrideTicket(id, a, amt) → POST /api/tickets/{id}/override
getAudit(id)                → GET  /api/tickets/{id}/audit
```

Right now, `MOCK_MODE` (in `src/api.js`) is `true`, so each function is
backed by `src/simulation/pipeline.js` — a JS port of the exact backend
pipeline from the product spec: TF-IDF retrieval → decision engine
(consensus + confidence) → resolution guard (5 safety checks) → simulated
action executor → template reply generator. It returns the **identical
Decision Object shape** documented in product-spec §3.8.

**To connect the real backend:**

1. Set `VITE_API_MODE=live` in a `.env` file (copy `.env.example`).
2. Optionally uncomment the dev-server proxy in `vite.config.js` so `/api`
   calls forward to `http://localhost:8000` with no CORS setup needed.
3. Nothing else changes. No component imports the simulation directly —
   they only ever call functions from `src/api.js` — so the swap is a
   one-line env change, not a rewrite.
4. Once confirmed working, delete `src/simulation/` entirely.

The same pattern applies to auth in `src/auth.js`: `login()` currently checks
an in-memory demo user list and writes a session to `sessionStorage`. Point
it at a real `POST /api/auth/login` later and nothing in `Login.jsx` or
`App.jsx` needs to change.

## Project structure

```
frontend/
├── src/
│   ├── main.jsx              — React root
│   ├── App.jsx                — auth gate (Login vs Home)
│   ├── auth.js                 — frontend-only login today, swappable later
│   ├── api.js                   — THE single point of backend contact
│   ├── index.css
│   │
│   ├── simulation/               — stand-in for the FastAPI backend
│   │   ├── seedData.js              — resolved tickets / orders / incoming pool
│   │   ├── config.js                — thresholds (mirrors backend/config.py)
│   │   ├── retrieval.js             — TF-IDF + cosine, top-3, tie-broken
│   │   ├── decisionEngine.js        — consensus + confidence formulas
│   │   ├── guard.js                 — the 5 safety checks, ANDed
│   │   ├── actions.js               — simulated refund/redeliver/coupon/etc
│   │   ├── reply.js                 — template reply generator
│   │   ├── pipeline.js              — wires all of the above into one call
│   │   └── liveFeed.js              — the "live simulation" ticker
│   │
│   ├── components/
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx            — metrics header + two-lane board
│   │   ├── TicketCard.jsx           — compact card for each lane
│   │   ├── TicketDetail.jsx         — full decision object view (all 3 states)
│   │   ├── PrecedentCard.jsx
│   │   ├── ConfidenceBadge.jsx
│   │   ├── PolicyChecks.jsx
│   │   ├── ReplyBox.jsx
│   │   └── HumanActions.jsx         — Approve / Override, wired to api.js
│   │
│   └── pages/
│       └── Home.jsx                 — composes Dashboard + TicketDetail
```

## Design notes

Dark "ops console" palette — deep green-black base, violet as the Zepto
brand accent, mint for auto-resolved, amber for needs-human. The login
screen's converging-dots mark echoes the top-3 precedent retrieval that
drives every decision underneath. Space Grotesk for headings, Inter for
body copy, JetBrains Mono for IDs/percentages/order numbers so every number
in the app lines up in a fixed-width column.
