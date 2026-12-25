"use client";

import { useState, type ComponentType } from "react";
import type { ComponentPreviewProps } from "@/library/types";
import { readNum, readStr } from "@/library/packs/shared";

function OrbitalDots({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const dur = Math.round(1400 / readNum(config, "speed", 1));
  return (
    <div className="relative flex h-12 w-12 items-center justify-center" role="status" aria-label="Loading">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          style={{
            backgroundColor: accent,
            animation: `fx-orbit ${dur}ms linear ${-i * (dur / 3)}ms infinite`,
          }}
          className="absolute h-2.5 w-2.5 rounded-full"
        />
      ))}
    </div>
  );
}

function BarWave({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const dur = Math.round(900 / readNum(config, "speed", 1));
  return (
    <div className="flex h-10 items-center gap-1.5" role="status" aria-label="Processing">
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          style={{
            backgroundColor: accent,
            animation: `fx-bar-wave ${dur}ms ease-in-out ${i * 110}ms infinite`,
          }}
          className="h-8 w-1.5 origin-center rounded-full"
        />
      ))}
    </div>
  );
}

function PulseRing({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#52c48c");
  const dur = Math.round(1600 / readNum(config, "speed", 1));
  return (
    <div className="relative flex h-12 w-12 items-center justify-center" role="status" aria-label="Active">
      <span
        style={{
          borderColor: accent,
          animation: `fx-pulse-ring ${dur}ms cubic-bezier(0.23,1,0.32,1) infinite`,
        }}
        className="absolute inset-0 rounded-full border-2"
      />
      <span style={{ backgroundColor: accent }} className="h-3.5 w-3.5 rounded-full" />
    </div>
  );
}

function SkeletonShimmer({ config }: ComponentPreviewProps) {
  const dur = Math.round(1500 / readNum(config, "speed", 1));
  return (
    <div className="w-52 space-y-2.5" aria-busy="true" aria-label="Loading card">
      {[100, 78, 56].map((w, i) => (
        <div key={i} className="relative h-3 overflow-hidden rounded-full bg-surface-elevated" style={{ width: `${w}%` }}>
          <span
            aria-hidden="true"
            style={{
              background: "linear-gradient(90deg, transparent, color-mix(in srgb, var(--foreground) 14%, transparent), transparent)",
              animation: `fx-skeleton ${dur}ms linear ${i * 90}ms infinite`,
            }}
            className="absolute inset-0"
          />
        </div>
      ))}
    </div>
  );
}

function SpringProgress({ config }: ComponentPreviewProps) {
  const [pct, setPct] = useState(0.72);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-52 space-y-2.5">
      <div className="flex justify-between font-mono text-[10px] text-muted-foreground tabular-nums">
        <span>SYNCING</span>
        <span>{Math.round(pct * 100)}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-border">
        <div
          style={{
            backgroundColor: accent,
            transform: `scaleX(${pct})`,
            transformOrigin: "left center",
            transition: "transform 340ms cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}
          className="h-full w-full"
        />
      </div>
      <button
        type="button"
        onClick={() => setPct((p) => (p >= 0.95 ? 0.18 : Math.min(1, p + 0.24)))}
        className="font-mono text-[10px] text-foreground uppercase underline"
      >
        Advance
      </button>
    </div>
  );
}

function ArcGauge({ config }: ComponentPreviewProps) {
  const [value, setValue] = useState(68);
  const r = 20;
  const circ = 2 * Math.PI * r;
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button
      type="button"
      onClick={() => setValue((v) => (v >= 95 ? 20 : Math.min(100, v + 18)))}
      className="relative flex h-14 w-14 items-center justify-center"
      aria-label={`Gauge ${value} percent, click to step`}
    >
      <svg viewBox="0 0 48 48" className="h-14 w-14 -rotate-90" aria-hidden="true">
        <circle cx="24" cy="24" r={r} fill="none" stroke="var(--border-strong)" strokeWidth="3.5" />
        <circle
          cx="24"
          cy="24"
          r={r}
          fill="none"
          stroke={accent}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - value / 100)}
          style={{ transition: "stroke-dashoffset 360ms cubic-bezier(0.23,1,0.32,1)" }}
        />
      </svg>
      <span className="absolute font-mono text-[11px] text-foreground tabular-nums">
        {value}
      </span>
    </button>
  );
}

function TypingDots({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "var(--foreground)");
  const dur = Math.round(1100 / readNum(config, "speed", 1));
  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface-elevated px-4 py-2.5" role="status" aria-label="Typing">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          style={{
            backgroundColor: accent,
            animation: `fx-dot-bounce ${dur}ms ease-in-out ${i * 150}ms infinite`,
          }}
          className="h-1.5 w-1.5 rounded-full"
        />
      ))}
    </div>
  );
}

