// backend/src/apify.js
// ─────────────────────────────────────────────────────────────
// Apify integration. Uses two actors:
//   1. harvestapi/linkedin-post-search — find top posts in a niche
//   2. apimaestro/linkedin-profile-posts — get an author's post history
//
// If APIFY_TOKEN is not set, falls back to seeded demo data so the
// hackathon demo runs end-to-end without live credentials.
// ─────────────────────────────────────────────────────────────

import { ApifyClient } from "apify-client";
import { DEMO_SCRAPED_POSTS } from "./demoData.js";

const SEARCH_ACTOR = "harvestapi~linkedin-post-search";
const PROFILE_ACTOR = "apimaestro~linkedin-profile-posts";

let client = null;
function getClient() {
  if (!process.env.APIFY_TOKEN) return null;
  if (!client) {
    client = new ApifyClient({ token: process.env.APIFY_TOKEN });
  }
  return client;
}

// ─── Helpers ─────────────────────────────────────────────────

/**
 * Build a LinkedIn search query string from a founder profile.
 * We're looking for posts from successful founders in their niche.
 */
function buildSearchQuery({ industry, audience }) {
  // Keep this short — LinkedIn search is keyword-based, not NL
  // Example: "CFO SaaS founder" for a finance-tools founder.
  const industryKeywords = industry.toLowerCase();
  return `founder ${industryKeywords}`.slice(0, 60);
}

/**
 * Given raw post items from the actor, normalise into our shape.
 */
function normalisePost(raw) {
  // Different actors return different shapes. We defensively pull fields.
  const author = raw.author || raw.posted_by || {};
  const content = raw.text || raw.post_content || raw.content || "";
  const likes = raw.num_likes || raw.likes_count || raw.reactions_count || 0;
  const comments = raw.num_comments || raw.comments_count || 0;
  const shares = raw.num_shares || raw.shares_count || raw.reposts_count || 0;

  // First line is usually the hook
  const firstLine = content.split("\n").find(l => l.trim().length > 0) || content.slice(0, 120);

  // Engagement rate requires follower count; approximate if missing.
  const followers = author.followers_count || author.followers || 0;
  const engagement = followers > 0 ? ((likes + comments + shares) / followers) * 100 : null;

  return {
    post_id: raw.urn || raw.id || raw.post_id,
    url: raw.post_url || raw.url || "",
    author: {
      name: author.name || author.full_name || "Unknown",
      title: author.headline || author.job_title || author.title || "",
      followers,
    },
    content,
    hook: firstLine.trim(),
    likes,
    comments,
    shares,
    engagement_rate: engagement,
    posted_at: raw.posted_at || raw.created_at || raw.time || "",
  };
}

// ─── Public API ───────────────────────────────────────────────

/**
 * Search for top-performing founder posts in the given niche.
 * Filters by engagement (reactions + comments) and returns the top N.
 */
export async function scrapeNichePosts({ industry, audience, limit = 20, onProgress }) {
  const c = getClient();

  if (!c) {
    // Fallback path for demo without live Apify token
    if (onProgress) {
      onProgress({ log: "apify: APIFY_TOKEN not set — returning seeded demo data", demo: true });
    }
    await new Promise(r => setTimeout(r, 800));
    return DEMO_SCRAPED_POSTS.slice(0, limit);
  }

  const query = buildSearchQuery({ industry, audience });
  if (onProgress) onProgress({ log: `apify: dispatching ${SEARCH_ACTOR} · query="${query}"` });

  // Run the search actor. The harvestapi actor accepts keywords and returns posts.
  // See: https://apify.com/harvestapi/linkedin-post-search
  const run = await c.actor(SEARCH_ACTOR).call(
    {
      keywords: [query],
      maxResults: limit * 3, // over-fetch so we can filter by engagement
      sortBy: "relevance",
    },
    { waitSecs: 180 },
  );

  if (onProgress) onProgress({ log: `apify: run ${run.id} finished · status=${run.status}` });

  const { items } = await c.dataset(run.defaultDatasetId).listItems({ limit: limit * 3 });
  if (onProgress) onProgress({ log: `apify: fetched ${items.length} raw posts` });

  // Normalise + filter by engagement
  const normalised = items.map(normalisePost).filter(p => p.content && p.hook);

  // Sort by total engagement (likes + comments weighted higher than shares)
  normalised.sort((a, b) => {
    const scoreA = (a.likes || 0) + (a.comments || 0) * 3 + (a.shares || 0) * 5;
    const scoreB = (b.likes || 0) + (b.comments || 0) * 3 + (b.shares || 0) * 5;
    return scoreB - scoreA;
  });

  const top = normalised.slice(0, limit);
  if (onProgress) {
    onProgress({
      log: `apify: top_${limit} selected · median_engagement=${
        top[Math.floor(top.length / 2)]?.likes || 0
      } likes`,
    });
  }

  return top;
}

/**
 * Get all comments for a specific post.
 * (Used by the URL-paste mode if you extend the product later.)
 */
export async function scrapePostComments(postUrl, onProgress) {
  const c = getClient();
  if (!c) {
    if (onProgress) onProgress({ log: "apify: no token, skipping comment scrape", demo: true });
    return [];
  }

  if (onProgress) onProgress({ log: `apify: scraping comments for ${postUrl}` });
  const run = await c
    .actor("apimaestro~linkedin-post-comments-replies-engagements-scraper-no-cookies")
    .call({ postUrls: [postUrl] }, { waitSecs: 120 });
  const { items } = await c.dataset(run.defaultDatasetId).listItems();
  return items;
}
