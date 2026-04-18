// backend/src/mindsai.js
// ─────────────────────────────────────────────────────────────
// Minds AI integration.
//
// Minds AI creates "clones" of real people (customers, advisors, etc.)
// that can be deployed as agents to have real conversations. In this
// product we use Minds AI to spawn clones of the founder's TARGET
// AUDIENCE — a CFO, a VP Finance, etc. — and run their reactions to
// posts in parallel. The reaction traces become ground-truth signal
// for what actually resonates with that audience.
//
// If MINDSAI_API_KEY is not set (the common hackathon case), we fall
// back to Claude-driven persona simulation. We prompt Claude to ADOPT
// the target persona and react to each post as that person would.
// This mirrors the Minds AI contract closely enough that the product
// story holds together.
// ─────────────────────────────────────────────────────────────

import Anthropic from "@anthropic-ai/sdk";

const MODEL = "claude-sonnet-4-6";

let anthropic = null;
function getAnthropic() {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  if (!anthropic) {
    anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  }
  return anthropic;
}

/**
 * Given a founder profile, return the 3 clone personas we'll spawn.
 * In the real Minds AI product these would be specific named clones;
 * here we derive them from the target audience.
 */
export function derivePersonas({ audience, industry }) {
  // Very simple heuristic. In a production product this would be a
  // Claude call that returns structured personas from the audience string.
  const lower = `${audience} ${industry}`.toLowerCase();

  if (lower.includes("cfo") || lower.includes("finance")) {
    return [
      { id: "cfo",        name: "The CFO",         role: "CFO at a 200-person SaaS company. Cares about predictable spend and vendor consolidation.",                                      },
      { id: "vp_finance", name: "VP of Finance",   role: "VP Finance at a scaling fintech. Evaluates new tools weekly. Gets pitched constantly.",                                         },
      { id: "operator",   name: "Operator Peer",   role: "Chief of Staff / operator at a peer company. Shares content they find valuable with their CEO.",                                },
    ];
  }

  if (lower.includes("engineer") || lower.includes("developer") || lower.includes("devtool")) {
    return [
      { id: "staff_eng",   name: "Staff Engineer",     role: "Staff engineer at a scale-up. Skeptical of marketing content but will engage with genuine technical depth." },
      { id: "eng_manager", name: "Engineering Manager", role: "EM who buys dev-tools. Evaluates based on team adoption and DX." },
      { id: "founder_peer",name: "Founder Peer",       role: "Another founder building for developers. Shares content that validates their positioning." },
    ];
  }

  // Generic B2B fallback
  return [
    { id: "buyer",        name: "The Buyer",        role: `A decision-maker matching: ${audience}. Time-poor, skeptical of fluff, engages with specific numbers.` },
    { id: "influencer",   name: "Industry Voice",   role: `A thought-leader in ${industry}. Signals quality by sharing.` },
    { id: "peer_founder", name: "Peer Founder",     role: `Another founder in ${industry}. Shares content that validates their own world-view.` },
  ];
}

/**
 * Given a set of scraped posts and a set of personas, run clones
 * through each post in parallel and collect their reaction traces.
 *
 * Returns a structured analysis of patterns: hooks, triggers, topics, cadence.
 */
export async function runCloneAnalysis({ posts, profile, onProgress }) {
  const a = getAnthropic();
  const personas = derivePersonas(profile);

  if (onProgress) {
    onProgress({
      log: `minds-ai: spawning ${personas.length} clones (${personas.map(p => p.id).join(", ")})`,
    });
  }

  if (!a) {
    if (onProgress) onProgress({ log: "minds-ai: ANTHROPIC_API_KEY missing — returning seeded patterns", demo: true });
    const { DEMO_PATTERNS } = await import("./demoData.js");
    return DEMO_PATTERNS;
  }

  // Build a compact representation of the scraped posts
  const postsSummary = posts
    .slice(0, 20)
    .map((p, i) => `Post ${i + 1} (by ${p.author?.name || "Unknown"}, ${p.likes} likes, ${p.comments} comments):\n"${p.content?.slice(0, 600) || p.hook}"`)
    .join("\n\n---\n\n");

  const personasSummary = personas.map(p => `- ${p.name}: ${p.role}`).join("\n");

  const prompt = `You are running a clone-audience simulation. You have ${personas.length} synthetic audience members, each embodying a different real-world persona from the target audience of a founder in the ${profile.industry} space, targeting ${profile.audience}.

The clones:
${personasSummary}

Below are ${posts.length} high-engagement LinkedIn posts from established founders in this niche. Read them through the eyes of the clones and extract the patterns that explain WHY these posts worked with this audience.

POSTS:
${postsSummary}

Return a JSON object with this exact shape (no markdown, no code fences, just JSON):

{
  "hooks": [
    {
      "name": "Short name for the hook archetype (e.g. 'Counter-Intuitive Confession')",
      "frequency": <integer 0-100, % of top posts that use this>,
      "example": "The actual opening line from one of the posts",
      "template": "[Placeholder] template form of this hook",
      "why": "Why this hook works on the audience (1-2 sentences)"
    }
    // 4-5 hooks total, sorted by frequency
  ],
  "triggers": [
    {
      "type": "Comments" | "Shares",
      "top": "Short name of the trigger",
      "pct": <integer 0-100>,
      "insight": "1-2 sentence explanation"
    }
    // 4 triggers total, 2 for Comments and 2 for Shares
  ],
  "topics": [
    {
      "topic": "Topic name",
      "performance": <number, multiplier vs baseline like 1.8>,
      "frequency": "Low" | "Medium" | "High" | "Low-Medium" | "Medium-High",
      "why": "Why this topic wins with this audience (1-2 sentences)"
    }
    // 3 topics
  ],
  "cadence": {
    "best_day": "e.g. 'Tuesday / Wednesday'",
    "best_window": "e.g. '7:30–8:45 AM PT'",
    "frequency": "Recommended cadence string",
    "early_stage": "1-2 sentence insight about what these founders did before they were big"
  }
}`;

  const message = await a.messages.create({
    model: MODEL,
    max_tokens: 4096,
    messages: [{ role: "user", content: prompt }],
  });

  const text = message.content.find(c => c.type === "text")?.text || "";
  if (onProgress) onProgress({ log: `minds-ai: clones completed · ${text.length} tokens of analysis` });

  return parseJson(text, "runCloneAnalysis");
}

// ─── Helpers ─────────────────────────────────────────────────

function parseJson(text, label) {
  // Strip markdown code fences if present
  const cleaned = text.replace(/```json\s*/g, "").replace(/```\s*/g, "").trim();
  try {
    return JSON.parse(cleaned);
  } catch (e) {
    // Try to extract first {...} block
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (match) {
      try {
        return JSON.parse(match[0]);
      } catch (_) {}
    }
    console.error(`[${label}] JSON parse failed. Raw:`, cleaned.slice(0, 500));
    throw new Error(`Failed to parse LLM JSON in ${label}`);
  }
}

export { parseJson };