function RadarSweep({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#52c48c");
  const dur = Math.round(2000 / readNum(config, "speed", 1));
  return (
    <div className="relative h-14 w-14 overflow-hidden rounded-full border border-border-strong bg-stage" role="status" aria-label="Scanning">
      <span
        aria-hidden="true"
        style={{
          background: `conic-gradient(from 0deg, transparent 70%, ${accent}aa 100%)`,
          animation: `fx-radar ${dur}ms linear infinite`,
        }}
        className="absolute inset-0"
      />
      <span aria-hidden="true" className="absolute inset-2 rounded-full border border-border/60" />
      <span aria-hidden="true" style={{ backgroundColor: accent }} className="absolute top-1/2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full" />
    </div>
  );
}

function CheckDrawLoader({ config }: ComponentPreviewProps) {
  const [replay, setReplay] = useState(0);
  const accent = readStr(config, "accent", "#52c48c");
  return (
    <button
      type="button"
      onClick={() => setReplay((n) => n + 1)}
      aria-label="Replay success checkmark"
      className="fx-press-btn flex h-12 w-12 items-center justify-center rounded-full border border-border-strong bg-surface-elevated"
    >
      <svg key={replay} viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
        <path
          d="M5 12.5l4.2 4.2L19 7"
          stroke={accent}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="fx-check-path"
        />
      </svg>
    </button>
  );
}

function UploadArrowLoader({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const dur = Math.round(1150 / readNum(config, "speed", 1));
  return (
    <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-lg border border-border-strong bg-surface-elevated" role="status" aria-label="Uploading">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" style={{ color: accent, animation: `fx-upload-arrow ${dur}ms cubic-bezier(0.23,1,0.32,1) infinite` }} aria-hidden="true">
        <path d="M12 17V5m0 0l-5 5m5-5l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function PrismReticleLoader({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const speed = Math.max(0.25, readNum(config, "speed", 1));
  const label = readStr(config, "label", "Calibrating");
  const spinDur = Math.round(1150 / speed);
  const revDur = Math.round(2200 / speed);
  const outerDur = Math.round(9000 / speed);
  const orbitDur = Math.round(1600 / speed);
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center gap-3 text-foreground"
    >
      <div aria-hidden="true" className="relative flex h-16 w-16 items-center justify-center">
        <span
          style={{
            background: `radial-gradient(circle, ${accent}44 0%, transparent 68%)`,
            animation: `vx-loader-pulse ${Math.round(1800 / speed)}ms ease-in-out infinite`,
          }}
          className="absolute inset-0 rounded-full"
        />
        <span
          style={{ animation: `vx-loader-spin ${outerDur}ms linear infinite` }}
          className="absolute inset-0 rounded-full border border-dashed border-border-strong"
        />
        <span
          style={{
            background: `conic-gradient(from 0deg, transparent 0deg, transparent 210deg, ${accent} 340deg, var(--foreground) 360deg)`,
            WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))",
            mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))",
            animation: `vx-loader-spin ${spinDur}ms cubic-bezier(0.55,0.12,0.35,0.88) infinite`,
          }}
          className="absolute inset-1 rounded-full"
        />
        <span
          style={{
            borderTopColor: accent,
            borderBottomColor: accent,
            animation: `vx-loader-spin-rev ${revDur}ms linear infinite`,
          }}
          className="absolute inset-2.5 rounded-full border border-transparent"
        />
        <span
          style={{ animation: `vx-loader-spin ${orbitDur}ms linear infinite` }}
          className="absolute inset-1"
        >
          <span
            style={{ backgroundColor: accent, boxShadow: `0 0 10px ${accent}` }}
            className="absolute -top-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full"
          />
        </span>
        <span
          style={{
            borderColor: accent,
            animation: `vx-loader-core ${Math.round(2100 / speed)}ms ease-in-out infinite`,
          }}
          className="h-2.5 w-2.5 rotate-45 rounded-[2px] border bg-foreground"
        />
      </div>
      <span className="font-mono text-[9px] tracking-[0.18em] text-muted-foreground uppercase">
        {label}
      </span>
    </div>
  );
}

export const FEEDBACK_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "orbital-dots-loader": OrbitalDots,
  "bar-wave-loader": BarWave,
  "pulse-ring-indicator": PulseRing,
  "skeleton-shimmer": SkeletonShimmer,
  "spring-progress-bar": SpringProgress,
  "arc-gauge-meter": ArcGauge,
  "typing-dots-bubble": TypingDots,
  "radar-sweep-loader": RadarSweep,
  "check-draw-success": CheckDrawLoader,
  "upload-arrow-loader": UploadArrowLoader,
  "prism-reticle-loader": PrismReticleLoader,
};
