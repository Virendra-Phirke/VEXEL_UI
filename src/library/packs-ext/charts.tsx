"use client";

import { useState, type ComponentType } from "react";
import type { ComponentPreviewProps } from "@/library/types";
import { readStr } from "@/library/packs/shared";

function ChartVerticalBars({ config }: ComponentPreviewProps) {
  const [flip, setFlip] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  const vals = flip ? [0.85, 0.42, 0.65, 0.94, 0.35, 0.72] : [0.35, 0.64, 0.9, 0.5, 0.96, 0.68];
  return (
    <button type="button" onClick={() => setFlip((f) => !f)} aria-label="Toggle vertical bars" className="flex h-14 w-40 items-end gap-1.5">
      {vals.map((v, i) => (
        <span key={i} style={{ backgroundColor: accent, transform: `scaleY(${v})`, transformOrigin: "bottom", transition: "transform 260ms cubic-bezier(0.23,1,0.32,1)" }} className="h-full flex-1 rounded-xs" />
      ))}
    </button>
  );
}

function ChartHorizontalBars({ config }: ComponentPreviewProps) {
  const [flip, setFlip] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  const rows = flip ? [["API", 0.52], ["Web", 0.88], ["CLI", 0.66]] as const : [["API", 0.9], ["Web", 0.6], ["CLI", 0.4]] as const;
  return (
    <button type="button" onClick={() => setFlip((f) => !f)} aria-label="Toggle horizontal bars" className="w-44 space-y-2">
      {rows.map(([label, v]) => (
        <span key={label} className="flex items-center gap-2 font-mono text-[9px] text-muted-foreground">
          <span className="w-6 text-left">{label}</span>
          <span className="block h-2 flex-1 overflow-hidden rounded-full bg-border">
            <span style={{ backgroundColor: accent, transform: `scaleX(${v})`, transformOrigin: "left", transition: "transform 240ms ease" }} className="block h-full w-full" />
          </span>
        </span>
      ))}
    </button>
  );
}

function ChartStackedBars({ config }: ComponentPreviewProps) {
  const [flip, setFlip] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  const cols = flip ? [[0.4, 0.35], [0.55, 0.25], [0.3, 0.5], [0.65, 0.2]] : [[0.3, 0.45], [0.45, 0.3], [0.5, 0.35], [0.25, 0.4]];
  return (
    <button type="button" onClick={() => setFlip((f) => !f)} aria-label="Toggle stacked bars" className="flex h-14 w-36 items-end gap-2">
      {cols.map(([a, b], i) => (
        <span key={i} className="flex h-full flex-1 flex-col justify-end gap-0.5">
          <span style={{ backgroundColor: "#34d399", transform: `scaleY(${b})`, transformOrigin: "bottom", transition: "transform 240ms ease" }} className="h-1/2 w-full rounded-t-xs" />
          <span style={{ backgroundColor: accent, transform: `scaleY(${a})`, transformOrigin: "bottom", transition: "transform 240ms ease" }} className="h-1/2 w-full rounded-b-xs" />
        </span>
      ))}
    </button>
  );
}

function ChartGroupedBars({ config }: ComponentPreviewProps) {
  const [flip, setFlip] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  const pairs = flip ? [[0.8, 0.5], [0.45, 0.9], [0.7, 0.6]] : [[0.5, 0.85], [0.9, 0.55], [0.6, 0.78]];
  return (
    <button type="button" onClick={() => setFlip((f) => !f)} aria-label="Toggle grouped bars" className="flex h-14 w-40 items-end justify-between gap-3">
      {pairs.map(([a, b], i) => (
        <span key={i} className="flex h-full flex-1 items-end gap-0.5">
          <span style={{ backgroundColor: accent, transform: `scaleY(${a})`, transformOrigin: "bottom", transition: "transform 240ms ease" }} className="h-full flex-1 rounded-t-xs" />
          <span style={{ backgroundColor: "var(--border-strong)", transform: `scaleY(${b})`, transformOrigin: "bottom", transition: "transform 240ms ease" }} className="h-full flex-1 rounded-t-xs" />
        </span>
      ))}
    </button>
  );
}

