# Founder.FYI

**AI-Powered GTM Agent for Founders**

Transform your niche into your content advantage. Tell Founder.FYI your industry, audience, and value prop. It scrapes the posts already winning in your space, extracts the patterns, and hands back a personalized 4-week LinkedIn playbook in 40 seconds.

> Built for the **Marketing Agents Hackathon** at Entrepreneurs First SF.
> Sponsor integrations: **Apify** · **Minds AI** · **Claude**.

---

## 🎯 What It Does

```
 Step 1            Step 2                    Step 3                      Step 4
┌──────────┐     ┌──────────────────┐     ┌───────────────────────┐    ┌────────────────────┐
│ Founder  │ ──▶ │ Apify scrapes    │ ──▶ │ Minds AI clones react │──▶ │ Personalised       │
│ profile  │     │ winning posts in │     │ → pattern recognition │    │ 4-week playbook    │
│          │     │ your niche       │     │ (hooks, triggers,     │    │ (5 hook formulas,  │
│          │     │                  │     │ topics, cadence)      │    │ 3 topics, 12 posts)│
└──────────┘     └──────────────────┘     └───────────────────────┘    └────────────────────┘
```

### Output Includes:
- **5 Hook Formulas** - Proven patterns from your niche (Counter-Intuitive Confession, Insider List, Near-Miss Story, Humble Authority, The Reframe)
- **3 Topics to Own** - Underused, high-demand angles ranked by differentiation × demand
- **4-Week Playbook** - 12 ready-to-publish LinkedIn posts with timing, hooks, and rationale
- **Engagement Metrics** - Reference rates, best posting days, optimal windows from your niche

Everything streams back to the browser live via Server-Sent Events — you watch Apify runs start, dataset items arrive, and Claude synthesize the playbook in real time.

---

## ✨ Features

- **40-second generation** — Get your complete playbook faster than writing one post
- **No API keys required** — Works in demo mode with seeded data
- **Interactive dashboard** — Watch the pipeline execute in real-time
- **Copyable output** — All posts ready to publish tomorrow
- **Multi-channel** — Formulas work on LinkedIn, Twitter, email
- **Professional UI** — Clean landing page + powerful app with orange & white theme

---

## 🚀 Quick Start

### Prerequisites
- **Node.js 20+** (check with `node -v`)
- **npm** (bundled with Node)

### 1. Clone & install

```bash
git clone https://github.com/roopadevihosur-07/Founders.FYI.git
cd Founders.FYI

# Install backend dependencies
cd backend && npm install

# Install frontend dependencies (in new terminal)
cd frontend && npm install
```

### 2. Run locally

