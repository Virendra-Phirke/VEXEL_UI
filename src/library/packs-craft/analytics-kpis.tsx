"use client";

import { useState } from "react";
import { AlertCircle, Download, Pin, TrendingUp } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, nextAccent, nextSecondary, type PreviewMap } from "@/library/packs-next/next-shared";

const PERIODS = [
  { id: "7d", val: "12.4k", delta: "+8.2%" },
  { id: "30d", val: "54.1k", delta: "+14.6%" },
  { id: "90d", val: "162k", delta: "+22.1%" },
] as const;

function PeriodCompareCard({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(1);
  const a = nextAccent(config, "#52c48c");
  const cur = PERIODS[idx]!;
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[8.5px] text-muted-foreground uppercase">Active Users</span>
        <div className="flex gap-1">
          {PERIODS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={idx === i}
              onClick={() => setIdx(i)}
              style={idx === i ? { backgroundColor: a, color: contrastInk(a) } : undefined}
              className="flux-press rounded px-1.5 py-0.5 font-mono text-[8px] text-muted-foreground"
            >
              {p.id}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-baseline gap-2 font-mono tabular-nums">
        <span className="text-lg font-semibold text-foreground">{cur.val}</span>
        <span style={{ color: a }} className="inline-flex items-center gap-0.5 text-[9.5px] font-medium">
          <TrendingUp className="h-3 w-3" aria-hidden="true" />
          {cur.delta}
        </span>
      </div>
    </div>
  );
}

const FUNNEL = [
  { label: "Visits", pct: 1 },
  { label: "Trial", pct: 0.44 },
  { label: "Paid", pct: 0.19 },
] as const;

function FunnelStepBars({ config }: ComponentPreviewProps) {
  const [active, setActive] = useState(1);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-64 space-y-1.5 rounded-xl border border-border-strong bg-surface p-3">
      {FUNNEL.map((step, i) => (
        <button
          key={step.label}
          type="button"
          onClick={() => setActive(i)}
          aria-pressed={active === i}
          className="flex w-full items-center gap-2 font-mono text-[8.5px] tabular-nums"
        >
          <span className="w-10 text-left text-muted-foreground">{step.label}</span>
          <span className="h-2 flex-1 overflow-hidden rounded-full bg-stage">
            <span
              style={{
                backgroundColor: active === i ? a : "var(--border-strong)",
                transform: `scaleX(${step.pct})`,
                transformOrigin: "left",
              }}
              className="block h-full w-full"
            />
          </span>
          <span className="w-8 text-right text-foreground">{Math.round(step.pct * 100)}%</span>
        </button>
      ))}
    </div>
  );
}

const COHORT = [100, 68, 52, 41] as const;

function CohortRetentionRow({ config }: ComponentPreviewProps) {
  const [picked, setPicked] = useState(1);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between font-mono text-[8.5px] tabular-nums">
        <span className="text-muted-foreground uppercase">Cohort W{picked + 1}</span>
        <span className="font-semibold text-foreground">{COHORT[picked]}% retained</span>
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {COHORT.map((val, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setPicked(idx)}
            aria-pressed={picked === idx}
            style={{
              backgroundColor: `color-mix(in srgb, ${a} ${val}%, var(--stage))`,
              color: val >= 65 ? contrastInk(a) : "var(--foreground)",
              borderColor: picked === idx ? a : "var(--border)",
            }}
            className="flux-press rounded-md border py-1.5 font-mono text-[8.5px] font-semibold tabular-nums"
          >
            {val}%
          </button>
        ))}
      </div>
    </div>
  );
}

const SPARK = [38, 64, 52, 86, 72, 94, 60] as const;

function SparklineHoverTile({ config }: ComponentPreviewProps) {
  const [day, setDay] = useState(5);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between font-mono text-[9px] tabular-nums">
        <span className="text-muted-foreground uppercase">Day {day + 1}</span>
        <span className="font-semibold text-foreground">{SPARK[day]} events</span>
      </div>
      <div className="flex h-10 items-end gap-1">
        {SPARK.map((v, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setDay(i)}
            aria-label={`Day ${i + 1}: ${v} events`}
            style={{
              height: `${Math.round((v / 100) * 38)}px`,
              backgroundColor: day === i ? a : "var(--border-strong)",
            }}
            className="flux-press flex-1 rounded-t"
          />
        ))}
      </div>
    </div>
  );
}

function GoalMilestoneCard({ config }: ComponentPreviewProps) {
  const [done, setDone] = useState(74);
  const a = nextAccent(config, "#52c48c");
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between font-mono text-[9px] tabular-nums">
        <span className="text-muted-foreground uppercase">Q4 Target</span>
        <span className="font-semibold text-foreground">{done}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-stage">
        <div
          style={{
            backgroundColor: a,
            transform: `scaleX(${done / 100})`,
            transformOrigin: "left",
            transition: "transform 220ms cubic-bezier(0.23,1,0.32,1)",
          }}
          className="h-full w-full"
        />
      </div>
      <button
        type="button"
        onClick={() => setDone((v) => (v >= 95 ? 40 : v + 12))}
        className="flux-press rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8px] text-foreground uppercase"
      >
        Log Progress
      </button>
    </div>
  );
}