function ChartDivergingBars({ config }: ComponentPreviewProps) {
  const [flip, setFlip] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  const vals = flip ? [-0.6, 0.85, -0.35, 0.55] : [0.75, -0.5, 0.4, -0.85];
  return (
    <button type="button" onClick={() => setFlip((f) => !f)} aria-label="Toggle diverging bars" className="relative flex w-44 flex-col gap-1.5">
      <span className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-border-strong" />
      {vals.map((v, i) => (
        <span key={i} className="relative block h-2 w-full">
          <span
            style={{
              backgroundColor: v >= 0 ? accent : "#f06464",
              left: v >= 0 ? "50%" : `${50 - Math.abs(v) * 50}%`,
              width: `${Math.abs(v) * 50}%`,
            }}
            className="absolute inset-y-0 rounded-full"
          />
        </span>
      ))}
    </button>
  );
}

function ChartWaterfallSteps({ config }: ComponentPreviewProps) {
  const [alt, setAlt] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  const steps = alt ? [[0, 30], [26, 24], [48, -16], [34, 42]] : [[0, 22], [20, 32], [50, -14], [38, 36]];
  return (
    <button type="button" onClick={() => setAlt((a) => !a)} aria-label="Toggle waterfall chart" className="flex h-14 w-44 items-end gap-2 border-b border-border-strong pb-1">
      {steps.map(([bottom, delta], i) => (
        <span key={i} className="relative h-full flex-1">
          <span
            style={{
              bottom: `${bottom}%`,
              height: `${Math.abs(delta!)}%`,
              backgroundColor: i === 3 ? "var(--foreground)" : delta! >= 0 ? accent : "#f06464",
            }}
            className="absolute inset-x-0 rounded-[2px]"
          />
        </span>
      ))}
    </button>
  );
}

function ChartLollipop({ config }: ComponentPreviewProps) {
  const [flip, setFlip] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  const vals = flip ? [0.78, 0.35, 0.9, 0.55, 0.68] : [0.42, 0.85, 0.6, 0.95, 0.48];
  return (
    <button type="button" onClick={() => setFlip((f) => !f)} aria-label="Toggle lollipop plot" className="flex h-14 w-40 items-end justify-between border-b border-border-strong px-2">
      {vals.map((v, i) => (
        <span key={i} style={{ transform: `translateY(-${Math.round(v * 34)}px)`, transition: "transform 260ms cubic-bezier(0.34,1.56,0.64,1)" }} className="relative flex flex-col items-center">
          <span style={{ backgroundColor: accent }} className="h-2.5 w-2.5 rounded-full" />
          <span style={{ backgroundColor: `${accent}70` }} className="h-9 w-[2px]" />
        </span>
      ))}
    </button>
  );
}

function ChartDumbbellRange({ config }: ComponentPreviewProps) {
  const [flip, setFlip] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  const rows = flip ? [[15, 65], [30, 82], [12, 48]] : [[22, 78], [40, 90], [8, 56]];
  return (
    <button type="button" onClick={() => setFlip((f) => !f)} aria-label="Toggle dumbbell range" className="w-44 space-y-3">
      {rows.map(([a, b], i) => (
        <span key={i} className="relative flex h-2 items-center">
          <span className="h-px w-full bg-border" />
          <span style={{ left: `${a}%`, width: `${b! - a!}%`, backgroundColor: accent }} className="absolute h-0.5" />
          <span style={{ left: `${a}%` }} className="absolute h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-border-strong bg-stage" />
          <span style={{ left: `${b}%`, backgroundColor: accent }} className="absolute h-2.5 w-2.5 -translate-x-1/2 rounded-full" />
        </span>
      ))}
    </button>
  );
}

