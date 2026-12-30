"use client";

import { useState } from "react";
import { Film, Grid3x3, Scissors, SunMedium } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, nextAccent, type PreviewMap } from "@/library/packs-next/next-shared";

function FilmstripTrimBar({ config }: ComponentPreviewProps) {
  const [cut, setCut] = useState(2);
  const a = nextAccent(config, "#e3b261");
  return (
    <div className="w-64 space-y-1.5 rounded-xl border border-border-strong bg-surface p-2.5">
      <div className="flex items-center justify-between font-mono text-[8.5px] text-muted-foreground">
        <span className="inline-flex items-center gap-1"><Scissors className="h-3 w-3" style={{ color: a }} aria-hidden="true" />Trim clip</span>
        <span className="tabular-nums">0:{String(cut * 4).padStart(2, "0")}s</span>
      </div>
      <div className="flex h-8 gap-0.5 rounded bg-stage p-0.5">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <button
            key={i}
            type="button"
            aria-label={`Set trim mark at frame ${i + 1}`}
            onClick={() => setCut(i)}
            style={{ backgroundColor: i <= cut ? `${a}66` : "var(--surface-elevated)" }}
            className="flex-1 rounded-xs"
          />
        ))}
      </div>
    </div>
  );
}

function AspectCropFrame({ config }: ComponentPreviewProps) {
  const ratios = ["16/9", "4/3", "1/1"] as const;
  const [idx, setIdx] = useState(0);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex h-16 w-40 items-center justify-center rounded-lg border border-border bg-stage">
        <span
          style={{
            aspectRatio: ratios[idx],
            borderColor: a,
          }}
          className="block h-11 rounded border-2 bg-surface/60"
        />
      </div>
      <div className="flex gap-1 font-mono text-[8.5px]">
        {ratios.map((r, i) => (
          <button
            key={r}
            type="button"
            aria-pressed={idx === i}
            onClick={() => setIdx(i)}
            style={idx === i ? { backgroundColor: a, color: contrastInk(a) } : undefined}
            className="rounded border border-border-strong px-2 py-0.5 text-muted-foreground"
          >
            {r.replace("/", ":")}
          </button>
        ))}
      </div>
    </div>
  );
}

function ColorHistogramStrip({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  const vals = [18, 32, 60, 74, 92, 68, 52, 70, 44, 28, 16];
  return (
    <div className="flex h-16 w-60 items-end gap-1 rounded-xl border border-border-strong bg-stage px-3 py-2">
      {vals.map((v, i) => (
        <span
          key={i}
          style={{ height: `${v}%`, backgroundColor: a, opacity: 0.35 + (i / vals.length) * 0.6 }}
          className="flex-1 rounded-t-xs"
        />
      ))}
    </div>
  );
}

function LutPresetStrip({ config }: ComponentPreviewProps) {
  const [lut, setLut] = useState("Neutral");
  const a = nextAccent(config, "#c4a7ff");
  const presets = [
    ["Neutral", "linear-gradient(135deg,#334155,#94a3b8)"],
    ["Cine", "linear-gradient(135deg,#0f766e,#f59e0b)"],
    ["Mono", "linear-gradient(135deg,#18181b,#d4d4d8)"],
  ] as const;
  return (
    <div className="grid w-60 grid-cols-3 gap-1.5">
      {presets.map(([name, bg]) => (
        <button
          key={name}
          type="button"
          aria-pressed={lut === name}
          onClick={() => setLut(name)}
          style={{ borderColor: lut === name ? a : "var(--border-strong)" }}
          className="rounded-lg border bg-surface p-1 text-center"
        >
          <span style={{ background: bg }} className="block h-8 w-full rounded-sm" aria-hidden="true" />
          <span className="mt-1 block font-mono text-[8px] text-foreground">{name}</span>
        </button>
      ))}
    </div>
  );
}

function SplitCompareCurtain({ config }: ComponentPreviewProps) {
  const [pct, setPct] = useState(50);
  const a = nextAccent(config, "#34d399");
  return (
    <div className="w-60 space-y-1.5">
      <div className="relative h-14 overflow-hidden rounded-xl border border-border-strong bg-stage">
        <span style={{ background: `linear-gradient(135deg, ${a}44, var(--surface-elevated))` }} className="absolute inset-0" />
        <span
          style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
          className="absolute inset-0 bg-surface"
        />
        <span
          style={{ left: `${pct}%`, backgroundColor: a }}
          className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2"
        />
      </div>
      <input
        type="range"
        min={10}
        max={90}
        value={pct}
        onChange={(e) => setPct(Number(e.target.value))}
        aria-label="Compare split position"
        className="flux-slider"
      />
    </div>
  );
}

function KeyframeDiamondTrack({ config }: ComponentPreviewProps) {
  const [sel, setSel] = useState(1);
  const a = nextAccent(config, "#f472b6");
  const pos = [15, 50, 82];
  return (
    <div className="relative flex h-12 w-60 items-center rounded-xl border border-border-strong bg-stage px-3">
      <span className="h-px w-full bg-border-strong" />
      {pos.map((x, i) => (
        <button
          key={x}
          type="button"
          aria-label={`Select keyframe ${i + 1}`}
          aria-pressed={sel === i}
          onClick={() => setSel(i)}
          style={{
            left: `${x}%`,
            backgroundColor: sel === i ? a : "var(--surface-elevated)",
            borderColor: a,
          }}
          className="absolute h-3.5 w-3.5 -translate-x-1/2 rotate-45 border"
        />
      ))}
    </div>
  );
}

function SafeAreaGridGuide({ config }: ComponentPreviewProps) {
  const [show, setShow] = useState(true);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <button
      type="button"
      onClick={() => setShow((v) => !v)}
      aria-pressed={show}
      aria-label="Toggle safe-area overlay grid"
      className="relative h-20 w-44 overflow-hidden rounded-xl border border-border-strong bg-stage"
    >
      {show && (
        <span style={{ borderColor: `${a}88` }} className="absolute inset-3 rounded border border-dashed" />
      )}
      <Grid3x3 className="mx-auto h-5 w-5" style={{ color: show ? a : "var(--muted-foreground)" }} aria-hidden="true" />
    </button>
  );
}

