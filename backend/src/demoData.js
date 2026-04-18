// backend/src/demoData.js
// Seeded fallback data — used when API keys are missing so the
// hackathon demo never breaks. Matches the structure of real API output.

export const DEMO_SCRAPED_POSTS = [
  { post_id: "demo-1", author: { name: "Jaspar Carmichael-Jack", title: "Founder @ Artisan", followers: 48200 }, content: "I raised $12M and then fired myself.\n\nLast Tuesday I walked into our all-hands and stepped down as CEO.\n\nMy cofounder is 23. He's a better operator than I'll ever be.\n\nHere's what 18 months as founder-CEO taught me:\n\n→ Raising money is the easy part. Deploying it without ego is the hard part.\n→ The thing you're best at in month 1 is not the thing the company needs in month 12.\n→ Your title is not your job. Your job is whatever makes the company win.\n\nRevenue is up 4x since the change.", hook: "I raised $12M and then fired myself.", likes: 14823, comments: 892, shares: 1247, engagement_rate: 8.4 },
  { post_id: "demo-2", author: { name: "Amanda Gartrell", title: "Founder @ Gong", followers: 62000 }, content: "We made $100M and I still think we got lucky.\n\nEvery time I tell this story publicly, founders DM me saying 'thank you, I needed that.'\n\nThree things I'd do differently:\n→ Hire slower, fire faster, especially at the VP level.\n→ Say no to enterprise for 12 months longer than you think.\n→ Your GTM motion is your company. Not your product.", hook: "We made $100M and I still think we got lucky.", likes: 9120, comments: 612, shares: 820, engagement_rate: 6.1 },
  { post_id: "demo-3", author: { name: "Zach Pogrob", title: "Founder @ Superhuman", followers: 54000 }, content: "Our worst month in 5 years taught me more than our best.\n\nIn Q2 2024 we lost 4 of our top 10 customers.\n\nHere's what we learned…", hook: "Our worst month in 5 years taught me more than our best.", likes: 11402, comments: 733, shares: 960, engagement_rate: 7.3 },
  { post_id: "demo-4", author: { name: "Claire Vo", title: "Founder @ Lattice", followers: 39500 }, content: "The 3 questions every CFO asks us on the first call.\n\n1. What do you replace? (Answer this or lose the deal.)\n2. What's the implementation cost in headcount? (They care more than you think.)\n3. Who's the exec sponsor on your side? (They buy people, not tools.)", hook: "The 3 questions every CFO asks us on the first call.", likes: 8412, comments: 401, shares: 620, engagement_rate: 5.8 },
  { post_id: "demo-5", author: { name: "Marcus Tomlin", title: "Founder @ Ramp", followers: 71200 }, content: "We almost shipped a feature that would have killed us.\n\nTwo weeks before launch, our head of research pulled me aside…", hook: "We almost shipped a feature that would have killed us.", likes: 10021, comments: 584, shares: 740, engagement_rate: 6.7 },
  { post_id: "demo-6", author: { name: "Priya Kapoor", title: "Founder @ Pave", followers: 42000 }, content: "If I were starting a SaaS company today, I'd do these 4 things differently.\n\n1. Pick a market where the budget already exists.\n2. Price 30% higher than you think.\n3. Hire one great designer before two engineers.\n4. Content is your pipeline, not your marketing.", hook: "If I were starting a SaaS company today, I'd do these 4 things differently.", likes: 12988, comments: 811, shares: 1100, engagement_rate: 7.9 },
  { post_id: "demo-7", author: { name: "Dev Sharma", title: "Founder @ Mercury", followers: 36000 }, content: "Our biggest customer churned last month. Here's what we learned.\n\nThey left because we were 'too easy to use.'\n\nThat sounds like a joke. It wasn't.", hook: "Our biggest customer churned last month. Here's what we learned.", likes: 7820, comments: 429, shares: 510, engagement_rate: 5.4 },
  { post_id: "demo-8", author: { name: "Leah Marcus", title: "Founder @ Vanta", followers: 58000 }, content: "I used to think product-market fit was a moment. It's a muscle.\n\nYou lose it by stopping the work that got you there.", hook: "I used to think product-market fit was a moment. It's a muscle.", likes: 9200, comments: 498, shares: 680, engagement_rate: 6.2 },
];

export const DEMO_PATTERNS = {
  hooks: [
    { name: "Counter-Intuitive Confession", frequency: 32, example: "I raised $12M and then fired myself.", template: "[Peak success signal] and then [peak failure / inversion].", why: "Violates the founder narrative. Brain can't categorize it → keeps reading." },
    { name: "Insider List",                 frequency: 24, example: "The 3 questions every CFO asks us on the first call.", template: "The [number] [questions / mistakes / signs] every [ICP role] [does something].", why: "Promises condensed operator knowledge. Low perceived effort, high perceived payoff." },
    { name: "Near-Miss Story",              frequency: 18, example: "We almost shipped a feature that would have killed us.", template: "We almost [catastrophic action] that would have [outcome].", why: "Dramatic tension + survivor's insight. Reader gets to feel smart vicariously." },
    { name: "Humble Authority",             frequency: 14, example: "We made $100M and I still think we got lucky.", template: "We [big achievement] and I still [vulnerable admission].", why: "Success without arrogance. Triggers respect + amplification from peers." },
    { name: "The Reframe",                  frequency: 12, example: "I used to think PMF was a moment. It's a muscle.", template: "I used to think [common belief]. It's actually [new frame].", why: "Cognitive gift. Reader leaves with a mental model they didn't have 10 seconds ago." },
  ],
  triggers: [
    { type: "Comments", top: "Personal resonance", pct: 41, insight: "Comments cluster around 'I needed to hear this today.' People comment when a post validates a private thought." },
    { type: "Comments", top: "Disagreement",       pct: 22, insight: "Controlled controversy. A clear opinion > a balanced take. Polarization in comments drives algorithmic reach." },
    { type: "Shares",   top: "Quotable line",      pct: 38, insight: "Every viral post has one line ≤ 14 words that stands alone. That line is what gets screenshotted." },
    { type: "Shares",   top: "Social proof",       pct: 26, insight: "Proof points (revenue, users, quantified outcome) are the license-to-share. Without a number, people don't forward." },
  ],
  topics: [
    { topic: "Founder identity & role evolution", performance: 1.8, frequency: "High", why: "Every founder in your audience is quietly worried about this. You're giving them permission." },
    { topic: "Counter-intuitive hiring calls",    performance: 2.1, frequency: "Medium", why: "Your ICP (CFO persona) hires all day. Stories about hiring decisions get saved and forwarded internally." },
    { topic: "Pricing & packaging experiments",   performance: 1.6, frequency: "Low-Medium", why: "Underused topic. Strong differentiation if you can show numbers. High signal to finance buyers." },
  ],
  cadence: {
    best_day: "Tuesday / Wednesday",
    best_window: "7:30–8:45 AM PT",
    frequency: "3× per week, with one long-form post on Tuesday",
    early_stage: "When they were <10K followers, successful founders posted 4–5× per week and replied to every comment in the first 2 hours.",
  },
};

