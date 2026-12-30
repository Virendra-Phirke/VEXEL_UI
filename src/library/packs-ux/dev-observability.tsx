"use client";

import { useState } from "react";
import { Activity, AlertTriangle, Check, Eye, EyeOff, Pause, Play, Radio } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, nextAccent, nextSecondary, type PreviewMap } from "@/library/packs-next/next-shared";

const LOG_LEVELS = [
  { id: "INFO", count: 48 },
  { id: "WARN", count: 7 },
  { id: "ERR", count: 2 },
  { id: "DBG", count: 19 },
] as const;

function LogSeverityFilter({ config }: ComponentPreviewProps) {
  const [active, setActive] = useState<string[]>(["INFO", "WARN", "ERR"]);
  const a = nextAccent(config, "#8fa2ff");
  const total = LOG_LEVELS.filter((l) => active.includes(l.id)).reduce((sum, l) => sum + l.count, 0);
  const toggle = (id: string) =>
    setActive((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex flex-wrap gap-1">
        {LOG_LEVELS.map((lvl) => {
          const on = active.includes(lvl.id);
          return (
            <button
              key={lvl.id}
              type="button"
              onClick={() => toggle(lvl.id)}
              aria-pressed={on}
              style={on ? { backgroundColor: a, color: contrastInk(a), borderColor: a } : undefined}
              className="flux-press rounded-md border border-border-strong bg-stage px-2 py-1 font-mono text-[8.5px] font-semibold text-foreground"
            >
              {lvl.id}
            </button>
          );
        })}
      </div>
      <p className="font-mono text-[9px] text-muted-foreground tabular-nums">{total} matching log lines</p>
    </div>
  );
}

const LATENCIES = [24, 38, 19, 112] as const;

function HttpStatusHealthPill({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(0);
  const a = nextAccent(config, "#52c48c");
  const ms = LATENCIES[idx]!;
  return (
    <button
      type="button"
      onClick={() => setIdx((i) => (i + 1) % LATENCIES.length)}
      className="flux-press inline-flex w-64 items-center justify-between rounded-full border border-border-strong bg-surface px-3.5 py-2 font-mono text-[9.5px] text-foreground"
    >
      <span className="inline-flex items-center gap-2">
        <span style={{ backgroundColor: ms > 80 ? "var(--warning)" : a }} className="h-2 w-2 rounded-full" aria-hidden="true" />
        <span>GET /api/health</span>
      </span>
      <span className="text-muted-foreground tabular-nums">200 · {ms}ms</span>
    </button>
  );
}

const STAGES = ["Build", "Test", "Canary", "Prod"] as const;

function DeployPipelineRail({ config }: ComponentPreviewProps) {
  const [done, setDone] = useState(2);
  const a = nextAccent(config, "#52c48c");
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] text-muted-foreground uppercase">main · #a82d1f</span>
        <button
          type="button"
          onClick={() => setDone((d) => (d + 1) % (STAGES.length + 1))}
          className="flux-press rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8px] text-foreground uppercase"
        >
          Step
        </button>
      </div>
      <div className="grid grid-cols-4 gap-1">
        {STAGES.map((stage, i) => (
          <span key={stage} className="space-y-1 text-center">
            <span
              style={i < done ? { backgroundColor: a } : undefined}
              className="block h-1.5 w-full rounded-full bg-stage"
            />
            <span className={`block font-mono text-[7.5px] ${i < done ? "text-foreground" : "text-muted-foreground"}`}>
              {stage}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

function RateLimitQuotaMeter({ config }: ComponentPreviewProps) {
  const [used, setUsed] = useState(720);
  const a = nextAccent(config, "#8fa2ff");
  const limit = 1000;
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between font-mono text-[9px] tabular-nums">
        <span className="text-muted-foreground uppercase">Window · 60s</span>
        <span className="font-semibold text-foreground">{limit - used} left</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-stage">
        <div
          style={{
            backgroundColor: used > 850 ? "var(--warning)" : a,
            transform: `scaleX(${used / limit})`,
            transformOrigin: "left",
            transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)",
          }}
          className="h-full w-full"
        />
      </div>
      <button
        type="button"
        onClick={() => setUsed((u) => (u >= 920 ? 120 : u + 80))}
        className="flux-press rounded-full border border-border-strong bg-stage px-2.5 py-0.5 font-mono text-[8px] text-foreground uppercase"
      >
        Simulate Burst
      </button>
    </div>
  );
}

function EnvDiffToggleCard() {
  const [showValues, setShowValues] = useState(false);
  return (
    <div className="w-64 space-y-1.5 rounded-xl border border-border-strong bg-surface p-3 font-mono text-[8.5px]">
      <div className="flex items-center justify-between">
        <span className="text-muted-foreground uppercase">MAX_CONCURRENCY</span>
        <button
          type="button"
          onClick={() => setShowValues((s) => !s)}
          aria-pressed={showValues}
          aria-label={showValues ? "Hide env values" : "Reveal env values"}
          className="flux-press inline-flex items-center gap-1 rounded border border-border-strong bg-stage px-1.5 py-0.5 text-foreground"
        >
          {showValues ? <EyeOff className="h-2.5 w-2.5" aria-hidden="true" /> : <Eye className="h-2.5 w-2.5" aria-hidden="true" />}
          {showValues ? "Hide" : "Peek"}
        </button>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <span className="rounded border border-border bg-stage px-2 py-1 text-warning">stage: {showValues ? "12" : "••"}</span>
        <span className="rounded border border-border bg-stage px-2 py-1 text-success">prod: {showValues ? "64" : "••"}</span>
      </div>
    </div>
  );
}

const SPANS = [
  { name: "auth.verify", width: 0.28, offset: 0, ms: "14ms" },
  { name: "db.select", width: 0.52, offset: 0.22, ms: "26ms" },
  { name: "render.ssr", width: 0.34, offset: 0.62, ms: "18ms" },
] as const;

function TraceSpanWaterfall({ config }: ComponentPreviewProps) {
  const [selected, setSelected] = useState(1);
  const a = nextAccent(config, "#8fa2ff");
  const cur = SPANS[selected]!;
  return (
    <div className="w-64 space-y-1.5 rounded-xl border border-border-strong bg-surface p-3">
      {SPANS.map((span, idx) => (
        <button
          key={span.name}
          type="button"
          onClick={() => setSelected(idx)}
          aria-pressed={selected === idx}
          className="flex w-full items-center gap-2 text-left"
        >
          <span className="w-16 shrink-0 truncate font-mono text-[8px] text-muted-foreground">{span.name}</span>
          <span className="relative h-2.5 flex-1 overflow-hidden rounded-full bg-stage">
            <span
              style={{
                backgroundColor: selected === idx ? a : "var(--border-strong)",
                width: `${span.width * 100}%`,
                transform: `translateX(${span.offset * 100}%)`,
              }}
              className="block h-full rounded-full"
            />
          </span>
        </button>
      ))}
      <p className="pt-0.5 font-mono text-[8.5px] text-foreground tabular-nums">
        {cur.name} · {cur.ms}
      </p>
    </div>
  );
}

function FeatureFlagRolloutRow({ config }: ComponentPreviewProps) {
  const [on, setOn] = useState(true);
  const [pct, setPct] = useState(35);
  const a = nextAccent(config, "#52c48c");
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="truncate font-mono text-[9.5px] font-medium text-foreground">new_canvas_worker</span>
        <button
          type="button"
          onClick={() => setOn((v) => !v)}
          aria-pressed={on}
          style={on ? { backgroundColor: a, color: contrastInk(a), borderColor: a } : undefined}
          className="flux-press rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8px] font-semibold uppercase"
        >
          {on ? "ON" : "OFF"}
        </button>
      </div>
      <div className="flex items-center gap-2">
        <input
          type="range"
          min={0}
          max={100}
          value={pct}
          onChange={(e) => setPct(Number(e.target.value))}
          aria-label="Rollout percentage"
          className="flex-1 accent-signal"
        />
        <span className="w-8 text-right font-mono text-[9px] text-muted-foreground tabular-nums">{pct}%</span>
      </div>
    </div>
  );
}

function CacheHitGauge({ config }: ComponentPreviewProps) {
  const [mode, setMode] = useState<"edge" | "origin">("edge");
  const a = nextAccent(config, "#52c48c");
  const b = nextSecondary(config, "#e3b261");
  const hit = mode === "edge" ? 0.91 : 0.64;
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between font-mono text-[9px] tabular-nums">
        <span className="inline-flex items-center gap-1.5 text-foreground">
          <Activity className="h-3 w-3" style={{ color: a }} aria-hidden="true" />
          Hit ratio {Math.round(hit * 100)}%
        </span>
        <button
          type="button"
          onClick={() => setMode((m) => (m === "edge" ? "origin" : "edge"))}
          className="flux-press rounded-full border border-border-strong bg-stage px-2 py-0.5 text-[8px] text-foreground uppercase"
        >
          {mode}
        </button>
      </div>
      <div className="flex h-2 w-full overflow-hidden rounded-full bg-stage">
        <span style={{ backgroundColor: a, width: `${hit * 100}%` }} className="h-full" />
        <span style={{ backgroundColor: b, width: `${(1 - hit) * 100}%` }} className="h-full" />
      </div>
    </div>
  );
}

function QueueBacklogCard({ config }: ComponentPreviewProps) {
  const [paused, setPaused] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex w-64 items-center justify-between gap-2 rounded-xl border border-border-strong bg-surface p-3">
      <div>
        <p className="font-mono text-[8.5px] text-muted-foreground uppercase">export-jobs</p>
        <p className="font-mono text-xs font-semibold text-foreground tabular-nums">
          {paused ? "142 queued" : "18 processing"}
        </p>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? "Resume queue" : "Pause queue"}
        style={{ backgroundColor: `${a}1f`, color: a }}
        className="flux-press inline-flex items-center gap-1 rounded-full border border-border-strong px-2.5 py-1 font-mono text-[8.5px] font-medium uppercase"
      >
        {paused ? <Play className="h-3 w-3" aria-hidden="true" /> : <Pause className="h-3 w-3" aria-hidden="true" />}
        {paused ? "Drain" : "Pause"}
      </button>
    </div>
  );
}