function ExportBitrateEstimator({ config }: ComponentPreviewProps) {
  const [mbps, setMbps] = useState(12);
  const a = nextAccent(config, "#34d399");
  const sizeMb = (mbps * 3.75).toFixed(1);
  return (
    <div className="w-60 space-y-1.5 rounded-xl border border-border-strong bg-surface p-3 font-mono">
      <div className="flex justify-between text-[9px]">
        <span className="text-muted-foreground">{mbps} Mbps</span>
        <span style={{ color: a }} className="tabular-nums">~{sizeMb} MB / 30s</span>
      </div>
      <input
        type="range"
        min={4}
        max={40}
        step={2}
        value={mbps}
        onChange={(e) => setMbps(Number(e.target.value))}
        aria-label="Export bitrate Mbps"
        className="flux-slider"
      />
    </div>
  );
}

function WaveformRegionSelect({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  const heights = [24, 52, 78, 42, 86, 60, 38, 70, 90, 48, 30, 62, 44];
  return (
    <div className="relative flex h-14 w-60 items-center gap-1 rounded-xl border border-border-strong bg-stage px-3">
      <span
        style={{ backgroundColor: `${a}20`, borderColor: `${a}77` }}
        className="pointer-events-none absolute top-1 bottom-1 left-[26%] right-[30%] rounded border-x"
      />
      {heights.map((h, i) => (
        <span
          key={i}
          style={{
            height: `${h}%`,
            backgroundColor: i >= 3 && i <= 8 ? a : "var(--border-strong)",
          }}
          className="flex-1 rounded-full"
        />
      ))}
    </div>
  );
}

function ExposureEvDial({ config }: ComponentPreviewProps) {
  const [ev, setEv] = useState(0);
  const a = nextAccent(config, "#e3b261");
  return (
    <div className="flex w-60 items-center justify-between gap-2 rounded-xl border border-border-strong bg-surface px-3 py-2.5 font-mono text-[10px]">
      <span className="inline-flex items-center gap-1.5 text-foreground">
        <SunMedium className="h-3.5 w-3.5" style={{ color: a }} aria-hidden="true" />
        <span className="tabular-nums">{ev >= 0 ? `+${ev.toFixed(1)}` : ev.toFixed(1)} EV</span>
      </span>
      <span className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => setEv((v) => Math.max(-2, Number((v - 0.5).toFixed(1))))}
          aria-label="Decrease exposure"
          className="h-6 w-6 rounded border border-border-strong bg-stage text-foreground"
        >
          −
        </button>
        <button
          type="button"
          onClick={() => setEv((v) => Math.min(2, Number((v + 0.5).toFixed(1))))}
          aria-label="Increase exposure"
          className="h-6 w-6 rounded border border-border-strong bg-stage text-foreground"
        >
          +
        </button>
      </span>
      <Film className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
    </div>
  );
}

export const MEDIA_LAB_PREVIEWS: PreviewMap = {
  "mlb-filmstrip-trim-bar": FilmstripTrimBar,
  "mlb-aspect-crop-frame": AspectCropFrame,
  "mlb-color-histogram": ColorHistogramStrip,
  "mlb-lut-preset-strip": LutPresetStrip,
  "mlb-split-compare-curtain": SplitCompareCurtain,
  "mlb-keyframe-diamond-track": KeyframeDiamondTrack,
  "mlb-safe-area-grid": SafeAreaGridGuide,
  "mlb-bitrate-estimator": ExportBitrateEstimator,
  "mlb-waveform-region": WaveformRegionSelect,
  "mlb-exposure-ev-dial": ExposureEvDial,
};