function ChartDonutRing({ config }: ComponentPreviewProps) {
  const [pct, setPct] = useState(68);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setPct((p) => (p === 68 ? 84 : 68))} aria-label="Toggle donut chart" className="flex items-center gap-3">
      <span style={{ background: `conic-gradient(${accent} 0% ${pct}%, var(--border-strong) ${pct}% 100%)` }} className="relative flex h-14 w-14 items-center justify-center rounded-full">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-stage font-mono text-[10px] text-foreground tabular-nums">{pct}%</span>
      </span>
    </button>
  );
}

function ChartPieWedge({ config }: ComponentPreviewProps) {
  const [slice, setSlice] = useState(35);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setSlice((s) => (s === 35 ? 62 : 35))} aria-label="Toggle pie wedge" className="flex items-center gap-3">
      <span
        style={{ background: `conic-gradient(${accent} 0% ${slice}%, #34d399 ${slice}% 78%, var(--border-strong) 78% 100%)` }}
        className="h-14 w-14 rounded-full border border-stage"
      />
      <span className="font-mono text-[9px] text-muted-foreground tabular-nums">{slice}% / {78 - slice}%</span>
    </button>
  );
}

function ChartSemiGauge({ config }: ComponentPreviewProps) {
  const [pct, setPct] = useState(0.72);
  const accent = readStr(config, "accent", "#8fa2ff");
  const len = 113;
  return (
    <button type="button" onClick={() => setPct((p) => (p > 0.6 ? 0.36 : 0.72))} aria-label="Toggle semicircle gauge" className="flex flex-col items-center">
      <svg viewBox="0 0 90 50" className="h-12 w-24" fill="none" aria-hidden="true">
        <path d="M9 44 A36 36 0 0 1 81 44" stroke="var(--border-strong)" strokeWidth="7" strokeLinecap="round" />
        <path d="M9 44 A36 36 0 0 1 81 44" stroke={accent} strokeWidth="7" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - pct)} style={{ transition: "stroke-dashoffset 280ms ease" }} />
      </svg>
      <span className="-mt-3 font-mono text-[10px] text-foreground tabular-nums">{Math.round(pct * 100)}%</span>
    </button>
  );
}

function ChartRadialBars({ config }: ComponentPreviewProps) {
  const [flip, setFlip] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  const rings = [[23, flip ? 0.45 : 0.82, accent], [16, flip ? 0.88 : 0.56, "#34d399"], [9, flip ? 0.65 : 0.38, "#e0ad52"]] as const;
  return (
    <button type="button" onClick={() => setFlip((f) => !f)} aria-label="Toggle radial rings" className="flex h-16 w-16 items-center justify-center">
      <svg viewBox="0 0 60 60" className="h-16 w-16 -rotate-90" aria-hidden="true">
        {rings.map(([r, p, col]) => {
          const c = 2 * Math.PI * r;
          return (
            <circle key={r} cx="30" cy="30" r={r} fill="none" stroke={col} strokeWidth="4" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - p)} style={{ transition: "stroke-dashoffset 320ms ease" }} />
          );
        })}
      </svg>
    </button>
  );
}

function ChartLineArea({ config }: ComponentPreviewProps) {
  const [flip, setFlip] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  const d = flip ? "M4 34 Q30 14 58 26 T112 10 T156 18" : "M4 30 Q36 38 64 16 T118 28 T156 10";
  return (
    <button type="button" onClick={() => setFlip((f) => !f)} aria-label="Toggle area curve" className="w-44 rounded border border-border-strong bg-stage p-2">
      <svg viewBox="0 0 160 44" className="h-10 w-full" fill="none" aria-hidden="true">
        <path d={`${d} V42 H4 Z`} fill={`${accent}28`} />
        <path d={d} stroke={accent} strokeWidth="2" strokeLinecap="round" />
      </svg>
    </button>
  );
}

function ChartMultiSeries({ config }: ComponentPreviewProps) {
  const [showB, setShowB] = useState(true);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setShowB((b) => !b)} aria-label="Toggle secondary series" className="w-44 rounded border border-border-strong bg-stage p-2">
      <svg viewBox="0 0 160 40" className="h-9 w-full" fill="none" aria-hidden="true">
        <path d="M4 30 L40 20 L80 24 L120 10 L156 14" stroke={accent} strokeWidth="2" strokeLinecap="round" />
        {showB && <path d="M4 22 L40 28 L80 14 L120 18 L156 8" stroke="#34d399" strokeWidth="1.5" strokeDasharray="4 3" />}
      </svg>
    </button>
  );
}

