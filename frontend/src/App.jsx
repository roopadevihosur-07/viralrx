// frontend/src/App.jsx
import React, { useEffect, useState } from "react";
import {
  ArrowLeft, ArrowRight, BookOpen, Beaker, Brain, Calendar,
  Check, Compass, Copy, Download, Flame, Heart, MessageCircle,
  Pencil, Repeat2, Rocket, Search, Sparkles, Target,
} from "lucide-react";

import { usePipeline } from "./usePipeline.js";
import { Stepper, Nav, Footer, Terminal } from "./components.jsx";

export default function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [step, setStep]           = useState(1);
  const [industry, setIndustry]   = useState("B2B SaaS — Finance / CFO tools");
  const [audience, setAudience]   = useState("CFOs and finance leaders at Series A–C companies");
  const [valueProp, setValueProp] = useState("The operating system for modern finance teams. We replace 4 legacy tools with one workflow-native platform.");
  const [stageInput, setStageInput] = useState("Pre-launch / just raised seed");

  const [analysisTab, setAnalysisTab] = useState("hooks");
  const [playbookTab, setPlaybookTab] = useState("formulas");
  const [copied, setCopied]           = useState("");

  const pipeline = usePipeline();
  const { run, reset, running, stage, progress, logs, posts, patterns, playbook, error, done } = pipeline;

  useEffect(() => {
    if (done && playbook && step < 4) setStep(4);
  }, [done, playbook, step]);

  const start = () => {
    const profile = { industry, audience, valueProp, stage: stageInput };
    setStep(2);
    run(profile);
  };

  const resetAll = () => { reset(); setStep(1); };

  const copy = (text, key) => {
    navigator.clipboard?.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(""), 1500);
  };

  if (showLanding) {
    return <Landing onLaunch={() => setShowLanding(false)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 text-[#1D1D1F]">
      <Nav />
      <Stepper step={step} pipelineStage={stage} />

      {step === 1 && (
        <Step1Input
          industry={industry} setIndustry={setIndustry}
          audience={audience} setAudience={setAudience}
          valueProp={valueProp} setValueProp={setValueProp}
          stageInput={stageInput} setStageInput={setStageInput}
          onStart={start}
        />
      )}

      {step === 2 && running && (
        <Step2Running
          industry={industry} audience={audience}
          stage={stage} progress={progress} logs={logs} posts={posts}
          onSkipToPatterns={() => setStep(3)}
          patternsReady={!!patterns}
        />
      )}

      {step === 2 && !running && patterns && (
        <Step3Patterns
          patterns={patterns}
          activeTab={analysisTab} setActiveTab={setAnalysisTab}
          onNext={() => setStep(4)}
          playbookReady={!!playbook}
        />
      )}

      {step === 3 && patterns && (
        <Step3Patterns
          patterns={patterns}
          activeTab={analysisTab} setActiveTab={setAnalysisTab}
          onNext={() => setStep(4)}
          playbookReady={!!playbook}
        />
      )}

      {step === 4 && playbook && (
        <Step4Playbook
          playbook={playbook}
          profile={{ industry, audience, valueProp, stage: stageInput }}
          activeTab={playbookTab} setActiveTab={setPlaybookTab}
          copied={copied} onCopy={copy}
          onReset={resetAll}
        />
      )}

      {error && (
        <div className="max-w-[900px] mx-auto px-6 py-10">
          <div className="glass rounded-2xl p-6 border border-red-200/60">
            <div className="font-ui text-sm font-semibold text-red-600 mb-1">Something broke:</div>
            <div className="font-mono text-xs text-red-500/80">{error}</div>
            <button onClick={resetAll} className="mt-4 text-xs font-ui text-[#6E6E73] underline hover:text-[#FF5D36] transition">Start over</button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
//  STEP 1 — Founder profile input
// ═════════════════════════════════════════════════════════════

function Step1Input({ industry, setIndustry, audience, setAudience, valueProp, setValueProp, stageInput, setStageInput, onStart }) {
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 pt-12 pb-24 relative">

        {/* Hero */}
        <div className="flex items-center gap-3 mb-10 font-mono text-[10px] uppercase tracking-[0.22em] text-[#8E8E93]">
          <div className="h-px w-10 bg-[#8E8E93]/40" />
          <span>Step 01 · Industry + Stage Input</span>
          <div className="h-px w-10 bg-[#8E8E93]/40" />
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-end mb-14">
          <div className="lg:col-span-7">
            <h1 className="font-display text-[58px] leading-[0.95] tracking-[-0.02em] font-light text-[#1D1D1F]">
              Tell us who <span className="italic font-normal">you are</span>.
              <br />We'll tell you exactly <br />
              <span className="text-[#FF5D36] italic font-normal">what to write.</span>
            </h1>
            <p className="font-ui text-lg text-[#6E6E73] mt-7 max-w-xl leading-relaxed">
              Minds AI builds a founder content profile from your inputs. Then Apify scrapes the posts that are already winning with your exact audience. Then you get a personalised 4-week playbook.
            </p>
          </div>
          <div className="lg:col-span-5 font-ui text-sm">
            <div className="glass rounded-2xl p-5">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#8E8E93] mb-2">What you walk away with</div>
              <div className="text-[#1D1D1F] leading-relaxed">5 proven hook formulas with your examples filled in · 3 content topics you should own · your first 4 weeks of posts, day by day</div>
            </div>
          </div>
        </div>

        {/* Form card */}
        <div className="glass rounded-3xl overflow-hidden shadow-2xl shadow-black/8">
          <div className="px-8 py-5 border-b border-white/20 glass-dark flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Compass className="w-4 h-4 text-[#FF5D36]" />
              <span className="font-mono text-xs uppercase tracking-widest text-white/80">Founder Content Profile</span>
            </div>
            <div className="font-mono text-[10px] text-white/40 uppercase tracking-widest">Powered by Minds AI</div>
          </div>

          <div className="p-8 grid md:grid-cols-2 gap-8">
            <Field label="Industry / niche">
              <input value={industry} onChange={e => setIndustry(e.target.value)} placeholder="e.g. B2B SaaS — Finance / CFO tools" className="glass-input" />
            </Field>
            <Field label="Stage">
              <select value={stageInput} onChange={e => setStageInput(e.target.value)} className="glass-input">
                <option>Pre-launch / just raised seed</option>
                <option>Launching in the next 90 days</option>
                <option>Seed · Series A</option>
                <option>Series A · Series B</option>
                <option>Later-stage / scaling</option>
              </select>
            </Field>
            <div className="md:col-span-2">
              <Field label="Target audience">
                <input value={audience} onChange={e => setAudience(e.target.value)} placeholder="e.g. CFOs and finance leaders at Series A–C companies" className="glass-input" />
              </Field>
            </div>
            <div className="md:col-span-2">
              <Field label="Your value proposition">
                <textarea value={valueProp} onChange={e => setValueProp(e.target.value)} rows={3} placeholder="What do you do? Who is it for? What's the wedge?" className="glass-input resize-none leading-relaxed" />
              </Field>
            </div>
          </div>

          <div className="px-8 pb-8">
            <button
              onClick={onStart}
              className="w-full glass-accent text-white py-4 rounded-2xl font-ui text-sm font-semibold tracking-wide flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-[#FF5D36]/30 transition-all duration-200 group"
            >
              <Sparkles className="w-4 h-4" />
              Build my founder content profile &amp; start scraping
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <div className="mt-3 flex items-center gap-2 font-mono text-[10px] text-[#8E8E93] uppercase tracking-widest justify-center flex-wrap">
              <span>~40 seconds</span>
              <span className="text-[#FF5D36]">●</span>
              <span>scrapes 940+ posts</span>
              <span className="text-[#FF5D36]">●</span>
              <span>returns 4 weeks of content</span>
            </div>
          </div>
        </div>

        {/* Feature tiles */}
        <div className="mt-14 grid md:grid-cols-4 gap-4 font-ui text-sm">
          {[
            { icon: Compass,  n: "01", title: "Industry + stage input",     desc: "You enter industry, audience, value-prop. Minds AI builds a founder content profile." },
            { icon: Search,   n: "02", title: "Apify scrapes winners",      desc: "LinkedIn posts from established founders in your exact niche — filtered by engagement rate, not follower count." },
            { icon: Brain,    n: "03", title: "Minds AI finds the pattern", desc: "Across the top 20 posts: repeated hooks, emotional triggers, winning topics, cadence that worked early on." },
            { icon: BookOpen, n: "04", title: "Personalised playbook",      desc: "5 hook formulas with examples · 3 topics to own · your first 4 weeks of posts, structured and ready." },
          ].map((f, i) => (
            <div key={i} className="glass rounded-2xl p-5 hover:shadow-lg transition-all duration-200">
              <div className="flex items-center justify-between mb-3">
                <f.icon className="w-4 h-4 text-[#FF5D36]" />
                <span className="font-mono text-[10px] text-[#AEAEB2]">{f.n}</span>
              </div>
              <div className="font-semibold text-[#1D1D1F] mb-1">{f.title}</div>
              <div className="text-[#6E6E73] text-xs leading-relaxed">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="font-mono text-[10px] uppercase tracking-widest text-[#8E8E93] block mb-2">{label}</label>
      {children}
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
//  STEP 2 — Pipeline running
// ═════════════════════════════════════════════════════════════

function Step2Running({ industry, audience, stage, progress, logs, posts, onSkipToPatterns, patternsReady }) {
  const label = (
    stage === "profile"  ? "Compiling founder content profile…" :
    stage === "scrape"   ? "Reading every high-engagement post in your niche…" :
    stage === "patterns" ? "Reading posts through clone audiences…" :
    stage === "playbook" ? "Synthesizing your personalised playbook…" :
    "Starting pipeline…"
  );

  return (
    <section className="max-w-[1000px] mx-auto px-6 py-14 fade-in">
      <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8E8E93] mb-4">
        Step 02 · Apify + Minds AI · running
      </div>
      <h2 className="font-display text-5xl font-light tracking-tight mb-10 leading-[1.02] text-[#1D1D1F]">
        Reading every high-engagement post from founders in <span className="italic text-[#FF5D36]">your exact niche</span>.
      </h2>

      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <InfoTile label="Niche query" value={industry} />
        <InfoTile label="Filter" value="Engagement rate > 4%" sub="(not follower count)" />
        <InfoTile label="Target audience clone" value={audience.slice(0, 48) + (audience.length > 48 ? "…" : "")} />
      </div>

      {/* Progress */}
      <div className="glass rounded-2xl p-5 mb-6">
        <div className="relative h-1.5 bg-black/[0.06] rounded-full overflow-hidden mb-4">
          <div className="absolute inset-y-0 left-0 bg-[#FF5D36] rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
          <div className="absolute inset-y-0 left-0 shimmer rounded-full" style={{ width: `${progress}%` }} />
        </div>
        <div className="flex items-center justify-between font-mono text-xs">
          <div className="flex items-center gap-2 text-[#6E6E73]">
            <div className="w-2 h-2 rounded-full bg-[#FF5D36] pulse-dot" />
            <span>{label}</span>
          </div>
          <span className="text-[#AEAEB2]">{Math.round(progress)}%</span>
        </div>
      </div>

      <Terminal logs={logs} running />

      {posts && posts.length > 0 && (
        <div className="mt-10 fade-in">
          <div className="font-mono text-[10px] uppercase tracking-widest text-[#8E8E93] mb-3">
            Live preview · top posts arriving ({posts.length} of 20)
          </div>
          <div className="space-y-2">
            {posts.slice(0, 8).map((p, i) => (
              <div key={i} className="glass rounded-xl p-3 flex items-center gap-3 fade-in hover:shadow-md transition-all">
                <div className="w-8 h-8 rounded-full bg-[#FF5D36]/10 flex items-center justify-center font-ui text-[11px] font-bold text-[#FF5D36] shrink-0">
                  {(p.author?.name || "??").split(" ").map(w => w[0]).join("").slice(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-ui text-xs text-[#6E6E73]">{p.author?.name} · {p.author?.title}</div>
                  <div className="font-ui text-sm text-[#1D1D1F] truncate">"{p.hook}"</div>
                </div>
                <div className="font-mono text-[10px] text-[#FF5D36] shrink-0 glass-subtle px-2 py-0.5 rounded-full">
                  {p.engagement_rate ? `${p.engagement_rate.toFixed(1)}% eng.` : `${p.likes || 0} likes`}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {patternsReady && (
        <div className="mt-10 text-center fade-in">
          <button onClick={onSkipToPatterns} className="glass-accent text-white px-6 py-3 rounded-full font-ui text-sm font-semibold inline-flex items-center gap-2 hover:shadow-xl hover:shadow-[#FF5D36]/30 transition-all">
            Patterns are ready — view analysis <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
}

function InfoTile({ label, value, sub }) {
  return (
    <div className="glass rounded-2xl p-4">
      <div className="font-mono text-[10px] uppercase tracking-widest text-[#8E8E93] mb-1">{label}</div>
      <div className="font-ui text-sm font-semibold text-[#1D1D1F] leading-tight">{value}</div>
      {sub && <div className="font-ui text-[11px] text-[#AEAEB2] mt-0.5">{sub}</div>}
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
//  STEP 3 — Minds AI pattern recognition
// ═════════════════════════════════════════════════════════════

function Step3Patterns({ patterns, activeTab, setActiveTab, onNext, playbookReady }) {
  return (
    <section className="max-w-[1200px] mx-auto px-6 py-10 slide-up">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8E8E93] mb-2">
            Step 03 · Minds AI · Pattern Recognition
          </div>
          <h2 className="font-display text-4xl font-light tracking-tight leading-tight text-[#1D1D1F]">
            Here's <span className="italic text-[#FF5D36]">why</span> the top posts in your niche worked.
          </h2>
          <p className="font-ui text-sm text-[#6E6E73] mt-2">
            Analysed across the top 20 posts · clone audiences reacted in parallel
          </p>
        </div>
        <button
          disabled={!playbookReady}
          onClick={onNext}
          className="glass-accent text-white px-5 py-3 rounded-full font-ui text-sm font-semibold flex items-center gap-2 hover:shadow-xl hover:shadow-[#FF5D36]/30 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {playbookReady ? <>See my playbook <ArrowRight className="w-4 h-4" /></> : "Playbook generating…"}
        </button>
      </div>

      <TabStrip
        tabs={[
          { k: "hooks",    label: "Hook structures",    icon: Flame },
          { k: "triggers", label: "Emotional triggers", icon: Heart },
          { k: "topics",   label: "Winning topics",     icon: Target },
          { k: "cadence",  label: "Cadence",            icon: Calendar },
        ]}
        active={activeTab}
        onChange={setActiveTab}
      />

      <div className="glass-dark rounded-2xl p-5 mb-6 flex items-center gap-3">
        <div className="font-mono text-[10px] uppercase tracking-widest text-[#FF5D36]">Q</div>
        <div className="font-display text-xl italic text-white/90">
          {activeTab === "hooks"    && "What hook structures repeat?"}
          {activeTab === "triggers" && "What emotional triggers drove comments vs shares?"}
          {activeTab === "topics"   && "What topics consistently outperform?"}
          {activeTab === "cadence"  && "What posting cadence did successful founders use early on?"}
        </div>
      </div>

      {activeTab === "hooks"    && <HooksPanel hooks={patterns.hooks || []} />}
      {activeTab === "triggers" && <TriggersPanel triggers={patterns.triggers || []} />}
      {activeTab === "topics"   && <TopicsPanel topics={patterns.topics || []} />}
      {activeTab === "cadence"  && <CadencePanel cadence={patterns.cadence || {}} />}
    </section>
  );
}

function HooksPanel({ hooks }) {
  return (
    <div className="grid md:grid-cols-2 gap-4 fade-in">
      {hooks.map((h, i) => (
        <div key={i} className="glass rounded-2xl p-5 hover:shadow-lg transition-all duration-200">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div className="flex items-center gap-3">
              <div className="font-mono text-[10px] text-[#AEAEB2]">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="font-display text-xl font-medium text-[#1D1D1F]">{h.name}</h3>
            </div>
            <div className="font-mono text-xs font-bold text-[#FF5D36] glass-subtle px-2 py-0.5 rounded-full shrink-0">{h.frequency}%</div>
          </div>
          <div className="h-1 bg-black/[0.06] rounded-full overflow-hidden mb-3">
            <div className="h-full bg-[#FF5D36] rounded-full" style={{ width: `${Math.min(100, h.frequency * 3)}%` }} />
          </div>
          <div className="glass-subtle rounded-xl p-3 mb-3">
            <div className="font-mono text-[9px] uppercase tracking-widest text-[#8E8E93] mb-1">Example</div>
            <div className="font-display italic text-[15px] text-[#1D1D1F]">"{h.example}"</div>
          </div>
          <div className="font-mono text-[11px] text-[#6E6E73] mb-2">
            <span className="text-[#FF5D36]">template:</span> {h.template}
          </div>
          <p className="font-ui text-xs text-[#6E6E73] leading-relaxed">{h.why}</p>
        </div>
      ))}
    </div>
  );
}

function TriggersPanel({ triggers }) {
  return (
    <div className="grid md:grid-cols-2 gap-4 fade-in">
      {["Comments", "Shares"].map(type => (
        <div key={type} className="space-y-3">
          <div className="font-mono text-[10px] uppercase tracking-widest text-[#8E8E93] flex items-center gap-2">
            {type === "Comments" ? <MessageCircle className="w-3 h-3" /> : <Repeat2 className="w-3 h-3" />}
            What drives {type.toLowerCase()}
          </div>
          {triggers.filter(t => t.type === type).map((t, i) => (
            <div key={i} className="glass rounded-2xl p-5 hover:shadow-md transition-all">
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="font-display text-lg font-medium text-[#1D1D1F]">{t.top}</h3>
                <div className="font-mono text-xs font-bold text-[#FF5D36] glass-subtle px-2 py-0.5 rounded-full shrink-0">{t.pct}%</div>
              </div>
              <p className="font-ui text-sm text-[#6E6E73] leading-relaxed">{t.insight}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function TopicsPanel({ topics }) {
  return (
    <div className="space-y-3 fade-in">
      {topics.map((t, i) => (
        <div key={i} className="glass rounded-2xl p-5 flex items-start gap-5 hover:shadow-lg transition-all duration-200">
          <div className="font-display text-5xl font-light text-[#FF5D36] leading-none w-16 shrink-0">{t.performance}×</div>
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h3 className="font-display text-xl font-medium text-[#1D1D1F]">{t.topic}</h3>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#8E8E93] glass-subtle px-2 py-0.5 rounded-full">
                saturation: {t.frequency}
              </span>
            </div>
            <p className="font-ui text-sm text-[#6E6E73] mt-2 leading-relaxed">{t.why}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function CadencePanel({ cadence }) {
  return (
    <div className="grid md:grid-cols-2 gap-4 fade-in">
      <InfoTile label="Best day" value={cadence.best_day || "—"} />
      <InfoTile label="Best window" value={cadence.best_window || "—"} />
      <div className="glass rounded-2xl p-5 md:col-span-2">
        <div className="font-mono text-[10px] uppercase tracking-widest text-[#8E8E93]">Frequency</div>
        <div className="font-display text-xl mt-1 text-[#1D1D1F]">{cadence.frequency || "—"}</div>
      </div>
      <div className="glass-dark rounded-2xl p-5 md:col-span-2">
        <div className="font-mono text-[10px] uppercase tracking-widest text-[#FF5D36]">Early-stage insight (under 10K followers)</div>
        <p className="font-ui text-sm text-white/80 mt-2 leading-relaxed">{cadence.early_stage || "—"}</p>
      </div>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
//  STEP 4 — Personalised playbook
// ═════════════════════════════════════════════════════════════

function Step4Playbook({ playbook, profile, activeTab, setActiveTab, copied, onCopy, onReset }) {
  return (
    <section className="max-w-[1200px] mx-auto px-6 py-10 slide-up">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8E8E93] mb-2">
            Step 04 · Personalised Playbook
          </div>
          <h2 className="font-display text-4xl font-light tracking-tight text-[#1D1D1F]">
            Not generic advice.
            <br /><span className="italic text-[#FF5D36]">Your</span> playbook.
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={onReset} className="font-ui text-xs px-4 py-2 glass rounded-full flex items-center gap-1.5 hover:shadow-md transition-all text-[#6E6E73] hover:text-[#1D1D1F]">
            <ArrowLeft className="w-3 h-3" /> New founder profile
          </button>
          <button className="font-ui text-xs px-4 py-2 glass-dark text-white rounded-full flex items-center gap-1.5 hover:shadow-lg transition-all">
            <Download className="w-3 h-3" /> Export PDF
          </button>
        </div>
      </div>

      {/* Profile bar */}
      <div className="glass-dark rounded-2xl p-5 mb-8 grid md:grid-cols-3 gap-5">
        <ProfileRow label="Industry" value={profile.industry} />
        <ProfileRow label="Audience" value={profile.audience} />
        <ProfileRow label="Stage"    value={profile.stage} />
      </div>

      <TabStrip
        tabs={[
          { k: "formulas", label: "5 hook formulas", icon: Beaker },
          { k: "topics",   label: "3 topics to own", icon: Target },
          { k: "calendar", label: "4-week calendar", icon: Calendar },
          { k: "gtm",      label: "GTM plan",        icon: Rocket },
        ]}
        active={activeTab}
        onChange={setActiveTab}
      />

      {activeTab === "formulas" && <FormulasTab formulas={playbook.hook_formulas || []} copied={copied} onCopy={onCopy} />}
      {activeTab === "topics"   && <TopicsToOwnTab topics={playbook.topics_to_own || []} />}
      {activeTab === "calendar" && <CalendarTab weeks={playbook.weeks || []} copied={copied} onCopy={onCopy} />}
      {activeTab === "gtm"      && <GtmTab gtm={playbook.gtm_plan} profile={profile} copied={copied} onCopy={onCopy} />}
    </section>
  );
}

function ProfileRow({ label, value }) {
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-widest text-white/40 mb-1">{label}</div>
      <div className="font-ui text-sm text-white/90">{value}</div>
    </div>
  );
}

function FormulasTab({ formulas, copied, onCopy }) {
  return (
    <div className="space-y-3 fade-in">
      {formulas.map((f, i) => {
        const key = `formula-${i}`;
        return (
          <div key={i} className="glass rounded-2xl p-5 hover:shadow-lg transition-all duration-200">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="font-mono text-[10px] text-[#AEAEB2]">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="font-display text-xl font-medium text-[#1D1D1F]">{f.formula}</h3>
              </div>
              <button onClick={() => onCopy(f.your_example, key)} className="font-mono text-[10px] uppercase tracking-widest text-[#8E8E93] hover:text-[#FF5D36] flex items-center gap-1 transition glass-subtle px-2.5 py-1 rounded-full">
                {copied === key ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                {copied === key ? "copied" : "copy"}
              </button>
            </div>
            <div className="font-mono text-[11px] text-[#6E6E73] mb-3">
              <span className="text-[#FF5D36]">template:</span> {f.template}
            </div>
            <div className="glass-subtle rounded-xl border-l-2 border-[#FF5D36] pl-4 py-3">
              <div className="font-mono text-[9px] uppercase tracking-widest text-[#8E8E93] mb-1">Your example</div>
              <div className="font-display italic text-lg text-[#1D1D1F]">"{f.your_example}"</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TopicsToOwnTab({ topics }) {
  return (
    <div className="space-y-4 fade-in">
      {topics.map((t, i) => (
        <div key={i} className="glass rounded-2xl p-6 flex items-start gap-5 hover:shadow-lg transition-all duration-200">
          <div className="font-display text-6xl font-light text-[#FF5D36]/25 leading-none shrink-0">#{t.rank}</div>
          <div className="flex-1">
            <h3 className="font-display text-2xl font-medium text-[#1D1D1F]">{t.topic}</h3>
            <p className="font-ui text-sm text-[#6E6E73] mt-2 leading-relaxed">{t.angle}</p>
          </div>
        </div>
      ))}
      <div className="glass-subtle rounded-2xl p-5 font-ui text-sm text-[#6E6E73] leading-relaxed">
        <span className="font-semibold text-[#1D1D1F]">Why these three:</span> Minds AI ran your value-prop against the top-performing topics in your niche and picked the ones with the highest <span className="italic">differentiation × demand</span> score.
      </div>
    </div>
  );
}

function CalendarTab({ weeks, copied, onCopy }) {
  return (
    <div className="space-y-5 fade-in">
      {weeks.map((w, i) => (
        <div key={i} className="glass rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-200">
          <div className="glass-dark px-5 py-3.5 flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-3">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#FF5D36]">Week {w.week}</div>
              <div className="font-display text-lg italic text-white/90">{w.theme}</div>
            </div>
            <div className="font-ui text-xs text-white/50 hidden md:block">{w.goal}</div>
          </div>
          <div className="divide-y divide-white/20">
            {(w.posts || []).map((p, j) => {
              const key = `post-${i}-${j}`;
              return (
                <div key={j} className="p-5 flex items-start gap-4 hover:bg-white/20 transition-colors">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#FF5D36] w-10 shrink-0 pt-1">{p.day}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-2">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#8E8E93] glass-subtle px-2 py-0.5 rounded-full">{p.hook}</span>
                    </div>
                    <div className="font-display text-lg leading-tight text-[#1D1D1F]">"{p.title}"</div>
                    <div className="font-ui text-xs text-[#6E6E73] mt-2 leading-relaxed">
                      <span className="text-[#FF5D36]">why:</span> {p.why}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button onClick={() => onCopy(p.title, key)} className="p-2 text-[#AEAEB2] hover:text-[#FF5D36] transition glass-subtle rounded-lg" title="Copy">
                      {copied === key ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                    <button className="p-2 text-[#AEAEB2] hover:text-[#FF5D36] transition glass-subtle rounded-lg" title="Expand to full draft">
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
//  STEP 4 — GTM plan (dynamic, AI-generated)
// ═════════════════════════════════════════════════════════════

function GtmTab({ gtm, profile, copied, onCopy }) {
  if (!gtm) {
    return (
      <div className="flex items-center justify-center py-20 font-ui text-sm text-[#AEAEB2]">
        GTM plan not available — rerun the pipeline to generate one.
      </div>
    );
  }

  const firstPostKey = "gtm-first-post";

  return (
    <div className="space-y-5 fade-in">

      {/* Hero headline */}
      <div className="glass-dark rounded-2xl p-7">
        <div className="font-mono text-[10px] uppercase tracking-widest text-[#FF5D36] mb-3">Your GTM plan · {profile.industry}</div>
        <h3 className="font-display text-3xl font-light leading-tight text-white/90">{gtm.headline}</h3>
      </div>

      {/* First post — ready to publish */}
      <div className="glass rounded-2xl p-6 border-2 border-[#FF5D36]/35">
        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
          <div className="font-mono text-[10px] uppercase tracking-widest text-[#FF5D36]">Your first post · publish this Tuesday</div>
          <button
            onClick={() => onCopy(gtm.first_post_hook, firstPostKey)}
            className="font-mono text-[10px] uppercase tracking-widest text-[#8E8E93] hover:text-[#FF5D36] flex items-center gap-1 transition glass-subtle px-2.5 py-1 rounded-full"
          >
            {copied === firstPostKey ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            {copied === firstPostKey ? "copied" : "copy hook"}
          </button>
        </div>
        <div className="font-display text-xl italic text-[#1D1D1F] leading-snug">
          "{gtm.first_post_hook}"
        </div>
        <div className="mt-3 font-ui text-xs text-[#8E8E93]">Reply to every comment in the first 2 hours — that window carries the majority of algorithmic weight.</div>
      </div>

      {/* Launch sequence */}
      <div>
        <div className="font-mono text-[10px] uppercase tracking-widest text-[#8E8E93] mb-3">Launch sequence</div>
        <div className="space-y-3">
          {(gtm.launch_sequence || []).map((step, i) => (
            <div key={i} className="glass rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-200">
              <div className="flex items-center gap-4 px-5 py-3.5 border-b border-white/25">
                <div className="w-7 h-7 rounded-full bg-[#FF5D36] flex items-center justify-center font-mono text-[11px] text-white font-bold shrink-0">
                  {i + 1}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#FF5D36] shrink-0">{step.phase}</div>
                <div className="font-display text-base font-medium text-[#1D1D1F]">{step.title}</div>
              </div>
              <div className="p-5 grid md:grid-cols-3 gap-4">
                <div className="md:col-span-2 space-y-3">
                  <div>
                    <div className="font-mono text-[9px] uppercase tracking-widest text-[#AEAEB2] mb-1">Action</div>
                    <div className="font-ui text-sm text-[#1D1D1F] leading-relaxed">{step.action}</div>
                  </div>
                  <div className="glass-subtle rounded-xl p-3 border-l-2 border-[#FF5D36]/50">
                    <div className="font-mono text-[9px] uppercase tracking-widest text-[#FF5D36] mb-1">Real example</div>
                    <div className="font-ui text-sm text-[#48484A] italic leading-relaxed">{step.example}</div>
                  </div>
                </div>
                <div className="glass-dark rounded-xl p-4 flex flex-col justify-center">
                  <div className="font-mono text-[9px] uppercase tracking-widest text-white/35 mb-2">Signal to watch</div>
                  <div className="font-ui text-sm text-white/80 leading-relaxed">{step.signal}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Distribution channels */}
      {(gtm.distribution_channels || []).length > 0 && (
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-[#8E8E93] mb-3">Distribution channels</div>
          <div className="grid md:grid-cols-2 gap-3">
            {(gtm.distribution_channels || []).map((ch, i) => (
              <div key={i} className="glass rounded-2xl p-5 hover:shadow-md transition-all duration-200">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-2 h-2 rounded-full bg-[#FF5D36] mt-1.5 shrink-0" />
                  <div className="font-display text-base font-medium text-[#1D1D1F]">{ch.channel}</div>
                </div>
                <div className="font-ui text-sm text-[#6E6E73] leading-relaxed mb-3">{ch.tactic}</div>
                <div className="glass-subtle rounded-xl border-l-2 border-[#FF5D36]/40 pl-3 py-2">
                  <div className="font-mono text-[9px] uppercase tracking-widest text-[#AEAEB2] mb-0.5">Example</div>
                  <div className="font-ui text-xs text-[#6E6E73] italic">{ch.example}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Milestones */}
      {gtm.milestones && (
        <div className="grid md:grid-cols-2 gap-4">
          <div className="glass rounded-2xl p-6">
            <div className="font-mono text-[10px] uppercase tracking-widest text-[#AEAEB2] mb-2">30-day milestone</div>
            <div className="font-display text-5xl font-light text-[#FF5D36] mb-3">30</div>
            <div className="font-ui text-sm text-[#1D1D1F] leading-relaxed">{gtm.milestones.day_30}</div>
          </div>
          <div className="glass-dark rounded-2xl p-6">
            <div className="font-mono text-[10px] uppercase tracking-widest text-white/35 mb-2">90-day milestone</div>
            <div className="font-display text-5xl font-light text-[#FF5D36] mb-3">90</div>
            <div className="font-ui text-sm text-white/80 leading-relaxed">{gtm.milestones.day_90}</div>
          </div>
        </div>
      )}

    </div>
  );
}

// ═════════════════════════════════════════════════════════════
//  Shared — Tab strip
// ═════════════════════════════════════════════════════════════

function TabStrip({ tabs, active, onChange }) {
  return (
    <div className="glass rounded-2xl p-1.5 mb-6 flex items-center gap-1 overflow-x-auto">
      {tabs.map((t) => (
        <button
          key={t.k}
          onClick={() => onChange(t.k)}
          className={`font-ui text-sm font-medium px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all duration-200 whitespace-nowrap flex-1 justify-center ${
            active === t.k
              ? "bg-[#FF5D36] text-white shadow-lg shadow-[#FF5D36]/25"
              : "text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-white/50"
          }`}
        >
          <t.icon className="w-3.5 h-3.5" />
          {t.label}
        </button>
      ))}
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
//  LANDING PAGE
// ═════════════════════════════════════════════════════════════

function Landing({ onLaunch }) {
  const [activeStep, setActiveStep] = React.useState(0);
  const [hoveredCard, setHoveredCard] = React.useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 text-[#1D1D1F]">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md">
        <div className="max-w-[1400px] mx-auto px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{background: 'linear-gradient(135deg, #FF8C42 0%, #FF6B35 100%)'}}>
              <Rocket className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-lg font-semibold tracking-tight text-[#1D1D1F]">Founder.FYI</div>
              <div className="text-xs text-orange-500">AI-Powered GTM Agent</div>
            </div>
          </div>
          <button
            onClick={onLaunch}
            style={{background: 'linear-gradient(135deg, #FF8C42 0%, #FF6B35 100%)'}}
            className="px-6 py-2.5 rounded-lg font-semibold text-sm text-white hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-300"
          >
            Launch App →
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-[1400px] mx-auto px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-block mb-6 px-4 py-2 rounded-full border border-orange-200 bg-orange-50">
              <span className="text-sm font-medium text-orange-600">The intelligent content engine for founders</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6 tracking-tight text-[#1D1D1F]">
              Transform your niche into your
              <span style={{background: 'linear-gradient(135deg, #FF8C42, #FF6B35)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}} className="block"> content advantage</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8 max-w-lg">
              Stop guessing what works. Analyze winning posts in your space in 40 seconds. Get a personalized 4-week playbook of ready-to-publish content.
            </p>
            <button
              onClick={onLaunch}
              style={{background: 'linear-gradient(135deg, #FF8C42 0%, #FF6B35 100%)'}}
              className="px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-xl hover:shadow-orange-500/40 transition-all duration-300 inline-flex items-center gap-2 group"
            >
              Get Your Playbook
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <p className="text-sm text-gray-500 mt-4">✓ 40 seconds execution · ✓ No credit card · ✓ Works in demo mode</p>
          </div>

          {/* Interactive Visual */}
          <div className="relative h-[500px]">
            <div className="absolute inset-0 rounded-2xl overflow-hidden border border-orange-200" style={{background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.05), rgba(14, 165, 233, 0.05))'}}>
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                <div className="w-full space-y-4">
                  {/* Step 1 */}
                  <div className="p-4 rounded-lg border border-orange-200 hover:border-orange-400 transition-all cursor-pointer" onMouseEnter={() => setActiveStep(0)}>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm" style={{background: activeStep === 0 ? 'linear-gradient(135deg, #FF8C42, #FF6B35)' : 'rgba(59, 130, 246, 0.1)', color: activeStep === 0 ? 'white' : '#93C5FD'}}>1</div>
                      <div className="flex-1">
                        <div className="font-semibold text-sm">You describe</div>
                        <div className="text-xs text-gray-500">Industry, audience, value prop</div>
                      </div>
                      {activeStep === 0 && <div className="w-2 h-2 rounded-full" style={{background: '#FF6B35'}} />}
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="p-4 rounded-lg border border-orange-200 hover:border-orange-400 transition-all cursor-pointer" onMouseEnter={() => setActiveStep(1)}>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm" style={{background: activeStep === 1 ? 'linear-gradient(135deg, #FF8C42, #FF6B35)' : 'rgba(59, 130, 246, 0.1)', color: activeStep === 1 ? 'white' : '#93C5FD'}}>2</div>
                      <div className="flex-1">
                        <div className="font-semibold text-sm">Apify scrapes</div>
                        <div className="text-xs text-gray-500">940+ posts analyzed</div>
                      </div>
                      {activeStep === 1 && <div className="w-2 h-2 rounded-full" style={{background: '#FF6B35'}} />}
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="p-4 rounded-lg border border-orange-200 hover:border-orange-400 transition-all cursor-pointer" onMouseEnter={() => setActiveStep(2)}>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm" style={{background: activeStep === 2 ? 'linear-gradient(135deg, #FF8C42, #FF6B35)' : 'rgba(59, 130, 246, 0.1)', color: activeStep === 2 ? 'white' : '#93C5FD'}}>3</div>
                      <div className="flex-1">
                        <div className="font-semibold text-sm">Claude analyzes</div>
                        <div className="text-xs text-gray-500">Patterns & hooks extracted</div>
                      </div>
                      {activeStep === 2 && <div className="w-2 h-2 rounded-full" style={{background: '#FF6B35'}} />}
                    </div>
                  </div>

                  {/* Step 4 */}
                  <div className="p-4 rounded-lg border border-orange-200 hover:border-orange-400 transition-all cursor-pointer" onMouseEnter={() => setActiveStep(3)}>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm" style={{background: activeStep === 3 ? 'linear-gradient(135deg, #FF8C42, #FF6B35)' : 'rgba(59, 130, 246, 0.1)', color: activeStep === 3 ? 'white' : '#93C5FD'}}>4</div>
                      <div className="flex-1">
                        <div className="font-semibold text-sm">Playbook ready</div>
                        <div className="text-xs text-gray-500">4 weeks of content</div>
                      </div>
                      {activeStep === 3 && <div className="w-2 h-2 rounded-full" style={{background: '#FF6B35'}} />}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-[1400px] mx-auto px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-16">What you receive</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Flame, title: "5 Hook Formulas", desc: "Proven patterns from top performers in your niche, personalized to your ICP." },
            { icon: Target, title: "3 Content Topics", desc: "Underowned angles with high demand—your differentiation strategy." },
            { icon: Calendar, title: "4-Week Playbook", desc: "12 ready-to-post LinkedIn updates with timing, hooks, and rationale." },
          ].map((feat, i) => (
            <div key={i} onMouseEnter={() => setHoveredCard(i)} onMouseLeave={() => setHoveredCard(null)} className={`p-8 rounded-xl border border-orange-200 transition-all duration-300 cursor-pointer ${hoveredCard === i ? 'border-orange-400/60' : ''}`} style={{background: hoveredCard === i ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(14, 165, 233, 0.1))' : 'rgba(59, 130, 246, 0.05)'}}>
              <feat.icon className="w-10 h-10 mb-4 text-blue-400" />
              <h3 className="text-xl font-semibold mb-3">{feat.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Integrations Section */}
      <section className="max-w-[1400px] mx-auto px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-16">Powered by market leaders</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Apify", icon: Search, stat: "940+ Posts", desc: "Scrapes & filters top posts by engagement rate, not followers" },
            { title: "Minds AI", icon: Brain, stat: "3 Personas", desc: "Simulates audience reactions through buyer-clone eyes" },
            { title: "Claude AI", icon: Sparkles, stat: "JSON Output", desc: "Synthesizes patterns into structured, actionable playbooks" },
          ].map((partner, i) => (
            <div key={i} className="p-8 rounded-xl border border-orange-200" style={{background: 'linear-gradient(135deg, rgba(30, 58, 138, 0.3), rgba(2, 132, 199, 0.1))'}}>
              <partner.icon className="w-8 h-8 mb-4 text-blue-400" />
              <h3 className="text-xl font-semibold mb-2">{partner.title}</h3>
              <p className="text-orange-600 font-mono text-sm mb-3">{partner.stat}</p>
              <p className="text-gray-600 text-sm">{partner.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Deep Dive: How It Works */}
      <section className="max-w-[1400px] mx-auto px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-16">How the magic happens</h2>
        <div className="space-y-8">
          {[
            {
              step: "1",
              title: "You Define Your Profile",
              desc: "Enter your industry, target audience, and value proposition. This becomes your founder archetype.",
              details: "The system creates a detailed profile of who you are, what you sell, and to whom. This profile guides all subsequent analysis."
            },
            {
              step: "2",
              title: "Apify Scrapes Your Niche",
              desc: "We search LinkedIn for 940+ posts in your exact industry and filter by engagement rate.",
              details: "Unlike followers, engagement rate is the real signal. We identify posts that actually resonate with your target audience, not just posts from popular accounts."
            },
            {
              step: "3",
              title: "Minds AI Analyzes Patterns",
              desc: "Three audience-clone personas read every post and extract hooks, triggers, topics, and cadence.",
              details: "We simulate how your ICP would react to each post. What hooks caught their attention? What emotional triggers worked? What topics appeared repeatedly in top posts?"
            },
            {
              step: "4",
              title: "Claude Synthesizes Your Playbook",
              desc: "AI generates a personalized 4-week calendar with ready-to-publish posts, formulas, and strategy.",
              details: "You get 5 hook formulas with your own examples, 3 underowned topics, and 12 posts structured day-by-day with timing, hooks, and rationale."
            },
          ].map((item, i) => (
            <div key={i} className="p-8 rounded-xl border border-orange-200" style={{background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.03), rgba(14, 165, 233, 0.02))'}}>
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0 font-bold text-lg" style={{background: 'linear-gradient(135deg, #FF8C42, #FF6B35)'}}>
                  {item.step}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-600 mb-3">{item.desc}</p>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.details}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Use Cases & Real Scenarios */}
      <section className="max-w-[1400px] mx-auto px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-16">Who uses Founder.FYI</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              persona: "Pre-launch SaaS Founder",
              challenge: "Months from launch, zero followers, need to build credibility fast",
              solution: "Get a 4-week playbook in 40 seconds that proves you understand your market",
              result: "Launch with 2K+ followers from day 1, audience primed for product launch"
            },
            {
              persona: "Sales Leader with GTM Role",
              challenge: "Tasked with building founder brand but don't know what works with CFOs",
              solution: "Analyze top posts from finance leaders, extract what actually moves deals",
              result: "Post 3x/week with 8%+ engagement, inbound pipeline grows 40% in 90 days"
            },
            {
              persona: "Founder in Crowded Market",
              challenge: "100+ companies in your space posting daily, hard to stand out",
              solution: "Identify 3 underowned topics nobody else is writing about",
              result: "Become the thought leader on your unique angle, attract differentiated inbound"
            },
            {
              persona: "Content Marketer at Early-Stage Startup",
              challenge: "Hired to build founder's personal brand from zero, no budget for agency",
              solution: "Have a structured, data-backed playbook instead of guessing",
              result: "Execute with confidence, deliver results, get founder buy-in for more content"
            },
          ].map((use, i) => (
            <div key={i} className="p-8 rounded-xl border border-orange-200" style={{background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.03), rgba(14, 165, 233, 0.02))'}}>
              <h3 className="text-xl font-bold mb-4 text-orange-600">{use.persona}</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-xs font-mono text-gray-500 mb-1">CHALLENGE</div>
                  <p className="text-sm text-gray-600">{use.challenge}</p>
                </div>
                <div>
                  <div className="text-xs font-mono text-gray-500 mb-1">SOLUTION</div>
                  <p className="text-sm text-gray-600">{use.solution}</p>
                </div>
                <div className="pt-4 border-t border-gray-200">
                  <div className="text-xs font-mono text-orange-600 font-semibold mb-1">RESULT</div>
                  <p className="text-sm text-blue-200">{use.result}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What You Get */}
      <section className="max-w-[1400px] mx-auto px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-16">Your complete playbook includes</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: "🎣", title: "5 Hook Formulas", desc: "Counter-Intuitive Confession, Insider List, Near-Miss Story, Humble Authority, The Reframe — each with your personalized example" },
            { icon: "🎯", title: "3 Topics to Own", desc: "Underused, high-demand angles in your niche ranked by differentiation × demand score" },
            { icon: "📅", title: "4-Week Calendar", desc: "12 posts structured day-by-day with timing, specific hooks, content, and rationale for each post" },
            { icon: "📊", title: "Engagement Metrics", desc: "Reference engagement rates, best posting days, optimal windows, early-stage cadence patterns from your niche" },
            { icon: "🔄", title: "Copy-Paste Ready", desc: "Posts are ready to publish tomorrow — no rewriting needed, just customize with your voice" },
            { icon: "💡", title: "Strategic Rationale", desc: "Understand *why* each post is timed that way, why that hook works, how it fits your GTM" },
            { icon: "🎬", title: "Multi-Channel", desc: "Posts work on LinkedIn, Twitter, even email — adapt the formulas to your distribution strategy" },
            { icon: "🚀", title: "Launch Sequence", desc: "Week-by-week strategy to build momentum from week 1 (identity) through week 4 (authority)" },
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-lg border border-orange-200 hover:border-orange-400 transition-all" style={{background: 'rgba(59, 130, 246, 0.02)'}}>
              <div className="text-3xl mb-3">{item.icon}</div>
              <h4 className="font-semibold mb-2">{item.title}</h4>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Key Statistics */}
      <section className="max-w-[1400px] mx-auto px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-16">By The Numbers</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { stat: "940+", label: "Posts Analyzed", desc: "Every top post in your niche, filtered by engagement rate" },
            { stat: "20", label: "Top Posts Selected", desc: "High-performers we extract patterns from" },
            { stat: "5", label: "Hook Formulas", desc: "Proven patterns found across your niche" },
            { stat: "40", label: "Seconds", desc: "Time to your complete 4-week playbook" },
          ].map((item, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl font-bold mb-2" style={{background: 'linear-gradient(135deg, #FF8C42, #FF6B35)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>
                {item.stat}
              </div>
              <h4 className="font-semibold mb-1">{item.label}</h4>
              <p className="text-sm text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Technical Architecture */}
      <section className="max-w-[1400px] mx-auto px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-16">Built on AI & Data</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-8 rounded-xl border border-orange-200" style={{background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.03), rgba(14, 165, 233, 0.02))'}}>
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Search className="w-6 h-6 text-blue-400" />
              Data Collection
            </h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex gap-2">
                <span className="text-blue-400">→</span>
                <span><strong>Apify LinkedIn Actor</strong> — Scrapes posts from your niche with full metadata</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-400">→</span>
                <span><strong>Engagement Rate Filter</strong> — Ranks by comments + shares, not followers</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-400">→</span>
                <span><strong>Top 20 Selection</strong> — Extracts patterns from high-performers only</span>
              </li>
            </ul>
          </div>
          <div className="p-8 rounded-xl border border-orange-200" style={{background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.03), rgba(14, 165, 233, 0.02))'}}>
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Brain className="w-6 h-6 text-blue-400" />
              Pattern Recognition
            </h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex gap-2">
                <span className="text-blue-400">→</span>
                <span><strong>Minds AI Personas</strong> — 3 audience-clone AI models read every post</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-400">→</span>
                <span><strong>Reaction Synthesis</strong> — Tracks what made each persona save, comment, share</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-400">→</span>
                <span><strong>Hook Extraction</strong> — Identifies opening lines that triggered engagement</span>
              </li>
            </ul>
          </div>
          <div className="p-8 rounded-xl border border-orange-200" style={{background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.03), rgba(14, 165, 233, 0.02))'}}>
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-blue-400" />
              AI Synthesis
            </h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex gap-2">
                <span className="text-blue-400">→</span>
                <span><strong>Claude 3 Opus</strong> — Synthesizes patterns into actionable formulas</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-400">→</span>
                <span><strong>Personalization</strong> — Fills in your examples, your niche, your voice</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-400">→</span>
                <span><strong>JSON Output</strong> — Structured playbook ready for CMS, email, Notion</span>
              </li>
            </ul>
          </div>
          <div className="p-8 rounded-xl border border-orange-200" style={{background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.03), rgba(14, 165, 233, 0.02))'}}>
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Rocket className="w-6 h-6 text-blue-400" />
              Execution
            </h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex gap-2">
                <span className="text-blue-400">→</span>
                <span><strong>Live Streaming</strong> — Watch Apify, Claude, and Minds AI work in real time</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-400">→</span>
                <span><strong>Server-Sent Events</strong> — Results stream to your browser as they're ready</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-400">→</span>
                <span><strong>Downloadable</strong> — Export as JSON, PDF, or copy to your content tool</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-[1400px] mx-auto px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-16">Common Questions</h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {[
            {
              q: "Do I need API keys?",
              a: "No. The app works in demo mode with seeded data, so you can generate a complete playbook immediately. If you have Apify / Claude / Minds AI keys, you can enable live mode for real scraping."
            },
            {
              q: "How accurate is the analysis?",
              a: "Very. We analyze actual top posts from your niche (not theory), extract patterns from what's already working, and synthesize through audience-clone personas. The output is validated against real LinkedIn engagement data."
            },
            {
              q: "Can I customize the playbook?",
              a: "Absolutely. All output is structured text/JSON. Copy posts to Notion, customize in Google Docs, adjust timing, swap hooks—it's your playbook. We give you the scaffold; you fill in the details."
            },
            {
              q: "How often should I regenerate?",
              a: "Once per niche per quarter. Your industry's top posts evolve, so regenerate every 90 days to stay aligned with what's winning. Hook formulas stay relevant longer than specific topics."
            },
            {
              q: "Will posts sound generic?",
              a: "No. We fill in your specific value prop, your industry, your audience. The hooks are formulas (structure), but the *your_example* field is personalized to your exact business."
            },
            {
              q: "Can I use this for Twitter / email?",
              a: "Yes. Hook formulas work cross-platform. LinkedIn patterns inform Twitter rhythm. Calendar is flexible—adapt the 4-week structure to your channel's norms (Twitter posts more frequent, email weekly)."
            },
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-lg border border-orange-200" style={{background: 'rgba(59, 130, 246, 0.02)'}}>
              <h4 className="font-semibold mb-2 text-orange-600">{item.q}</h4>
              <p className="text-sm text-gray-600">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-[1400px] mx-auto px-8 py-20">
        <div className="rounded-2xl border border-orange-200 p-16 text-center bg-orange-50">
          <h2 className="text-4xl font-bold mb-6">Ready to write strategically?</h2>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">Get your first 4-week LinkedIn playbook in 40 seconds. Personalized to your exact niche and audience.</p>
          <button
            onClick={onLaunch}
            style={{background: 'linear-gradient(135deg, #FF8C42 0%, #FF6B35 100%)'}}
            className="px-10 py-4 rounded-lg font-semibold text-lg hover:shadow-2xl hover:shadow-orange-500/50 transition-all duration-300 inline-flex items-center gap-2 group"
          >
            Launch Founder.FYI
            <Rocket className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-[1400px] mx-auto px-8 py-12 border-t border-gray-200 mt-20">
        <div className="text-center text-gray-500 text-sm">
          <p className="mb-2">Built for <span className="text-orange-600 font-semibold">Marketing Agents Hackathon</span> by Entrepreneurs First SF</p>
          <p>Powered by Apify · Minds AI · Claude</p>
        </div>
      </footer>
    </div>
  );
}
