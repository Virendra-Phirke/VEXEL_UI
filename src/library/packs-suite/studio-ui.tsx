"use client";

import { useState } from "react";
import type { ComponentPreviewProps } from "@/library/types";
import { nextAccent, nextSecondary, type PreviewMap } from "@/library/packs-next/next-shared";

function BezierCurvePad({ config }: ComponentPreviewProps) {
  const [p1, setP1] = useState(23);
  const [p2, setP2] = useState(68);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-60 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <svg viewBox="0 0 100 60" className="h-16 w-full rounded bg-stage" fill="none">
        <line x1="8" y1="52" x2={p1} y2="10" stroke="var(--border-strong)" strokeDasharray="3 2" />
        <line x1="92" y1="8" x2={p2} y2="50" stroke="var(--border-strong)" strokeDasharray="3 2" />
        <path d={`M8 52 C${p1} 10, ${p2} 50, 92 8`} stroke={a} strokeWidth="2.5" />
        <circle cx={p1} cy="10" r="3.5" fill={a} />
        <circle cx={p2} cy="50" r="3.5" fill={a} />
      </svg>
      <div className="flex gap-2">
        <input type="range" min={8} max={92} value={p1} onChange={(e) => setP1(Number(e.target.value))} aria-label="Control point 1" className="flux-slider" />
        <input type="range" min={8} max={92} value={p2} onChange={(e) => setP2(Number(e.target.value))} aria-label="Control point 2" className="flux-slider" />
      </div>
      <div className="font-mono text-[8px] text-muted-foreground">cubic-bezier({(p1 / 100).toFixed(2)}, 0.90, {(p2 / 100).toFixed(2)}, 0.15)</div>
    </div>
  );
}

function ShadowGlowBuilder({ config }: ComponentPreviewProps) {
  const [blur, setBlur] = useState(22);
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="w-60 space-y-3 rounded-xl border border-border-strong bg-surface p-3 text-center">
      <div className="flex h-16 items-center justify-center rounded-lg bg-stage">
        <span style={{ boxShadow: `0 8px ${blur}px ${a}66`, borderColor: a }} className="rounded-lg border bg-surface px-4 py-1.5 font-mono text-[9px] text-foreground">
          {blur}px blur
        </span>
      </div>
      <input type="range" min={0} max={44} value={blur} onChange={(e) => setBlur(Number(e.target.value))} aria-label="Shadow blur pixels" className="flux-slider" />
    </div>
  );
}

function GradientStopBar({ config }: ComponentPreviewProps) {
  const [stop, setStop] = useState(50);
  const a = nextAccent(config, "#8fa2ff");
  const b = nextSecondary(config, "#34d399");
  return (
    <div className="w-60 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div style={{ background: `linear-gradient(90deg, ${a} ${stop - 25}%, ${b} ${stop + 25}%)` }} className="h-12 w-full rounded-lg border border-border-strong" />
      <input type="range" min={25} max={75} value={stop} onChange={(e) => setStop(Number(e.target.value))} aria-label="Gradient midpoint" className="flux-slider" />
      <div className="font-mono text-[8px] text-muted-foreground">midpoint {stop}%</div>
    </div>
  );
}

function SvgPathScrubber({ config }: ComponentPreviewProps) {
  const [pct, setPct] = useState(68);
  const a = nextAccent(config, "#34d399");
  return (
    <div className="w-60 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <svg viewBox="0 0 180 44" className="h-11 w-full rounded bg-stage" fill="none">
        <path d="M12 32 C48 4, 88 44, 128 16 S158 34, 168 14" stroke="var(--border-strong)" strokeWidth="2" />
        <path pathLength={100} strokeDasharray="100" strokeDashoffset={100 - pct} d="M12 32 C48 4, 88 44, 128 16 S158 34, 168 14" stroke={a} strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <input type="range" min={0} max={100} value={pct} onChange={(e) => setPct(Number(e.target.value))} aria-label="SVG stroke draw progress" className="flux-slider" />
      <div className="font-mono text-[8px] text-muted-foreground tabular-nums">pathLength draw: {pct}%</div>
    </div>
  );
}

function BreakpointRuler({ config }: ComponentPreviewProps) {
  const [bp, setBp] = useState("1024px");
  const a = nextAccent(config, "#e3b261");
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex justify-between gap-1 font-mono text-[8px]">
        {["375px", "768px", "1024px", "1440px"].map((w) => (
          <button
            key={w}
            type="button"
            onClick={() => setBp(w)}
            style={{ borderColor: bp === w ? a : undefined, color: bp === w ? a : undefined }}
            className="flex-1 rounded border border-border bg-stage py-1 text-muted-foreground"
          >
            {w.replace("px", "")}
          </button>
        ))}
      </div>
      <div className="flex h-6 items-center justify-center rounded border border-dashed border-border-strong font-mono text-[9px] text-foreground">
        Active: {bp}
      </div>
    </div>
  );
}

function MotionTimingGraph({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  const curves = [
    ["ease-out", "M4 34 C12 6, 26 6, 56 6"],
    ["spring", "M4 34 C18 -2, 34 12, 56 6"],
    ["linear", "M4 34 L56 6"],
  ] as const;
  return (
    <div className="grid w-64 grid-cols-3 gap-1.5 rounded-xl border border-border-strong bg-surface p-2.5">
      {curves.map(([name, d]) => (
        <div key={name} className="space-y-1 text-center">
          <svg viewBox="0 0 60 40" className="h-10 w-full rounded bg-stage" fill="none">
            <path d={d} stroke={a} strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="font-mono text-[7px] text-muted-foreground">{name}</span>
        </div>
      ))}
    </div>
  );
}

export const STUDIO_TOOL_PREVIEWS: PreviewMap = {
  "st-bezier-curve-pad": BezierCurvePad,
  "st-shadow-glow-builder": ShadowGlowBuilder,
  "st-gradient-stop-bar": GradientStopBar,
  "st-svg-path-scrubber": SvgPathScrubber,
  "st-breakpoint-ruler": BreakpointRuler,
  "st-motion-timing-graph": MotionTimingGraph,
};
