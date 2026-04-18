// backend/server.js
// ─────────────────────────────────────────────────────────────
// ViralRx backend entry point.
//
// Main endpoint:
//   POST /api/run  — full pipeline via Server-Sent Events.
//   Request body: { industry, audience, valueProp, stage }
//   Streams events: { type: "log" | "stage" | "partial" | "done" | "error", ... }
//
// Plus stage-level endpoints for partial integration / testing.
// ─────────────────────────────────────────────────────────────

import "dotenv/config";
import express from "express";
import cors from "cors";

import { scrapeNichePosts } from "./src/apify.js";
import { runCloneAnalysis, derivePersonas } from "./src/mindsai.js";
import { generatePlaybook } from "./src/playbook.js";
import { DEMO_SCRAPED_POSTS, DEMO_PATTERNS, DEMO_PLAYBOOK } from "./src/demoData.js";

const app = express();
const PORT = process.env.PORT || 8787;

app.use(cors());
app.use(express.json({ limit: "2mb" }));

// ─── Health ──────────────────────────────────────────────────
app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    apify: !!process.env.APIFY_TOKEN,
    claude: !!process.env.ANTHROPIC_API_KEY,
    mindsai: !!process.env.MINDSAI_API_KEY,
    demo_fallback: !process.env.APIFY_TOKEN || !process.env.ANTHROPIC_API_KEY,
  });
});

// ─── Main pipeline via SSE ───────────────────────────────────
// Browsers can't easily POST to an SSE endpoint, so we accept a
// JSON POST and hold the connection open to stream progress.
app.post("/api/run", async (req, res) => {
  const profile = req.body || {};

  // Validate
  if (!profile.industry || !profile.audience) {
    return res.status(400).json({ error: "industry and audience are required" });
  }

  // SSE headers
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache, no-transform");
  res.setHeader("Connection", "keep-alive");
  res.setHeader("X-Accel-Buffering", "no"); // for nginx
  res.flushHeaders?.();

  const send = (event, data) => {
    res.write(`event: ${event}\n`);
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  };

  const log = (line, extra = {}) => send("log", { line, ts: Date.now(), ...extra });
  const stage = (name, data = {}) => send("stage", { name, ts: Date.now(), ...data });

  try {
    // Stage 1 — profile compile (local, fast)
    stage("profile");
    const personas = derivePersonas(profile);
    log(`minds-ai: profile_id=prof_${Math.random().toString(36).slice(2, 8)} created · industry=${profile.industry.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 30)}`);
    log(`minds-ai: derived personas = [${personas.map(p => p.id).join(", ")}]`);

    // Stage 2 — Apify scrape
    stage("scrape");
    const posts = await scrapeNichePosts({
      industry: profile.industry,
      audience: profile.audience,
      limit: 20,
      onProgress: (p) => log(p.log, p.demo ? { demo: true } : {}),
    });
    send("partial", { key: "posts", value: posts });

    // Stage 3 — Minds AI clone analysis
    stage("patterns");
    const patterns = await runCloneAnalysis({
      posts,
      profile,
      onProgress: (p) => log(p.log, p.demo ? { demo: true } : {}),
    });
    send("partial", { key: "patterns", value: patterns });

    // Stage 4 — Claude playbook generation
    stage("playbook");
    const playbook = await generatePlaybook({
      profile,
      patterns,
      onProgress: (p) => log(p.log, p.demo ? { demo: true } : {}),
    });
    send("partial", { key: "playbook", value: playbook });

    send("done", { profile, posts, patterns, playbook });
    res.end();
  } catch (err) {
    console.error("[/api/run] error:", err);
    send("error", { message: err.message, stack: err.stack });
    res.end();
  }
});

// ─── Individual stage endpoints (for debugging / partial flows) ───
app.post("/api/scrape", async (req, res) => {
  try {
    const posts = await scrapeNichePosts({
      industry: req.body.industry,
      audience: req.body.audience,
      limit: req.body.limit || 20,
    });
    res.json({ posts });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post("/api/patterns", async (req, res) => {
  try {
    const patterns = await runCloneAnalysis({
      posts: req.body.posts,
      profile: req.body.profile,
    });
    res.json({ patterns });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post("/api/playbook", async (req, res) => {
  try {
    const playbook = await generatePlaybook({
      profile: req.body.profile,
      patterns: req.body.patterns,
    });
    res.json({ playbook });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ─── Demo-data GET for frontend fallback ──────────────────────
app.get("/api/demo", (req, res) => {
  res.json({
    posts: DEMO_SCRAPED_POSTS,
    patterns: DEMO_PATTERNS,
    playbook: DEMO_PLAYBOOK,
  });
});

// ─── Start ───────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n  ⚡ viralRx backend listening on http://localhost:${PORT}`);
  console.log(`  apify:   ${process.env.APIFY_TOKEN ? "✓ connected" : "✗ missing (using demo data)"}`);
  console.log(`  claude:  ${process.env.ANTHROPIC_API_KEY ? "✓ connected" : "✗ missing (using demo data)"}`);
  console.log(`  mindsai: ${process.env.MINDSAI_API_KEY ? "✓ connected" : "△ using Claude personas (default)"}`);
  console.log();
});
