"use client";

import { useState, type ComponentType } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { readNum, readStr } from "@/library/packs/shared";

function SparkBarTile({ config }: ComponentPreviewProps) {
  const [step, setStep] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  const sets = [
    [0.42, 0.72, 0.56, 0.96, 0.68, 0.84, 0.62],
    [0.88, 0.45, 0.76, 0.52, 0.94, 0.61, 0.78],
    [0.54, 0.68, 0.92, 0.74, 0.48, 0.86, 0.98],
  ];
  const bars = sets[step]!;
  return (
    <button
      type="button"
      onClick={() => setStep((s) => (s + 1) % sets.length)}
      className="block w-48 rounded-md border border-border-strong bg-stage p-3 text-left"
    >
      <span className="mb-2 flex items-baseline justify-between">
        <span className="font-mono text-[10px] text-muted-foreground uppercase">
          {readStr(config, "label", "Throughput")}
        </span>
        <span className="font-mono text-xs font-medium text-foreground tabular-nums">
          {94 + step * 2}%
        </span>
      </span>
      <span className="flex h-10 items-end gap-1">
        {bars.map((val, i) => (
          <span
            key={i}
            style={{
              backgroundColor: val > 0.9 ? accent : `${accent}66`,
              transform: `scaleY(${val})`,
              transformOrigin: "bottom center",
              transition: "transform 280ms cubic-bezier(0.23,1,0.32,1)",
            }}
            className="h-full flex-1 rounded-xs"
          />
        ))}
      </span>
    </button>
  );
}

function KpiDeltaCard({ config }: ComponentPreviewProps) {
  const [positive, setPositive] = useState(true);
  const accent = positive ? readStr(config, "accent", "#34d399") : "#f06464";
  return (
    <button
      type="button"
      onClick={() => setPositive((v) => !v)}
      className="block w-44 rounded-md border border-border-strong bg-stage p-3.5 text-left"
    >
      <span className="block font-mono text-[10px] text-muted-foreground uppercase">
        {readStr(config, "label", "Frame Time")}
      </span>
      <span className="mt-1 flex items-baseline justify-between">
        <span key={positive ? "p" : "n"} className="fx-pop-now font-mono text-xl text-foreground tabular-nums">
          {positive ? "11.2ms" : "18.9ms"}
        </span>
        <span
          style={{ color: accent, backgroundColor: `${accent}20` }}
          className="inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 font-mono text-[9px] tabular-nums"
        >
          {positive ? <ArrowDownRight className="h-2.5 w-2.5" aria-hidden="true" /> : <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />}
          {positive ? "-14%" : "+12%"}
        </span>
      </span>
    </button>
  );
}

function UptimeBlockStrip({ config }: ComponentPreviewProps) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const accent = readStr(config, "accent", "#4ade80");
  const states = [1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
  return (
    <div className="w-48 space-y-2 rounded-md border border-border-strong bg-stage p-3">
      <div className="flex justify-between font-mono text-[10px] tabular-nums">
        <span className="text-muted-foreground uppercase">Uptime</span>
        <span style={{ color: accent }}>
          {hoverIdx === null ? "99.8%" : `Day ${hoverIdx + 1}`}
        </span>
      </div>
      <div className="flex h-6 items-stretch gap-[2px]" onPointerLeave={() => setHoverIdx(null)}>
        {states.map((ok, i) => (
          <span
            key={i}
            onPointerEnter={() => setHoverIdx(i)}
            style={{
              backgroundColor: ok ? accent : "#e0ad52",
              transform: hoverIdx === i ? "scaleY(1.22)" : "scaleY(1)",
              opacity: hoverIdx === null || hoverIdx === i ? 1 : 0.45,
              transition: "transform 140ms ease, opacity 140ms ease",
            }}
            className="flex-1 rounded-[2px]"
          />
        ))}
      </div>
    </div>
  );
}

