// backend/src/playbook.js
// ─────────────────────────────────────────────────────────────
// Generates the personalized 4-week playbook.
// Takes: founder profile + pattern analysis
// Returns: hook formulas with filled examples, 3 topics to own,
//          4 weeks × 3 posts calendar.
// ─────────────────────────────────────────────────────────────

import Anthropic from "@anthropic-ai/sdk";
import { parseJson } from "./mindsai.js";

const MODEL = "claude-sonnet-4-6";

let anthropic = null;
function getAnthropic() {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  if (!anthropic) {
    anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  }
  return anthropic;
}

export async function generatePlaybook({ profile, patterns, onProgress }) {
  const a = getAnthropic();

  if (!a) {
    if (onProgress) onProgress({ log: "claude: ANTHROPIC_API_KEY missing — returning seeded playbook", demo: true });
    const { DEMO_PLAYBOOK } = await import("./demoData.js");
    return DEMO_PLAYBOOK;
  }

  if (onProgress) onProgress({ log: "claude: synthesizing playbook from patterns + profile…" });

  const prompt = `You are generating a personalized LinkedIn content playbook for a founder.

FOUNDER PROFILE:
- Industry: ${profile.industry}
- Target audience: ${profile.audience}
- Value proposition: ${profile.valueProp}
- Stage: ${profile.stage}

PATTERNS DETECTED IN THE NICHE (from Minds AI analysis of top 20 posts):
${JSON.stringify(patterns, null, 2)}

Your job: generate a complete, specific, ready-to-use 4-week content playbook that this founder can execute starting tomorrow.

Rules:
- All examples must use the founder's actual industry, value prop, and audience. Zero generic placeholders.
- Every post title must be a complete first line (the hook), not a topic description.
- Hooks must follow the templates from the pattern analysis — fill them in with the founder's real world.
- Balance the 5 hook archetypes across the 4 weeks. Don't repeat the same hook twice in a week.
- Topics to own = underserved lanes where this founder has credibility, not saturated ones.
- The GTM plan must be entirely specific to this founder's stage, industry, and audience — real scenarios and examples, not generic advice.

Return a JSON object with this exact shape (no markdown, no code fences, just JSON):

{
  "hook_formulas": [
    {
      "formula": "Hook archetype name",
      "template": "[Placeholder] form",
      "your_example": "A filled-in example using the founder's world"
    }
  ],
  "topics_to_own": [
    {
      "rank": 1,
      "topic": "Topic title",
      "angle": "Why this founder should own this topic specifically (1-2 sentences tied to their value prop)"
    }
  ],
  "weeks": [
    {
      "week": 1,
      "theme": "Short theme (e.g. 'Identity & arrival')",
      "goal": "One-sentence goal for the week",
      "posts": [
        {
          "day": "Tue",
          "hook": "Hook archetype name (must match one of hook_formulas)",
          "title": "The actual first line of the post — complete sentence, filled with founder's specifics",
          "why": "1-2 sentence rationale for why this post will work"
        }
      ]
    }
  ],
  "gtm_plan": {
    "headline": "A punchy, specific 7-day launch headline that names this founder's actual industry and outcome",
    "first_post_hook": "The exact opening sentence of their very first LinkedIn post — complete, specific, ready to publish",
    "launch_sequence": [
      {
        "phase": "Day 1",
        "title": "Specific phase name",
        "action": "Exact action to take — name the tool, platform, or tactic",
        "example": "A concrete real-world example scoped to this founder's industry and audience (e.g. name a realistic Slack community, a job title to DM, a specific subreddit, a newsletter in this niche)",
        "signal": "What a good result looks like — a specific metric or observable outcome"
      }
    ],
    "distribution_channels": [
      {
        "channel": "Channel name (e.g. 'Niche Slack communities', 'Cold DM to warm leads', 'Newsletter swap')",
        "tactic": "The exact play — one sentence, verb-led",
        "example": "Real example for this founder's niche (name a real community, publication, or persona)"
      }
    ],
    "milestones": {
      "day_30": "What a concrete 30-day win looks like for this founder — name a specific metric and what it unlocks",
      "day_90": "What 90 days of compounding looks like — specific outcome tied to their stage and value prop"
    }
  }
}`;

  const message = await a.messages.create({
    model: MODEL,
    max_tokens: 6000,
    messages: [{ role: "user", content: prompt }],
  });

  const text = message.content.find(c => c.type === "text")?.text || "";
  const playbook = parseJson(text, "generatePlaybook");
  if (onProgress) onProgress({ log: `claude: playbook ready · ${playbook.weeks?.length || 0} weeks generated` });
  return playbook;
}
