// frontend/src/components.jsx — shared layout pieces
import React from "react";
import { BookOpen, Brain, Check, Compass, Flame, Search } from "lucide-react";

// ─── Nav ─────────────────────────────────────────────────────
export function Nav() {
  return (
    <nav className="glass sticky top-0 z-50">
      <div className="max-w-[1200px] mx-auto px-6 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#FF5D36] rounded-xl flex items-center justify-center shadow-lg shadow-[#FF5D36]/30">
            <Flame className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-display text-xl font-semibold tracking-tight text-[#1D1D1F]">
            Founder<span className="italic font-light">.FYI</span>
          </span>
          <span className="font-mono text-[9px] text-[#8E8E93] ml-0.5 uppercase tracking-widest hidden sm:inline glass-subtle px-2 py-0.5 rounded-full">
            v0.1
          </span>
        </div>
        <div className="hidden md:flex items-center gap-6 font-ui text-sm text-[#6E6E73]">
          <span className="hover:text-[#1D1D1F] transition-colors cursor-pointer">How it works</span>
          <span className="hover:text-[#1D1D1F] transition-colors cursor-pointer">Formulas</span>
          <span className="hover:text-[#1D1D1F] transition-colors cursor-pointer">Pricing</span>
          <button className="px-4 py-2 bg-[#1D1D1F] text-white rounded-full text-xs font-semibold tracking-wide shadow-md hover:bg-[#FF5D36] hover:shadow-lg hover:shadow-[#FF5D36]/25 transition-all duration-200">
            Get Early Access
          </button>
        </div>
      </div>
    </nav>
  );
}

// ─── Stepper ─────────────────────────────────────────────────
export function Stepper({ step, pipelineStage }) {
  const items = [
    { n: 1, label: "Founder Profile",     sub: "Industry · audience · value-prop", icon: Compass },
    { n: 2, label: "Apify · Scrape",      sub: "Winning posts in your niche",      icon: Search },
    { n: 3, label: "Minds AI · Patterns", sub: "Why those posts worked",           icon: Brain },
    { n: 4, label: "Your Playbook",       sub: "4 weeks of posts, ready",          icon: BookOpen },
  ];

  return (
    <div className="max-w-[1200px] mx-auto px-6 pt-8 pb-2">
      <div className="glass rounded-2xl px-6 py-4 flex items-center gap-0 overflow-x-auto">
        {items.map((s, i, arr) => {
          const done   = step > s.n;
          const active = step === s.n;
          return (
            <React.Fragment key={s.n}>
              <div className={`flex items-start gap-3 shrink-0 transition-all duration-300 ${active || done ? "opacity-100" : "opacity-35"}`}>
                <div className={`mt-0.5 w-9 h-9 rounded-full flex items-center justify-center font-mono text-xs font-bold shrink-0 transition-all duration-300 ${
                  done   ? "bg-[#1D1D1F] text-white shadow-md" :
                  active ? "bg-[#FF5D36] text-white shadow-lg shadow-[#FF5D36]/30 glow-pulse" :
                           "bg-black/[0.06] text-[#6E6E73]"
                }`}>
                  {done ? <Check className="w-4 h-4" /> : s.n}
                </div>
                <div className="pr-5 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <s.icon className="w-3 h-3 text-[#FF5D36] shrink-0" />
                    <span className="font-ui text-[10px] font-bold uppercase tracking-widest whitespace-nowrap text-[#8E8E93]">Step {s.n}</span>
                  </div>
                  <div className="font-display text-[15px] leading-tight mt-0.5 whitespace-nowrap text-[#1D1D1F]">{s.label}</div>
                  <div className="font-ui text-[11px] text-[#8E8E93] whitespace-nowrap">{s.sub}</div>
                </div>
              </div>
              {i < arr.length - 1 && (
                <div className={`flex-1 h-px min-w-[20px] transition-all duration-300 ${step > s.n ? "bg-[#1D1D1F]/30" : "bg-black/[0.08]"}`} />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

// ─── Footer ──────────────────────────────────────────────────
export function Footer() {
  return (
    <footer className="mt-20">
      <div className="glass-subtle border-t border-white/30">
        <div className="max-w-[1200px] mx-auto px-6 py-7 flex items-center justify-between flex-wrap gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E8E93]">
          <div>Founder.FYI · Marketing Agents Hackathon · EF SF</div>
          <div className="flex items-center gap-3 flex-wrap">
            <span>Apify</span>
            <span className="text-[#FF5D36]">●</span>
            <span>Minds AI</span>
            <span className="text-[#FF5D36]">●</span>
            <span>Claude</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Terminal (renders SSE logs) ──────────────────────────────
export function Terminal({ logs, running }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current) ref.current.scrollTop = ref.current.scrollHeight;
  }, [logs.length]);

  return (
    <div ref={ref} className="glass-dark rounded-2xl p-6 font-mono text-[11px] leading-relaxed max-h-[340px] overflow-y-auto">
      <div className="flex gap-1.5 mb-4">
        <div className="w-2.5 h-2.5 rounded-full bg-[#FF5D36]/70" />
        <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
        <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
        <span className="ml-2 text-white/25 text-[10px] uppercase tracking-widest">pipeline · live</span>
      </div>
      <div className="space-y-1.5 text-white/75">
        {logs.length === 0 && (
          <div className="text-white/30">Waiting for pipeline to start…</div>
        )}
        {logs.map((log, i) => {
          const line   = log.line || "";
          const prefix = line.split(":")[0];
          const rest   = line.substring(line.indexOf(":") + 1);
          const color  =
            prefix === "apify"    ? "text-emerald-400" :
            prefix === "minds-ai" ? "text-sky-400"     :
            prefix === "claude"   ? "text-amber-300"   :
            "text-white/65";
          return (
            <div key={i} className="fade-in">
              <span className="text-[#FF5D36]">$</span>{" "}
              <span className={color}>{prefix}:</span>
              <span className="text-white/70">{rest}</span>
              {log.demo && <span className="ml-2 text-white/25 text-[10px]">[demo]</span>}
            </div>
          );
        })}
        {running && (
          <div className="flex items-center gap-1 pt-1">
            <span className="text-[#FF5D36]">$</span>
            <span className="inline-block w-1.5 h-3.5 bg-[#FF5D36] animate-pulse rounded-sm" />
          </div>
        )}
      </div>
    </div>
  );
}
