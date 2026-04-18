// frontend/src/usePipeline.js
// ─────────────────────────────────────────────────────────────
// React hook for running the full pipeline against the backend.
//
// The backend exposes POST /api/run as an SSE stream. Browsers
// can't use EventSource for POST, so we read the response body
// as a stream and parse SSE events manually.
// ─────────────────────────────────────────────────────────────

import { useCallback, useRef, useState } from "react";

const STAGE_ORDER = ["profile", "scrape", "patterns", "playbook"];
// Approximate progress targets per stage so the bar animates smoothly.
const STAGE_PROGRESS = { profile: 8, scrape: 45, patterns: 78, playbook: 96 };

export function usePipeline() {
  const [running, setRunning]         = useState(false);
  const [stage, setStage]             = useState(null);      // "profile" | "scrape" | "patterns" | "playbook" | null
  const [progress, setProgress]       = useState(0);         // 0..100
  const [logs, setLogs]               = useState([]);        // [{ line, ts, service, demo }]
  const [posts, setPosts]             = useState(null);      // partial
  const [patterns, setPatterns]       = useState(null);      // partial
  const [playbook, setPlaybook]       = useState(null);      // partial
  const [error, setError]             = useState(null);
  const [done, setDone]               = useState(false);
  const abortRef                      = useRef(null);

  const reset = useCallback(() => {
    setRunning(false);
    setStage(null);
    setProgress(0);
    setLogs([]);
    setPosts(null);
    setPatterns(null);
    setPlaybook(null);
    setError(null);
    setDone(false);
  }, []);

  const cancel = useCallback(() => {
    abortRef.current?.abort();
    setRunning(false);
  }, []);

  const run = useCallback(async (profile) => {
    reset();
    setRunning(true);
    setProgress(1);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const resp = await fetch("/api/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
        signal: controller.signal,
      });

      if (!resp.ok || !resp.body) {
        throw new Error(`Backend returned ${resp.status}`);
      }

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let currentStage = null;

      while (true) {
        const { value, done: readerDone } = await reader.read();
        if (readerDone) break;
        buffer += decoder.decode(value, { stream: true });

        // SSE events are separated by \n\n
        let idx;
        while ((idx = buffer.indexOf("\n\n")) !== -1) {
          const chunk = buffer.slice(0, idx);
          buffer = buffer.slice(idx + 2);
          if (!chunk.trim()) continue;

          const lines = chunk.split("\n");
          let event = "message";
          let dataStr = "";
          for (const line of lines) {
            if (line.startsWith("event:")) event = line.slice(6).trim();
            else if (line.startsWith("data:")) dataStr += line.slice(5).trim();
          }
          let data = null;
          try { data = JSON.parse(dataStr); } catch { continue; }

          if (event === "stage") {
            currentStage = data.name;
            setStage(data.name);
            setProgress(p => Math.max(p, STAGE_PROGRESS[data.name] - 5 || p));
          } else if (event === "log") {
            const service = (data.line || "").split(":")[0];
            setLogs(prev => [...prev, { ...data, service }]);
            // Nudge progress forward smoothly based on current stage
            setProgress(p => {
              const target = STAGE_PROGRESS[currentStage] ?? p;
              return Math.min(target, p + 1 + Math.random() * 2);
            });
          } else if (event === "partial") {
            if (data.key === "posts")    setPosts(data.value);
            if (data.key === "patterns") setPatterns(data.value);
            if (data.key === "playbook") setPlaybook(data.value);
            setProgress(p => Math.max(p, STAGE_PROGRESS[currentStage] ?? p));
          } else if (event === "done") {
            setPosts(data.posts);
            setPatterns(data.patterns);
            setPlaybook(data.playbook);
            setProgress(100);
            setDone(true);
            setRunning(false);
          } else if (event === "error") {
            setError(data.message || "Unknown error");
            setRunning(false);
          }
        }
      }
    } catch (e) {
      if (e.name === "AbortError") return;
      console.error("[pipeline] failed:", e);
      setError(e.message);
      setRunning(false);
    }
  }, [reset]);

  return { run, reset, cancel, running, stage, progress, logs, posts, patterns, playbook, error, done };
}