function ChartStepLine({ config }: ComponentPreviewProps) {
  const [flip, setFlip] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  const d = flip ? "M4 30 H34 V14 H70 V26 H110 V10 H156" : "M4 34 H30 V22 H62 V28 H96 V12 H128 V18 H156";
  return (
    <button type="button" onClick={() => setFlip((f) => !f)} aria-label="Toggle step line" className="w-44 rounded border border-border-strong bg-stage p-2">
      <svg viewBox="0 0 160 40" className="h-9 w-full" fill="none" aria-hidden="true">
        <path d={d} stroke={accent} strokeWidth="2" />
      </svg>
    </button>
  );
}

function ChartSplineDots({ config }: ComponentPreviewProps) {
  const [hi, setHi] = useState(2);
  const accent = readStr(config, "accent", "#8fa2ff");
  const pts: [number, number][] = [[12, 28], [46, 16], [80, 10], [114, 24], [148, 12]];
  return (
    <button type="button" onClick={() => setHi((h) => (h + 1) % pts.length)} aria-label="Cycle active marker" className="w-44 rounded border border-border-strong bg-stage p-2">
      <svg viewBox="0 0 160 36" className="h-9 w-full" fill="none" aria-hidden="true">
        <polyline points={pts.map((p) => p.join(",")).join(" ")} stroke={accent} strokeWidth="1.5" />
        {pts.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i === hi ? 4.5 : 2.5} fill={i === hi ? "var(--foreground)" : accent} />
        ))}
      </svg>
    </button>
  );
}

function ChartCandlestick({ config }: ComponentPreviewProps) {
  const [flip, setFlip] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  const bars = flip ? [[6, 26, 14, true], [12, 28, 10, false], [4, 22, 16, true], [10, 30, 12, false]] : [[10, 24, 14, false], [4, 26, 18, true], [12, 30, 12, true], [6, 20, 12, false]];
  return (
    <button type="button" onClick={() => setFlip((f) => !f)} aria-label="Toggle candlestick" className="flex h-12 w-36 items-end justify-between rounded border border-border-strong bg-stage px-4 py-1.5">
      {bars.map(([top, bottom, body, up], i) => (
        <span key={i} className="relative flex h-full w-3 items-center justify-center">
          <span className="h-full w-px bg-border-strong" />
          <span style={{ top: `${top as number}px`, height: `${body as number}px`, bottom: `${40 - (bottom as number)}px`, backgroundColor: up ? "#34d399" : accent }} className="absolute w-2 rounded-[1px]" />
        </span>
      ))}
    </button>
  );
}