export const DEMO_PLAYBOOK = {
  hook_formulas: [
    { formula: "Counter-Intuitive Confession", template: "[Peak success signal] and then [peak failure / inversion].", your_example: "We hit $10M ARR and then killed our #1 feature." },
    { formula: "Insider List",                 template: "The [N] [questions / signs] every [CFO] [does something].", your_example: "The 4 questions every CFO asks before signing off on a new SaaS tool." },
    { formula: "Near-Miss Story",              template: "We almost [catastrophic action] that would have [outcome].", your_example: "We almost launched without a usage-based tier. It would have cost us 3 of our top 5 customers." },
    { formula: "Humble Authority",             template: "We [big achievement] and I still [vulnerable admission].", your_example: "We've onboarded 200 finance teams and I still can't predict which will churn." },
    { formula: "The Reframe",                  template: "I used to think [common belief]. It's actually [new frame].", your_example: "I used to think CFOs wanted dashboards. They actually want answers." },
  ],
  topics_to_own: [
    { rank: 1, topic: "The CFO's unspoken anxieties",       angle: "You sell to CFOs. Nobody is writing about what actually keeps them up at night. Own this lane in 90 days." },
    { rank: 2, topic: "PLG + finance buyer contradictions", angle: "PLG is usually anti-CFO. You're building for both. Write the manifesto. Nobody else can." },
    { rank: 3, topic: "Killing features (not shipping them)", angle: "Counter-cultural in SaaS. You have a story to tell. Pairs perfectly with the Near-Miss Story hook." },
  ],
  weeks: [
    {
      week: 1, theme: "Identity & arrival",
      goal: "Introduce yourself as a founder with a point of view, not a company with a product.",
      posts: [
        { day: "Tue", hook: "Counter-Intuitive Confession", title: "We hit $10M ARR and then killed our #1 feature.", why: "High-stakes opener. Establishes you as a founder who makes hard calls." },
        { day: "Wed", hook: "The Reframe", title: "I used to think CFOs wanted dashboards. They actually want answers.", why: "Plants your product thesis without pitching the product." },
        { day: "Fri", hook: "Insider List", title: "The 4 questions every CFO asks before signing off on a new SaaS tool.", why: "Pure value. Gets saved. Signals you understand your buyer." },
      ],
    },
    {
      week: 2, theme: "Credentials & proof",
      goal: "Show you've earned the right to an opinion. Lean on numbers.",
      posts: [
        { day: "Tue", hook: "Humble Authority", title: "We've onboarded 200 finance teams and I still can't predict which will churn.", why: "Scale + honesty. The combo makes people lean in." },
        { day: "Wed", hook: "Near-Miss Story", title: "We almost launched without usage-based pricing. It would have cost us 3 top customers.", why: "Shows judgment and learning. CFOs love this exact structure." },
        { day: "Fri", hook: "Insider List", title: "5 metrics I track weekly that aren't in our investor updates.", why: "Operator-to-operator content. High save rate." },
      ],
    },
    {
      week: 3, theme: "Point of view",
      goal: "Take a stance. Controlled polarization drives comment velocity.",
      posts: [
        { day: "Tue", hook: "The Reframe", title: "Most CFO tools are dashboards pretending to be answers. We built the opposite.", why: "Opinion post. Will get disagreement in comments. That's the fuel." },
        { day: "Wed", hook: "Counter-Intuitive Confession", title: "We raised a Series A and said no to 4 of the 6 features investors wanted.", why: "Founder identity post. Builds a loyal segment of peers." },
        { day: "Fri", hook: "Insider List", title: "3 signs your finance stack is costing you more than it saves.", why: "Problem-aware content. Lines up with your inbound funnel." },
      ],
    },
    {
      week: 4, theme: "Lean into the audience",
      goal: "Comment-driven posts. You now have enough signal to know what they want.",
      posts: [
        { day: "Tue", hook: "Near-Miss Story", title: "A customer almost churned last quarter. Here's the one question that saved it.", why: "Story mode. Highly quotable close." },
        { day: "Wed", hook: "Humble Authority", title: "We've been profitable for 18 months. Here's what I wish I'd known.", why: "Establishes you as a peer to other successful founders." },
        { day: "Fri", hook: "The Reframe", title: "I used to think content was a marketing channel. It's a recruiting channel.", why: "Meta close. Pivots the reader to think of you as a company to join / partner with." },
      ],
    },
  ],
};