function SegmentSplitBar({ config }: ComponentPreviewProps) {
  const [mobile, setMobile] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  const b = nextSecondary(config, "#52c48c");
  const org = mobile ? 52 : 68;
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between font-mono text-[8.5px] tabular-nums">
        <span className="text-foreground">Organic {org}% · Direct {100 - org}%</span>
        <button
          type="button"
          onClick={() => setMobile((m) => !m)}
          className="flux-press rounded-full border border-border-strong bg-stage px-2 py-0.5 text-[7.5px] text-foreground uppercase"
        >
          {mobile ? "Mobile" : "Desktop"}
        </button>
      </div>
      <div className="flex h-2 overflow-hidden rounded-full bg-stage">
        <span style={{ backgroundColor: a, width: `${org}%` }} className="h-full" />
        <span style={{ backgroundColor: b, width: `${100 - org}%` }} className="h-full" />
      </div>
    </div>
  );
}

function AnomalyFlagChip() {
  const [dismissed, setDismissed] = useState(false);
  return (
    <div className="flex w-64 items-center justify-between gap-2 rounded-full border border-border-strong bg-surface px-3 py-2">
      <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-[9px] text-foreground">
        <AlertCircle className={`h-3.5 w-3.5 shrink-0 ${dismissed ? "text-success" : "text-warning"}`} aria-hidden="true" />
        <span className="truncate">{dismissed ? "Spike acknowledged" : "+42% traffic spike"}</span>
      </span>
      <button
        type="button"
        onClick={() => setDismissed((d) => !d)}
        className="flux-press shrink-0 rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8px] text-foreground uppercase"
      >
        {dismissed ? "Reset" : "Ack"}
      </button>
    </div>
  );
}

function ReportExportRow({ config }: ComponentPreviewProps) {
  const [fmt, setFmt] = useState<"CSV" | "PDF">("CSV");
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex w-64 items-center justify-between gap-2 rounded-xl border border-border-strong bg-surface p-3">
      <span className="font-mono text-[9.5px] text-foreground">Weekly Digest</span>
      <span className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => setFmt((f) => (f === "CSV" ? "PDF" : "CSV"))}
          className="flux-press rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8px] text-foreground"
        >
          {fmt}
        </button>
        <span style={{ backgroundColor: a, color: contrastInk(a) }} className="flex h-6 w-6 items-center justify-center rounded-full" aria-hidden="true">
          <Download className="h-3 w-3" />
        </span>
      </span>
    </div>
  );
}

function MetricPinToggle({ config }: ComponentPreviewProps) {
  const [pinned, setPinned] = useState(true);
  const a = nextAccent(config, "#e3b261");
  return (
    <button
      type="button"
      onClick={() => setPinned((p) => !p)}
      aria-pressed={pinned}
      className="flux-press flex w-64 items-center justify-between rounded-xl border border-border-strong bg-surface px-3 py-2.5"
    >
      <span className="font-mono text-[10px] font-semibold text-foreground tabular-nums">MRR · $48.2k</span>
      <span className="inline-flex items-center gap-1 font-mono text-[8.5px] text-muted-foreground uppercase">
        <Pin className="h-3 w-3" style={{ color: pinned ? a : "var(--muted-foreground)" }} aria-hidden="true" />
        {pinned ? "Pinned" : "Pin"}
      </span>
    </button>
  );
}

const MODELS = ["First-touch", "Last-touch", "Linear"] as const;

function AttributionModelPill({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(2);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex w-64 items-center justify-between rounded-full border border-border-strong bg-surface px-3 py-2">
      <span className="font-mono text-[9.5px] text-foreground">
        Model: <span style={{ color: a }}>{MODELS[idx]}</span>
      </span>
      <button
        type="button"
        onClick={() => setIdx((i) => (i + 1) % MODELS.length)}
        className="flux-press rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8px] text-foreground uppercase"
      >
        Cycle
      </button>
    </div>
  );
}

export const ANALYTICS_KPI_PREVIEWS: PreviewMap = {
  "anl-period-compare-card": PeriodCompareCard,
  "anl-funnel-step-bars": FunnelStepBars,
  "anl-cohort-retention-row": CohortRetentionRow,
  "anl-sparkline-hover-tile": SparklineHoverTile,
  "anl-goal-milestone-card": GoalMilestoneCard,
  "anl-segment-split-bar": SegmentSplitBar,
  "anl-anomaly-flag-chip": AnomalyFlagChip,
  "anl-report-export-row": ReportExportRow,
  "anl-metric-pin-toggle": MetricPinToggle,
  "anl-attribution-toggle": AttributionModelPill,
};