```bash
# Terminal 1 — backend on :8787
cd backend && npm run dev

# Terminal 2 — frontend on :5173
cd frontend && npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### 3. Configure API keys (optional)

For **live mode** with real data, create `backend/.env`:

```bash
cd backend
cp .env.example .env
```

Add your keys:
| Variable | Source |
|---|---|
| `APIFY_TOKEN` | [Apify Console → Integrations](https://console.apify.com/account/integrations) |
| `ANTHROPIC_API_KEY` | [console.anthropic.com](https://console.anthropic.com/) |
| `MINDSAI_API_KEY` | Minds AI dashboard (optional) |

Missing keys gracefully fall back to demo data.

---

## 🏗️ Architecture

### Backend (`backend/`)
- **Express 5 server** on port 8787
- **`server.js`** — Main SSE streaming endpoint `POST /api/run`
- **`src/apify.js`** — LinkedIn scraping (filters by engagement rate, not followers)
- **`src/mindsai.js`** — Audience-clone personas (falls back to Claude if key missing)
- **`src/playbook.js`** — Claude synthesis of personalized 4-week calendar
- **`src/demoData.js`** — Seeded fallback data for all modules

### Frontend (`frontend/`)
- **Vite 7 + React 19 + Tailwind 3**
- **Landing page** — Comprehensive onboarding and project overview
- **Application** — 4-step interactive pipeline with live terminal
- **`src/App.jsx`** — Main component with landing + app states
- **`src/usePipeline.js`** — SSE stream parser and React state manager
- **`src/components.jsx`** — Shared UI components (Nav, Stepper, Terminal)

---

## 📡 API Reference

### `POST /api/run` (Server-Sent Events)

**Request:**
```json
{
  "industry":  "B2B SaaS — Finance / CFO tools",
  "audience":  "CFOs and finance leaders at Series A–C companies",
  "valueProp": "The OS for modern finance teams",
  "stage":     "Pre-launch / just raised seed"
}
```

**Events:**
- `event: stage` — Current pipeline stage (profile → scrape → patterns → playbook)
- `event: log` — Real-time logs from each component
- `event: partial` — Intermediate results (posts, patterns, playbook)
- `event: done` — Complete final output
- `event: error` — Error messages

### Debug Endpoints
- `POST /api/scrape` — Test scraping only
- `POST /api/patterns` — Test pattern extraction
- `POST /api/playbook` — Test playbook generation
- `GET /api/demo` — Get seeded demo data
- `GET /api/health` — Check which API keys are configured

---

## 🌐 Deployment

### Frontend Deployment (Vercel / Netlify)

The frontend is a Vite + React app that needs:
1. Build output: `frontend/dist`
2. Proxy rule: `/api/*` → your backend URL

**Vercel (recommended):**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from project root
cd frontend
vercel
```

**Netlify:**
```bash
npm run build
# Drag & drop `dist/` folder to Netlify
# Configure redirects for `/api/*` → your backend
```

### Backend Deployment (Render / Railway / Fly.io)

**On Render.com:**
1. Create new Web Service
2. GitHub: `roopadevihosur-07/Founders.FYI`
3. Build command: `(none)`
4. Start command: `node server.js` (from `backend/` directory)
5. Set environment variables: `APIFY_TOKEN`, `ANTHROPIC_API_KEY`, `MINDSAI_API_KEY`
6. Deploy

**Environment variables to set:**
```
APIFY_TOKEN=your_token_here
ANTHROPIC_API_KEY=your_key_here
MINDSAI_API_KEY=your_key_here (optional)
```

Once deployed, update your frontend's `.env` to point to the deployed backend URL.

---

## 📊 Use Cases

### Pre-launch SaaS Founders
Get credible founder content before launch. Build a 2K+ follower base before day 1.

### Sales Leaders
Analyze what works with your ICP. Post 3x/week with 8%+ engagement, grow inbound pipeline 40% in 90 days.

### Founders in Crowded Markets
Find 3 underowned topics nobody else is writing about. Differentiate and own a unique angle.

### Content Marketers
Have a data-backed playbook instead of guessing. Execute with confidence, deliver results.

---

## 🛠️ Tech Stack

- **Frontend**: Vite 7, React 19, Tailwind CSS 3, Lucide Icons
- **Backend**: Node.js, Express 5, Apify Client, Anthropic SDK
- **Streaming**: Server-Sent Events (SSE)
- **APIs**: Apify, Minds AI, Claude 3 Opus
- **Deployment**: Vercel (frontend), Render/Railway/Fly.io (backend)

---

## 📝 How It Works (Deep Dive)

1. **You Define** — Enter your industry, target audience, value prop, stage
2. **Apify Scrapes** — Searches LinkedIn for 940+ posts in your niche
3. **Filter by Engagement** — Selects top 20 by engagement rate (not follower count)
4. **Minds AI Analyzes** — 3 audience-clone personas read each post
5. **Pattern Recognition** — Extracts hooks, triggers, topics, cadence
6. **Claude Synthesizes** — Generates personalized 4-week playbook with examples
7. **Live Streaming** — All results stream to your browser as they're ready

---

## 🎯 Demo Features

### Landing Page
- Comprehensive project overview
- How it works explanation
- Use cases and personas
- Technical architecture details
- FAQ section
- Call-to-action to launch app

### Application
- Step 1: Founder profile input
- Step 2: Live scraping terminal with progress
- Step 3: Pattern analysis with tabs (hooks, triggers, topics, cadence)
- Step 4: Complete 4-week playbook with export options

---

## 📄 License

MIT License. Built in a single hackathon day. Not affiliated with LinkedIn.

---

## 🤝 Contributing

Contributions welcome! This is an open-source project built at the Marketing Agents Hackathon.

**To contribute:**
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 👥 Built By

- Built for **Marketing Agents Hackathon** at Entrepreneurs First SF
- Sponsor integrations: **Apify**, **Minds AI**, **Claude AI**

---

## 📞 Questions?

- Check the [GitHub Issues](https://github.com/roopadevihosur-07/Founders.FYI/issues)
- Read the [API Reference](#-api-reference) section
- Run the demo locally to test the full pipeline

---

## 🚀 Next Steps

1. [Deploy to Vercel](https://vercel.com/new) (frontend)
2. [Deploy to Render](https://render.com) (backend)
3. Add the live link to LinkedIn and GitHub
4. Share with founders in your network!