const INC_STATES = ["Acknowledge", "Mitigate", "Resolve"] as const;

function IncidentTimerBar({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(0);
  const a = nextAccent(config, "#52c48c");
  const resolved = idx === 2;
  return (
    <div className="flex w-64 items-center justify-between gap-2 rounded-xl border border-border-strong bg-surface p-3">
      <span className="inline-flex min-w-0 items-center gap-2 text-[9.5px] font-medium text-foreground">
        {resolved ? (
          <Check className="h-3.5 w-3.5 shrink-0" style={{ color: a }} aria-hidden="true" />
        ) : idx === 0 ? (
          <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-warning" aria-hidden="true" />
        ) : (
          <Radio className="h-3.5 w-3.5 shrink-0 text-signal" aria-hidden="true" />
        )}
        <span className="truncate">{resolved ? "All systems clear" : "P2 · Latency spike"}</span>
      </span>
      <button
        type="button"
        onClick={() => setIdx((i) => (i + 1) % INC_STATES.length)}
        className="flux-press shrink-0 rounded-full border border-border-strong bg-stage px-2.5 py-1 font-mono text-[8px] font-medium text-foreground uppercase"
      >
        {INC_STATES[idx]}
      </button>
    </div>
  );
}

export const DEV_OBS_PREVIEWS: PreviewMap = {
  "obs-log-severity-filter": LogSeverityFilter,
  "obs-http-status-pill": HttpStatusHealthPill,
  "obs-deploy-pipeline-rail": DeployPipelineRail,
  "obs-rate-limit-quota": RateLimitQuotaMeter,
  "obs-env-diff-toggle": EnvDiffToggleCard,
  "obs-trace-span-waterfall": TraceSpanWaterfall,
  "obs-feature-flag-row": FeatureFlagRolloutRow,
  "obs-cache-hit-gauge": CacheHitGauge,
  "obs-queue-backlog-card": QueueBacklogCard,
  "obs-incident-timer-bar": IncidentTimerBar,
};
