# Founders.FYI

**A GTM agent for new founders.** Tell it your industry, audience, and value prop. It scrapes the posts already winning in your niche (via Apify), reads them through clone audiences (via Minds AI), and hands back a personalised 4-week LinkedIn playbook.

> Built for the **Marketing Agents Hackathon** at Entrepreneurs First SF.
> Sponsor integrations: **Apify** · **Minds AI** · **Claude**.

---

## What it does

```
 Step 1            Step 2                    Step 3                      Step 4
┌──────────┐     ┌──────────────────┐     ┌───────────────────────┐    ┌────────────────────┐
│ Founder  │ ──▶ │ Apify scrapes    │ ──▶ │ Minds AI clones react │──▶ │ Personalised       │
│ profile  │     │ winning posts in │     │ → pattern recognition │    │ 4-week playbook    │
│          │     │ your niche       │     │ (hooks, triggers,     │    │ (5 hook formulas,  │
│          │     │                  │     │ topics, cadence)      │    │ 3 topics, 12 posts)│
└──────────┘     └──────────────────┘     └───────────────────────┘    └────────────────────┘
```

Everything streams back to the browser live via Server-Sent Events — you watch Apify runs start, dataset items arrive, and Claude synthesise the playbook in real time.

---

## Quick start

### Prerequisites
- **Node.js 20+** (check with `node -v`)
- **npm** (bundled with Node)

### 1. Clone & install

```bash
cd viralrx-full
(cd backend  && npm install)
(cd frontend && npm install)
```

### 2. Configure API keys

The app works in **demo mode** with zero keys — all four steps run end-to-end against seeded data. This is what you use for the hackathon demo when Wi-Fi is flaky or sponsor quotas are exhausted.

For the **live version**, copy `.env.example` to `.env` in the backend folder:

```bash
cd backend
cp .env.example .env
```

Then fill in:

| Variable | Where to get it | Required for |
|---|---|---|
| `APIFY_TOKEN` | [Apify Console → Integrations](https://console.apify.com/account/integrations) | Real LinkedIn scraping |
| `ANTHROPIC_API_KEY` | [console.anthropic.com](https://console.anthropic.com/) | Pattern analysis + playbook |
| `MINDSAI_API_KEY` | Minds AI dashboard | Optional — Claude-persona fallback used if absent |

**Missing keys fall back to demo data per-module**, so you can mix (e.g. real Apify + demo Claude while you're iterating).

### 3. Run both services

In two terminals:

```bash
# terminal 1 — backend on :8787
cd backend && npm run dev

# terminal 2 — frontend on :5173 (proxies /api to :8787)
cd frontend && npm run dev
```

Open <http://localhost:5173>. You're done.

---

## Architecture

### Backend (`backend/`)

- **`server.js`** — Express 5 server. Main endpoint `POST /api/run` streams SSE events through all four pipeline stages.
- **`src/apify.js`** — Real Apify integration using `apify-client` v2.23.0 and the `harvestapi/linkedin-post-search` actor. Filters results by **engagement rate**, not follower count (the core insight of the product).
- **`src/mindsai.js`** — Spawns three audience-clone personas derived from the founder's target audience. If `MINDSAI_API_KEY` is missing, uses Claude to simulate clone reactions (same contract, fallback implementation).
- **`src/playbook.js`** — Claude synthesises a JSON-structured, 4-week playbook personalised to the founder's industry, audience, and value prop.
- **`src/demoData.js`** — Seeded fallback data. Every module gracefully degrades to this when its API key is absent.

### Frontend (`frontend/`)

- **Vite 7 + React 19 + Tailwind 3** (plus `lucide-react` for icons).
- **`src/App.jsx`** — Main component. Four-step flow with editorial/magazine aesthetic (Fraunces display font, JetBrains Mono for logs, Inter Tight for UI).
- **`src/usePipeline.js`** — Custom hook that parses the SSE response stream and feeds progress, logs, and partial results into React state.
- **`src/components.jsx`** — Shared layout pieces (Nav, Stepper, Footer, Terminal).
- **Vite dev proxy** auto-routes `/api/*` → `http://localhost:8787`.

---

## API reference

### `POST /api/run` (SSE)

Request body:
```json
{
  "industry":  "B2B SaaS — Finance / CFO tools",
  "audience":  "CFOs and finance leaders at Series A–C companies",
  "valueProp": "The OS for modern finance teams",
  "stage":     "Pre-launch / just raised seed"
}
```

Streams these event types:
- `event: stage`   — `{ name: "profile" | "scrape" | "patterns" | "playbook" }`
- `event: log`     — `{ line: "apify: run finished …", ts, demo? }`
- `event: partial` — `{ key: "posts" | "patterns" | "playbook", value: ... }`
- `event: done`    — `{ profile, posts, patterns, playbook }`
- `event: error`   — `{ message }`

### Sub-stage endpoints (for debugging)
- `POST /api/scrape`   — `{ industry, audience, limit? }` → `{ posts }`
- `POST /api/patterns` — `{ posts, profile }` → `{ patterns }`
- `POST /api/playbook` — `{ profile, patterns }` → `{ playbook }`
- `GET  /api/demo`     — returns the seeded demo dataset
- `GET  /api/health`   — reports which API keys are configured

---

## Deployment

### Backend — deploy to [Render](https://render.com), [Railway](https://railway.app), or [Fly.io](https://fly.io)

```bash
# build command: (none needed)
# start command: node server.js
# env vars: APIFY_TOKEN, ANTHROPIC_API_KEY, (MINDSAI_API_KEY)
```

### Frontend — deploy to [Vercel](https://vercel.com) or [Netlify](https://netlify.com)

```bash
npm run build     # outputs to frontend/dist
```

Set the build output dir to `dist` and configure a redirect so `/api/*` forwards to your deployed backend URL.

---

## Demo-day walkthrough (3 minutes)

1. **Open Step 1.** Inputs are pre-filled for a B2B finance SaaS founder.
2. **Click "Build my founder content profile."** Narrate as the terminal streams:
   - *"Minds AI is compiling the founder profile …"*
   - *"Apify dispatches the LinkedIn search actor … filtering by engagement rate, not follower count …"*
   - *"940 posts harvested. Top 20 selected."*
   - *"Minds AI spawns three clones — a CFO, a VP Finance, an operator peer — and reads every post through their eyes in parallel."*
   - *"Claude synthesises the playbook."*
3. **Step 3 lands.** Click through the 4 tabs (Hooks / Triggers / Topics / Cadence). Each tab answers a specific question the founder had.
4. **Step 4 — the playbook.** Scroll through the 4-week calendar. Point out: *"This is 12 ready-to-post LinkedIn hooks, personalised to this exact founder's value prop, with a rationale for each."*
5. **Close on the GTM plan + pricing tab.** The product is monetisable from day one.

---

## License

MIT. Built in a single hackathon day. Not affiliated with LinkedIn.