function ChartOhlcBars({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const rows = [[8, 14, 28, 22], [6, 20, 30, 10], [10, 16, 26, 20], [4, 10, 24, 16], [12, 22, 32, 18]];
  return (
    <div className="flex h-12 w-40 items-center justify-between rounded border border-border-strong bg-stage px-3">
      <svg viewBox="0 0 120 36" className="h-9 w-full" fill="none" aria-hidden="true">
        {rows.map(([hi, o, lo, c], i) => {
          const x = 12 + i * 24;
          return (
            <g key={i} stroke={c! <= o! ? "#34d399" : accent} strokeWidth="2">
              <line x1={x} y1={hi} x2={x} y2={lo} />
              <line x1={x - 5} y1={o} x2={x} y2={o} />
              <line x1={x} y1={c} x2={x + 5} y2={c} />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function ChartHeatmapGrid({ config }: ComponentPreviewProps) {
  const [inv, setInv] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  const vals = [0.2, 0.5, 0.9, 0.3, 0.7, 0.4, 1, 0.6, 0.25, 0.8, 0.55, 0.35, 0.95, 0.45, 0.75, 0.15, 0.65, 0.5, 0.85, 0.3, 0.9];
  return (
    <button type="button" onClick={() => setInv((v) => !v)} aria-label="Invert heatmap" className="grid grid-cols-7 gap-1 rounded border border-border-strong bg-stage p-2">
      {vals.map((v, i) => (
        <span key={i} style={{ backgroundColor: accent, opacity: inv ? 1.1 - v : v }} className="h-3 w-3 rounded-[2px] transition-opacity" />
      ))}
    </button>
  );
}

function ChartContributionStrip({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#34d399");
  const lv = [1, 2, 0, 3, 2, 1, 3, 3, 1, 0, 2, 3, 2, 1];
  return (
    <div className="flex gap-1 rounded border border-border-strong bg-stage p-2">
      {lv.map((v, i) => (
        <span key={i} style={{ backgroundColor: v === 0 ? "var(--border)" : accent, opacity: v === 0 ? 1 : 0.3 + v * 0.23 }} className="h-6 w-2 rounded-[2px]" />
      ))}
    </div>
  );
}

function ChartTreemapTiles({ config }: ComponentPreviewProps) {
  const [sel, setSel] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="grid h-14 w-44 grid-cols-3 gap-1">
      <button type="button" onClick={() => setSel(0)} style={{ backgroundColor: accent, opacity: sel === 0 ? 1 : 0.55 }} className="col-span-2 rounded-xs font-mono text-[9px] text-[#0a0b0e]">58%</button>
      <div className="grid grid-rows-2 gap-1">
        <button type="button" onClick={() => setSel(1)} style={{ backgroundColor: "#34d399", opacity: sel === 1 ? 1 : 0.5 }} className="rounded-xs font-mono text-[8px] text-[#0a0b0e]">26%</button>
        <button type="button" onClick={() => setSel(2)} style={{ backgroundColor: "#e0ad52", opacity: sel === 2 ? 1 : 0.5 }} className="rounded-xs font-mono text-[8px] text-[#0a0b0e]">16%</button>
      </div>
    </div>
  );
}

function ChartWaffleMatrix({ config }: ComponentPreviewProps) {
  const [pct, setPct] = useState(16);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setPct((p) => (p === 16 ? 21 : 16))} aria-label="Toggle waffle percentage" className="flex items-center gap-3">
      <span className="grid grid-cols-5 gap-0.5">
        {Array.from({ length: 25 }, (_, i) => (
          <span key={i} style={{ backgroundColor: i < pct ? accent : "var(--border)" }} className="h-2.5 w-2.5 rounded-[1px]" />
        ))}
      </span>
      <span className="font-mono text-xs text-foreground tabular-nums">{pct * 4}%</span>
    </button>
  );
}

function ChartFunnelTiers({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const tiers = [1, 0.78, 0.54, 0.34];
  return (
    <div className="flex w-40 flex-col items-center gap-1">
      {tiers.map((w, i) => (
        <span key={i} style={{ backgroundColor: accent, transform: `scaleX(${w})`, opacity: 1 - i * 0.18 }} className="h-2.5 w-full rounded-xs" />
      ))}
    </div>
  );
}

function ChartPyramidTiers({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const tiers = [0.28, 0.52, 0.76, 1];
  return (
    <div className="flex w-36 flex-col items-center gap-1">
      {tiers.map((w, i) => (
        <span key={i} style={{ backgroundColor: accent, transform: `scaleX(${w})`, opacity: 0.4 + i * 0.2 }} className="h-2.5 w-full rounded-xs" />
      ))}
    </div>
  );
}

function ChartRadarPolygon({ config }: ComponentPreviewProps) {
  const [flip, setFlip] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  const pts = flip ? "50,20 74,40 64,72 34,62 24,36" : "50,10 82,34 68,74 30,72 18,34";
  return (
    <button type="button" onClick={() => setFlip((f) => !f)} aria-label="Toggle pentagon radar" className="h-16 w-16">
      <svg viewBox="0 0 100 90" className="h-16 w-16" aria-hidden="true">
        <polygon points="50,8 88,36 74,80 26,80 12,36" fill="none" stroke="var(--border-strong)" strokeWidth="1.5" />
        <polygon points={pts} fill={`${accent}44`} stroke={accent} strokeWidth="2" />
      </svg>
    </button>
  );
}

function ChartHexRadar({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#34d399");
  return (
    <svg viewBox="0 0 100 90" className="h-16 w-16" aria-hidden="true">
      <polygon points="50,6 86,25 86,65 50,84 14,65 14,25" fill="none" stroke="var(--border-strong)" strokeWidth="1.5" />
      <polygon points="50,18 76,30 70,60 50,74 24,58 28,28" fill={`${accent}38`} stroke={accent} strokeWidth="2" />
    </svg>
  );
}

function ChartBulletTarget({ config }: ComponentPreviewProps) {
  const [val, setVal] = useState(0.72);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setVal((v) => (v > 0.8 ? 0.54 : 0.88))} aria-label="Toggle bullet target" className="relative h-5 w-44 overflow-hidden rounded bg-border">
      <span className="absolute inset-y-0 left-0 w-3/4 bg-surface-elevated" />
      <span style={{ backgroundColor: accent, transform: `scaleX(${val})`, transformOrigin: "left", transition: "transform 240ms ease" }} className="absolute inset-y-1.5 right-0 left-0" />
      <span style={{ left: "80%" }} className="absolute inset-y-0 w-0.5 bg-foreground" />
    </button>
  );
}

function ChartThresholdLine({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const vals = [0.45, 0.82, 0.58, 0.94, 0.62];
  return (
    <div className="relative flex h-12 w-40 items-end gap-1.5">
      <span className="pointer-events-none absolute right-0 bottom-[72%] left-0 border-t border-dashed border-danger" />
      {vals.map((v, i) => (
        <span key={i} style={{ backgroundColor: v > 0.72 ? "#f06464" : accent, transform: `scaleY(${v})`, transformOrigin: "bottom" }} className="h-full flex-1 rounded-xs" />
      ))}
    </div>
  );
}

function ChartSignalStrength({ config }: ComponentPreviewProps) {
  const [lvl, setLvl] = useState(4);
  const accent = readStr(config, "accent", "#34d399");
  return (
    <button type="button" onClick={() => setLvl((l) => (l % 5) + 1)} aria-label="Cycle signal bars" className="flex h-10 items-end gap-1.5">
      {[0.25, 0.44, 0.62, 0.82, 1].map((h, i) => (
        <span key={i} style={{ backgroundColor: i < lvl ? accent : "var(--border)", transform: `scaleY(${h})`, transformOrigin: "bottom" }} className="h-full w-2.5 rounded-xs" />
      ))}
    </button>
  );
}

function ChartBatteryCells({ config }: ComponentPreviewProps) {
  const [cells, setCells] = useState(3);
  const accent = readStr(config, "accent", "#34d399");
  return (
    <button type="button" onClick={() => setCells((c) => (c % 4) + 1)} aria-label="Cycle battery level" className="flex items-center gap-0.5">
      <span className="flex gap-1 rounded border border-border-strong bg-stage p-1">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} style={{ backgroundColor: i < cells ? (cells === 1 ? "#f06464" : accent) : "var(--border)" }} className="h-6 w-4 rounded-[2px]" />
        ))}
      </span>
      <span className="h-3 w-1 rounded-r bg-border-strong" />
    </button>
  );
}

function ChartGanttTimeline({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="relative w-44 space-y-2 rounded border border-border-strong bg-stage p-2.5">
      <span className="pointer-events-none absolute inset-y-0 left-1/3 w-px bg-border" />
      <span className="pointer-events-none absolute inset-y-0 left-2/3 w-px bg-border" />
      <span style={{ backgroundColor: accent, marginLeft: "0%", width: "48%" }} className="block h-2 rounded-full" />
      <span style={{ backgroundColor: "#34d399", marginLeft: "26%", width: "52%" }} className="block h-2 rounded-full" />
      <span style={{ backgroundColor: "#e0ad52", marginLeft: "52%", width: "40%" }} className="block h-2 rounded-full" />
    </div>
  );
}

function ChartDotDistribution({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const xs = [12, 24, 30, 56, 62, 70, 96, 118, 126, 144];
  return (
    <div className="relative flex h-8 w-44 items-center rounded border border-border-strong bg-stage px-2">
      <span className="h-px w-full bg-border" />
      {xs.map((x, i) => (
        <span key={i} style={{ left: `${(x / 160) * 100}%`, backgroundColor: accent, opacity: 0.45 + (i % 3) * 0.2 }} className="absolute h-2.5 w-2.5 -translate-x-1/2 rounded-full" />
      ))}
    </div>
  );
}

function ChartScatterPlot({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const pts = [[18, 30], [32, 22], [48, 28], [66, 16], [86, 20], [108, 12], [126, 14], [142, 8]];
  return (
    <div className="w-44 rounded border border-border-strong bg-stage p-1.5">
      <svg viewBox="0 0 156 38" className="h-9 w-full" aria-hidden="true">
        <line x1="8" y1="34" x2="152" y2="34" stroke="var(--border-strong)" strokeWidth="1" />
        <line x1="8" y1="4" x2="8" y2="34" stroke="var(--border-strong)" strokeWidth="1" />
        {pts.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3" fill={accent} opacity="0.82" />
        ))}
      </svg>
    </div>
  );
}

function ChartBubblePlot({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const bubbles = [[28, 24, 6], [64, 16, 10], [102, 26, 8], [132, 14, 5]];
  return (
    <svg viewBox="0 0 160 40" className="h-10 w-44 rounded border border-border-strong bg-stage" aria-hidden="true">
      {bubbles.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={`${accent}40`} stroke={accent} strokeWidth="1.5" />
      ))}
    </svg>
  );
}

function ChartBoxWhisker({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <svg viewBox="0 0 160 36" className="h-9 w-44 rounded border border-border-strong bg-stage" aria-hidden="true">
      <line x1="20" y1="18" x2="140" y2="18" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="20" y1="12" x2="20" y2="24" stroke="var(--muted-foreground)" strokeWidth="1.5" />
      <line x1="140" y1="12" x2="140" y2="24" stroke="var(--muted-foreground)" strokeWidth="1.5" />
      <rect x="52" y="9" width="56" height="18" rx="2" fill={`${accent}36`} stroke={accent} strokeWidth="1.5" />
      <line x1="82" y1="9" x2="82" y2="27" stroke="var(--foreground)" strokeWidth="2" />
    </svg>
  );
}

function ChartSparkBand({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <svg viewBox="0 0 160 40" className="h-10 w-44 rounded border border-border-strong bg-stage" fill="none" aria-hidden="true">
      <path d="M4 12 L40 8 L80 14 L120 6 L156 10 V24 L120 20 L80 28 L40 24 L4 28 Z" fill={`${accent}22`} />
      <path d="M4 20 L40 16 L80 21 L120 13 L156 17" stroke={accent} strokeWidth="2" />
    </svg>
  );
}

function ChartSegmentedBar({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 space-y-2">
      <div className="flex h-3 w-full gap-0.5 overflow-hidden rounded-full">
        <span style={{ backgroundColor: accent, width: "44%" }} className="h-full" />
        <span style={{ backgroundColor: "#34d399", width: "26%" }} className="h-full" />
        <span style={{ backgroundColor: "#e0ad52", width: "18%" }} className="h-full" />
        <span className="h-full flex-1 bg-border-strong" />
      </div>
      <div className="flex justify-between font-mono text-[8px] text-muted-foreground">
        <span>JS 44%</span><span>CSS 26%</span><span>SVG 18%</span>
      </div>
    </div>
  );
}

function ChartMarimekkoGrid({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex h-12 w-44 gap-0.5">
      <div className="flex w-1/2 flex-col gap-0.5">
        <span style={{ backgroundColor: accent }} className="flex-[2] rounded-xs" />
        <span className="flex-1 rounded-xs bg-border-strong" />
      </div>
      <div className="flex w-1/3 flex-col gap-0.5">
        <span style={{ backgroundColor: "#34d399" }} className="flex-1 rounded-xs opacity-80" />
        <span style={{ backgroundColor: accent }} className="flex-[2] rounded-xs opacity-45" />
      </div>
      <span style={{ backgroundColor: "#e0ad52" }} className="flex-1 rounded-xs opacity-75" />
    </div>
  );
}

function ChartPolarCoxcomb({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <svg viewBox="0 0 80 80" className="h-14 w-14" aria-hidden="true">
      <path d="M40,40 L40,8 A32,32 0 0,1 68,26 Z" fill={accent} opacity="0.9" />
      <path d="M40,40 L60,28 A22,22 0 0,1 58,56 Z" fill="#34d399" opacity="0.78" />
      <path d="M40,40 L52,54 A18,18 0 0,1 26,52 Z" fill="#e0ad52" opacity="0.75" />
      <path d="M40,40 L20,56 A26,26 0 0,1 40,14 Z" fill={accent} opacity="0.35" />
    </svg>
  );
}

function ChartHorizonBand({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <svg viewBox="0 0 160 28" className="h-7 w-44 overflow-hidden rounded border border-border-strong bg-stage" aria-hidden="true">
      <path d="M0 28 Q30 6 60 18 T120 8 T160 16 V28 Z" fill={`${accent}44`} />
      <path d="M0 28 Q30 16 60 22 T120 14 T160 22 V28 Z" fill={accent} opacity="0.7" />
    </svg>
  );
}

export const CHART_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "chart-vertical-bars": ChartVerticalBars,
  "chart-horizontal-bars": ChartHorizontalBars,
  "chart-stacked-bars": ChartStackedBars,
  "chart-grouped-bars": ChartGroupedBars,
  "chart-diverging-bars": ChartDivergingBars,
  "chart-waterfall-steps": ChartWaterfallSteps,
  "chart-lollipop": ChartLollipop,
  "chart-dumbbell-range": ChartDumbbellRange,
  "chart-donut-ring": ChartDonutRing,
  "chart-pie-wedge": ChartPieWedge,
  "chart-semi-gauge": ChartSemiGauge,
  "chart-radial-bars": ChartRadialBars,
  "chart-line-area": ChartLineArea,
  "chart-multi-series": ChartMultiSeries,
  "chart-step-line": ChartStepLine,
  "chart-spline-dots": ChartSplineDots,
  "chart-candlestick": ChartCandlestick,
  "chart-ohlc-bars": ChartOhlcBars,
  "chart-heatmap-grid": ChartHeatmapGrid,
  "chart-contribution-strip": ChartContributionStrip,
  "chart-treemap-tiles": ChartTreemapTiles,
  "chart-waffle-matrix": ChartWaffleMatrix,
  "chart-funnel-tiers": ChartFunnelTiers,
  "chart-pyramid-tiers": ChartPyramidTiers,
  "chart-radar-polygon": ChartRadarPolygon,
  "chart-hex-radar": ChartHexRadar,
  "chart-bullet-target": ChartBulletTarget,
  "chart-threshold-line": ChartThresholdLine,
  "chart-signal-strength": ChartSignalStrength,
  "chart-battery-cells": ChartBatteryCells,
  "chart-gantt-timeline": ChartGanttTimeline,
  "chart-dot-distribution": ChartDotDistribution,
  "chart-scatter-plot": ChartScatterPlot,
  "chart-bubble-plot": ChartBubblePlot,
  "chart-box-whisker": ChartBoxWhisker,
  "chart-spark-band": ChartSparkBand,
  "chart-segmented-bar": ChartSegmentedBar,
  "chart-marimekko-grid": ChartMarimekkoGrid,
  "chart-polar-coxcomb": ChartPolarCoxcomb,
  "chart-horizon-band": ChartHorizonBand,
};