function SegmentedCapacityBar({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const [active, setActive] = useState<number | null>(null);
  const parts = [
    { label: "UI", pct: 46, color: accent },
    { label: "FX", pct: 28, color: "#34d399" },
    { label: "IO", pct: 16, color: "#e0ad52" },
  ];
  return (
    <div className="w-48 space-y-2 rounded-md border border-border-strong bg-stage p-3">
      <div className="flex justify-between font-mono text-[10px] text-muted-foreground uppercase tabular-nums">
        <span>{active === null ? "Budget" : parts[active]!.label}</span>
        <span>{active === null ? "90%" : `${parts[active]!.pct}%`}</span>
      </div>
      <div className="flex h-2.5 w-full gap-1 overflow-hidden rounded-full bg-surface-elevated">
        {parts.map((p, i) => (
          <button
            key={p.label}
            type="button"
            aria-label={`${p.label} ${p.pct}%`}
            onPointerEnter={() => setActive(i)}
            onPointerLeave={() => setActive(null)}
            style={{
              width: `${p.pct}%`,
              backgroundColor: p.color,
              opacity: active === null || active === i ? 1 : 0.35,
              transition: "opacity 150ms ease",
            }}
            className="h-full rounded-full"
          />
        ))}
      </div>
    </div>
  );
}

function SemiCircleGauge({ config }: ComponentPreviewProps) {
  const [val, setVal] = useState(72);
  const accent = readStr(config, "accent", "#8fa2ff");
  const totalLen = Math.PI * 36;
  return (
    <button
      type="button"
      onClick={() => setVal((v) => (v >= 92 ? 24 : v + 22))}
      aria-label={`Speed gauge ${val} percent`}
      className="relative flex flex-col items-center"
    >
      <svg viewBox="0 0 96 54" className="h-16 w-28" aria-hidden="true">
        <path
          d="M 12 46 A 36 36 0 0 1 84 46"
          fill="none"
          stroke="var(--border-strong)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M 12 46 A 36 36 0 0 1 84 46"
          fill="none"
          stroke={accent}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={totalLen}
          strokeDashoffset={totalLen * (1 - val / 100)}
          style={{ transition: "stroke-dashoffset 360ms cubic-bezier(0.23,1,0.32,1)" }}
        />
      </svg>
      <span className="-mt-4 font-mono text-sm font-medium text-foreground tabular-nums">
        {val}%
      </span>
    </button>
  );
}

function MultiRingProgress({ config }: ComponentPreviewProps) {
  const [tick, setTick] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  const rings = [
    { r: 22, pct: tick % 2 === 0 ? 0.84 : 0.62, color: accent },
    { r: 15, pct: tick % 2 === 0 ? 0.66 : 0.91, color: "#34d399" },
    { r: 8, pct: tick % 2 === 0 ? 0.52 : 0.78, color: "#e0ad52" },
  ];
  return (
    <button
      type="button"
      onClick={() => setTick((t) => t + 1)}
      aria-label="Toggle activity rings"
      className="flex h-16 w-16 items-center justify-center"
    >
      <svg viewBox="0 0 56 56" className="h-16 w-16 -rotate-90" aria-hidden="true">
        {rings.map((ring) => {
          const c = 2 * Math.PI * ring.r;
          return (
            <g key={ring.r}>
              <circle cx="28" cy="28" r={ring.r} fill="none" stroke="var(--border)" strokeWidth="4" />
              <circle
                cx="28"
                cy="28"
                r={ring.r}
                fill="none"
                stroke={ring.color}
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={c}
                strokeDashoffset={c * (1 - ring.pct)}
                style={{ transition: "stroke-dashoffset 420ms cubic-bezier(0.23,1,0.32,1)" }}
              />
            </g>
          );
        })}
      </svg>
    </button>
  );
}

function TrendSparkline({ config }: ComponentPreviewProps) {
  const [replay, setReplay] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  const dur = Math.max(300, readNum(config, "duration", 680));
  return (
    <button
      type="button"
      onClick={() => setReplay((n) => n + 1)}
      aria-label="Replay sparkline stroke"
      className="block w-48 rounded-md border border-border-strong bg-stage p-3"
    >
      <svg key={replay} viewBox="0 0 160 44" className="h-11 w-full" fill="none" aria-hidden="true">
        <path
          d="M4 34 L28 28 L52 32 L78 18 L104 22 L130 10 L156 14"
          stroke={accent}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            strokeDasharray: 220,
            strokeDashoffset: 0,
            animation: `fx-stroke-draw ${dur}ms cubic-bezier(0.23,1,0.32,1) 1`,
          }}
        />
      </svg>
    </button>
  );
}

function LiveCounterTicker({ config }: ComponentPreviewProps) {
  const targets = [14820, 29410, 48205, 81904];
  const [idx, setIdx] = useState(0);
  const formatted = targets[idx]!.toLocaleString("en-US");
  return (
    <button
      type="button"
      onClick={() => setIdx((i) => (i + 1) % targets.length)}
      className="block rounded-md border border-border-strong bg-stage px-4 py-2.5 text-center"
    >
      <span className="block font-mono text-[9px] tracking-[0.14em] text-muted-foreground uppercase">
        {readStr(config, "label", "Active Users")}
      </span>
      <span
        key={idx}
        style={{ color: readStr(config, "accent", "#8fa2ff") }}
        className="fx-pop-now mt-0.5 block font-mono text-2xl font-medium tabular-nums"
      >
        {formatted}
      </span>
    </button>
  );
}

export const METRIC_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "spark-bar-tile": SparkBarTile,
  "kpi-delta-card": KpiDeltaCard,
  "uptime-block-strip": UptimeBlockStrip,
  "segmented-capacity-bar": SegmentedCapacityBar,
  "semi-circle-gauge": SemiCircleGauge,
  "multi-ring-progress": MultiRingProgress,
  "trend-sparkline": TrendSparkline,
  "live-counter-ticker": LiveCounterTicker,
};
