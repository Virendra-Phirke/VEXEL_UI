"use client";

import { useState, type ComponentType } from "react";
import { Minus, Plus } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { readStr } from "@/library/packs/shared";
import { useThemeStore } from "@/stores/theme-store";

function PrecisionRangeFader({ config }: ComponentPreviewProps) {
  const [val, setVal] = useState(62);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 space-y-3">
      <div className="relative h-5">
        <span
          style={{ left: `${val}%`, backgroundColor: accent }}
          className="pointer-events-none absolute top-0 -translate-x-1/2 rounded px-1.5 py-0.5 font-mono text-[9px] font-medium tabular-nums text-[#0a0b0e]"
        >
          {val}
        </span>
      </div>
      <input type="range" min={0} max={100} value={val} onChange={(e) => setVal(Number(e.target.value))} aria-label="Precision range" className="flux-slider" />
    </div>
  );
}

function BipolarBalanceSlider({ config }: ComponentPreviewProps) {
  const [val, setVal] = useState(18);
  const accent = readStr(config, "accent", "#8fa2ff");
  const mag = Math.abs(val) / 50;
  return (
    <div className="w-44 space-y-2">
      <div className="flex justify-between font-mono text-[10px] text-muted-foreground tabular-nums">
        <span>L</span>
        <span className="text-foreground">{val > 0 ? `+${val}` : val}</span>
        <span>R</span>
      </div>
      <div className="relative h-2 rounded-full bg-border">
        <span className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-foreground/45" />
        <span
          style={{
            backgroundColor: accent,
            left: val >= 0 ? "50%" : `${50 - mag * 50}%`,
            width: `${mag * 50}%`,
          }}
          className="pointer-events-none absolute inset-y-0 rounded-full"
        />
        <input type="range" min={-50} max={50} value={val} onChange={(e) => setVal(Number(e.target.value))} aria-label="Bipolar balance" className="absolute inset-0 h-full w-full cursor-pointer opacity-0" />
      </div>
    </div>
  );
}

function StepNotchRail({ config }: ComponentPreviewProps) {
  const [step, setStep] = useState(2);
  const accent = readStr(config, "accent", "#8fa2ff");
  const labels = ["XS", "S", "M", "L", "XL"];
  return (
    <div className="w-44 space-y-2">
      <div className="relative flex items-center justify-between">
        <span className="pointer-events-none absolute inset-x-2 h-px bg-border-strong" />
        <span
          style={{
            backgroundColor: accent,
            transform: `scaleX(${step / 4})`,
            transformOrigin: "left",
            transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)",
          }}
          className="pointer-events-none absolute right-2 left-2 h-[2px]"
        />
        {labels.map((l, i) => (
          <button
            key={l}
            type="button"
            onClick={() => setStep(i)}
            aria-label={`Set step ${l}`}
            style={{
              backgroundColor: i <= step ? accent : "var(--stage)",
              borderColor: i <= step ? accent : "var(--border-strong)",
              transform: i === step ? "scale(1.25)" : "scale(1)",
              transition: "transform 160ms cubic-bezier(0.34,1.56,0.64,1)",
            }}
            className="relative z-10 h-3.5 w-3.5 rounded-full border"
          />
        ))}
      </div>
      <div className="flex justify-between font-mono text-[9px] text-muted-foreground">
        {labels.map((l, i) => (
          <span key={l} style={{ color: i === step ? accent : undefined }}>{l}</span>
        ))}
      </div>
    </div>
  );
}

function PillFillSlider({ config }: ComponentPreviewProps) {
  const [val, setVal] = useState(72);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="relative flex h-9 w-44 items-center overflow-hidden rounded-full border border-border-strong bg-stage">
      <span
        style={{
          backgroundColor: accent,
          transform: `scaleX(${(val / 100).toFixed(2)})`,
          transformOrigin: "left",
        }}
        className="pointer-events-none absolute inset-0 opacity-25"
      />
      <span className="pointer-events-none relative z-10 flex w-full justify-between px-3.5 font-mono text-[10px] text-foreground tabular-nums">
        <span>OUTPUT</span>
        <span style={{ color: accent }}>{val}%</span>
      </span>
      <input type="range" min={0} max={100} value={val} onChange={(e) => setVal(Number(e.target.value))} aria-label="Pill fill volume" className="absolute inset-0 h-full w-full cursor-pointer opacity-0" />
    </div>
  );
}

function DualRangeBracket({ config }: ComponentPreviewProps) {
  const [lo, setLo] = useState(20);
  const [hi, setHi] = useState(75);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 space-y-2.5">
      <div className="flex justify-between font-mono text-[10px] tabular-nums">
        <span style={{ color: accent }}>${lo}</span>
        <span className="text-muted-foreground">Window</span>
        <span style={{ color: accent }}>${hi}</span>
      </div>
      <div className="relative h-2 rounded-full bg-border">
        <span
          style={{
            left: `${lo}%`,
            width: `${Math.max(4, hi - lo)}%`,
            backgroundColor: accent,
          }}
          className="pointer-events-none absolute inset-y-0 rounded-full"
        />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <input type="range" min={0} max={Math.max(5, hi - 10)} value={lo} onChange={(e) => setLo(Number(e.target.value))} aria-label="Minimum bound" className="flux-slider" />
        <input type="range" min={Math.min(95, lo + 10)} max={100} value={hi} onChange={(e) => setHi(Number(e.target.value))} aria-label="Maximum bound" className="flux-slider" />
      </div>
    </div>
  );
}

function HueSpectrumSlider() {
  const [hue, setHue] = useState(224);
  return (
    <div className="w-44 space-y-2.5">
      <div className="flex items-center justify-between font-mono text-[10px] tabular-nums">
        <span className="inline-flex items-center gap-1.5 text-foreground">
          <span style={{ backgroundColor: `hsl(${hue} 85% 64%)` }} className="h-3 w-3 rounded-full border border-border-strong" />
          HUE
        </span>
        <span className="text-muted-foreground">{hue}°</span>
      </div>
      <div style={{ background: "linear-gradient(90deg,#ef4444,#eab308,#22c55e,#06b6d4,#3b82f6,#a855f7,#ef4444)" }} className="relative h-4 rounded-full border border-border-strong">
        <span style={{ left: `${(hue / 360) * 100}%` }} className="pointer-events-none absolute top-0 bottom-0 w-1.5 -translate-x-1/2 rounded-full border border-black/40 bg-white" />
        <input type="range" min={0} max={360} value={hue} onChange={(e) => setHue(Number(e.target.value))} aria-label="Hue angle" className="absolute inset-0 h-full w-full cursor-pointer opacity-0" />
      </div>
    </div>
  );
}

function OpacityCheckerSlider({ config }: ComponentPreviewProps) {
  const [alpha, setAlpha] = useState(72);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 space-y-2">
      <div className="flex justify-between font-mono text-[10px] tabular-nums">
        <span className="text-muted-foreground">ALPHA</span>
        <span className="text-foreground">{alpha}%</span>
      </div>
      <div
        style={{ backgroundImage: "repeating-conic-gradient(#2c2e35 0% 25%, #16181d 0% 50%)", backgroundSize: "8px 8px" }}
        className="relative h-4 overflow-hidden rounded border border-border-strong"
      >
        <span style={{ background: `linear-gradient(90deg,transparent,${accent})` }} className="pointer-events-none absolute inset-0" />
        <span style={{ left: `${alpha}%` }} className="pointer-events-none absolute top-0 bottom-0 w-1 -translate-x-1/2 bg-white shadow ring-1 ring-black/25" />
        <input type="range" min={0} max={100} value={alpha} onChange={(e) => setAlpha(Number(e.target.value))} aria-label="Opacity percentage" className="absolute inset-0 h-full w-full cursor-pointer opacity-0" />
      </div>
    </div>
  );
}

function VerticalTrimFader({ config }: ComponentPreviewProps) {
  const [db, setDb] = useState(70);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-16 flex-col justify-between font-mono text-[8px] text-muted-foreground tabular-nums">
        <span>+6</span>
        <span>0</span>
        <span>-∞</span>
      </div>
      <button
        type="button"
        onClick={() => setDb((v) => (v >= 95 ? 25 : v + 18))}
        aria-label="Adjust trim fader"
        className="relative flex h-16 w-6 items-end justify-center rounded-full border border-border-strong bg-stage p-1"
      >
        <span
          style={{
            backgroundColor: accent,
            transform: `scaleY(${(db / 100).toFixed(2)})`,
            transformOrigin: "bottom",
            transition: "transform 180ms cubic-bezier(0.23,1,0.32,1)",
          }}
          className="h-full w-2.5 rounded-full"
        />
      </button>
      <span className="font-mono text-[10px] text-foreground tabular-nums">{db - 70 >= 0 ? `+${db - 70}` : db - 70}dB</span>
    </div>
  );
}

function ThreeBandEqFader({ config }: ComponentPreviewProps) {
  const [bands, setBands] = useState<[number, number, number]>([0.78, 0.45, 0.68]);
  const accent = readStr(config, "accent", "#8fa2ff");
  const names = ["LO", "MD", "HI"] as const;
  return (
    <div className="flex items-end gap-3.5">
      {bands.map((val, i) => (
        <button
          key={names[i]}
          type="button"
          onClick={() =>
            setBands((prev) => {
              const next: [number, number, number] = [prev[0], prev[1], prev[2]];
              next[i] = prev[i]! >= 0.9 ? 0.25 : Number((prev[i]! + 0.22).toFixed(2));
              return next;
            })
          }
          aria-label={`Adjust ${names[i]} band`}
          className="flex flex-col items-center gap-1"
        >
          <span className="flex h-14 w-3.5 items-end overflow-hidden rounded-full border border-border bg-stage p-0.5">
            <span
              style={{
                backgroundColor: accent,
                transform: `scaleY(${val})`,
                transformOrigin: "bottom",
                transition: "transform 180ms ease",
              }}
              className="h-full w-full rounded-full"
            />
          </span>
          <span className="font-mono text-[8px] text-muted-foreground">{names[i]}</span>
        </button>
      ))}
    </div>
  );
}

function RadialKnobDial({ config }: ComponentPreviewProps) {
  const [pct, setPct] = useState(56);
  const accent = readStr(config, "accent", "#8fa2ff");
  const c = 2 * Math.PI * 20;
  return (
    <button
      type="button"
      onClick={() => setPct((v) => (v >= 95 ? 16 : Math.min(100, v + 20)))}
      aria-label="Turn rotary knob"
      className="flex items-center gap-3"
    >
      <span className="relative flex h-14 w-14 items-center justify-center">
        <svg viewBox="0 0 50 50" className="h-14 w-14 -rotate-[220deg]" aria-hidden="true">
          <circle cx="25" cy="25" r="20" fill="none" stroke="var(--border-strong)" strokeWidth="4" strokeDasharray={`${c * 0.72} ${c}`} strokeLinecap="round" />
          <circle cx="25" cy="25" r="20" fill="none" stroke={accent} strokeWidth="4" strokeDasharray={`${c * 0.72 * (pct / 100)} ${c}`} strokeLinecap="round" />
        </svg>
        <span style={{ transform: `rotate(${-130 + pct * 2.6}deg)`, transition: "transform 180ms ease" }} className="absolute flex h-8 w-8 justify-center rounded-full border border-border-strong bg-surface-elevated pt-1">
          <span style={{ backgroundColor: accent }} className="h-2 w-0.5 rounded-full" />
        </span>
      </span>
      <span className="font-mono text-xs text-foreground tabular-nums">{pct}%</span>
    </button>
  );
}

function LedMeterSlider() {
  const [level, setLevel] = useState(7);
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-end gap-1">
        {Array.from({ length: 10 }, (_, i) => {
          const color = i < 6 ? "#34d399" : i < 8 ? "#e0ad52" : "#f06464";
          return (
            <button
              key={i}
              type="button"
              onClick={() => setLevel(i + 1)}
              aria-label={`Level ${i + 1}`}
              style={{ backgroundColor: i < level ? color : "var(--border)" }}
              className="h-6 w-2.5 rounded-[2px] transition-colors"
            />
          );
        })}
      </div>
      <span className="font-mono text-[9px] text-muted-foreground tabular-nums">PEAK {level}/10</span>
    </div>
  );
}

function ColorTempSlider() {
  const [k, setK] = useState(4500);
  const pct = (k - 2700) / (6500 - 2700);
  return (
    <div className="w-44 space-y-2">
      <div className="flex justify-between font-mono text-[9px] text-muted-foreground tabular-nums">
        <span>2700K</span>
        <span className="text-foreground">{k}K</span>
        <span>6500K</span>
      </div>
      <div style={{ background: "linear-gradient(90deg,#f59e0b,#fef3c7,#e0f2fe,#60a5fa)" }} className="relative h-3 rounded-full border border-border-strong">
        <span style={{ left: `${pct * 100}%` }} className="pointer-events-none absolute top-0 bottom-0 w-1.5 -translate-x-1/2 rounded-full border border-black/50 bg-white" />
        <input type="range" min={2700} max={6500} step={100} value={k} onChange={(e) => setK(Number(e.target.value))} aria-label="Color temperature Kelvin" className="absolute inset-0 h-full w-full cursor-pointer opacity-0" />
      </div>
    </div>
  );
}

function BlurRadiusTester({ config }: ComponentPreviewProps) {
  const [px, setPx] = useState(3);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 space-y-2">
      <div className="flex h-10 items-center justify-center overflow-hidden rounded border border-border bg-stage">
        <span style={{ filter: `blur(${(px * 0.45).toFixed(1)}px)`, color: accent }} className="font-serif text-lg">
          Aperture {px}px
        </span>
      </div>
      <input type="range" min={0} max={12} value={px} onChange={(e) => setPx(Number(e.target.value))} aria-label="Blur radius" className="flux-slider" />
    </div>
  );
}

function ZoomMagnifierBar({ config }: ComponentPreviewProps) {
  const [zoom, setZoom] = useState(110);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex items-center gap-2 rounded-full border border-border-strong bg-stage px-2 py-1">
      <button type="button" onClick={() => setZoom((z) => Math.max(50, z - 25))} aria-label="Zoom out" className="rounded-full p-1 text-muted-foreground hover:bg-surface-elevated hover:text-foreground">
        <Minus className="h-3 w-3" aria-hidden="true" />
      </button>
      <span style={{ color: accent }} className="w-12 text-center font-mono text-[11px] tabular-nums">{zoom}%</span>
      <button type="button" onClick={() => setZoom((z) => Math.min(200, z + 25))} aria-label="Zoom in" className="rounded-full p-1 text-muted-foreground hover:bg-surface-elevated hover:text-foreground">
        <Plus className="h-3 w-3" aria-hidden="true" />
      </button>
    </div>
  );
}

function FontSizeScaler({ config }: ComponentPreviewProps) {
  const [size, setSize] = useState(20);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 space-y-2">
      <div className="flex h-10 items-center justify-between rounded border border-border bg-stage px-3">
        <span style={{ fontSize: `${size}px`, color: accent }} className="font-serif leading-none">Aa</span>
        <span className="font-mono text-[10px] text-muted-foreground tabular-nums">{size}px</span>
      </div>
      <input type="range" min={12} max={32} value={size} onChange={(e) => setSize(Number(e.target.value))} aria-label="Font size pixels" className="flux-slider" />
    </div>
  );
}

function GridGapScaler({ config }: ComponentPreviewProps) {
  const [gap, setGap] = useState(6);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-40 space-y-2">
      <div className="flex h-11 items-center justify-center rounded border border-border bg-stage">
        <div style={{ gap: `${gap}px` }} className="grid grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <span key={i} style={{ backgroundColor: accent }} className="h-2.5 w-2.5 rounded-[2px] opacity-80" />
          ))}
        </div>
      </div>
      <input type="range" min={2} max={12} value={gap} onChange={(e) => setGap(Number(e.target.value))} aria-label="Grid gap pixels" className="flux-slider" />
    </div>
  );
}

function CropAspectSlider({ config }: ComponentPreviewProps) {
  const [scale, setScale] = useState(80);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 space-y-2">
      <div className="relative flex h-11 items-center justify-center overflow-hidden rounded border border-border bg-stage">
        <span
          style={{
            borderColor: accent,
            transform: `scaleX(${(scale / 100).toFixed(2)})`,
          }}
          className="h-7 w-28 border border-dashed bg-surface-elevated/60"
        />
        <span className="pointer-events-none absolute font-mono text-[9px] text-foreground tabular-nums">{scale}%</span>
      </div>
      <input type="range" min={35} max={100} value={scale} onChange={(e) => setScale(Number(e.target.value))} aria-label="Crop horizontal width" className="flux-slider" />
    </div>
  );
}

function ScoreRatingSlider({ config }: ComponentPreviewProps) {
  const [score, setScore] = useState(4);
  const accent = readStr(config, "accent", "#e0ad52");
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setScore(n)}
            aria-label={`Rate ${n} stars`}
            style={{ color: n <= score ? accent : "var(--border-strong)", transform: n === score ? "scale(1.2)" : "scale(1)" }}
            className="text-lg leading-none transition-transform"
          >
            ★
          </button>
        ))}
      </div>
      <span className="font-mono text-[9px] text-muted-foreground tabular-nums">{score}.0 / 5.0</span>
    </div>
  );
}

function BudgetSplitSlider({ config }: ComponentPreviewProps) {
  const [pct, setPct] = useState(60);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 space-y-2">
      <div className="flex h-3 w-full overflow-hidden rounded-full bg-surface-elevated">
        <span style={{ backgroundColor: accent, transform: `scaleX(${(pct / 100).toFixed(2)})`, transformOrigin: "left" }} className="h-full w-full" />
      </div>
      <div className="flex justify-between font-mono text-[9px] tabular-nums">
        <span style={{ color: accent }}>Design {pct}%</span>
        <span className="text-muted-foreground">Eng {100 - pct}%</span>
      </div>
      <input type="range" min={10} max={90} value={pct} onChange={(e) => setPct(Number(e.target.value))} aria-label="Budget allocation split" className="flux-slider" />
    </div>
  );
}

function CompassAngleDial({ config }: ComponentPreviewProps) {
  const [deg, setDeg] = useState(135);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button
      type="button"
      onClick={() => setDeg((d) => (d + 45) % 360)}
      aria-label="Rotate compass heading"
      className="flex items-center gap-3"
    >
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-border-strong bg-stage font-mono text-[7px] text-muted-foreground">
        <span className="absolute top-0.5">N</span>
        <span className="absolute right-1">E</span>
        <span className="absolute bottom-0.5">S</span>
        <span className="absolute left-1">W</span>
        <span style={{ transform: `rotate(${deg}deg)`, transition: "transform 260ms cubic-bezier(0.34,1.56,0.64,1)" }} className="flex h-8 w-1 flex-col">
          <span style={{ backgroundColor: accent }} className="h-1/2 w-full rounded-t-full" />
          <span className="h-1/2 w-full rounded-b-full bg-border-strong" />
        </span>
      </span>
      <span className="font-mono text-xs text-foreground tabular-nums">{deg}°</span>
    </button>
  );
}

function ExposureEvSlider() {
  const [ev, setEv] = useState(0);
  const bright = 0.65 + (ev / 2) * 0.35;
  return (
    <div className="w-44 space-y-2">
      <div className="flex items-center justify-between">
        <span style={{ opacity: bright }} className="h-5 w-5 rounded-full bg-foreground shadow-[0_0_12px_rgba(242,240,236,0.45)]" />
        <span className="font-mono text-[10px] text-foreground tabular-nums">{ev > 0 ? `+${ev}` : ev} EV</span>
      </div>
      <input type="range" min={-2} max={2} step={0.5} value={ev} onChange={(e) => setEv(Number(e.target.value))} aria-label="Exposure EV" className="flux-slider" />
      <div className="flex justify-between font-mono text-[8px] text-muted-foreground">
        <span>-2</span><span>-1</span><span>0</span><span>+1</span><span>+2</span>
      </div>
    </div>
  );
}

function ApertureFstopScale({ config }: ComponentPreviewProps) {
  const stops = ["f/1.4", "f/2.8", "f/4", "f/8", "f/16"];
  const [idx, setIdx] = useState(1);
  const accent = readStr(config, "accent", "#8fa2ff");
  const openScale = 1 - idx * 0.16;
  return (
    <button
      type="button"
      onClick={() => setIdx((i) => (i + 1) % stops.length)}
      aria-label="Cycle aperture stop"
      className="flex items-center gap-3"
    >
      <span className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-border-strong bg-stage">
        <span
          style={{
            borderColor: accent,
            transform: `scale(${openScale.toFixed(2)}) rotate(${idx * 18}deg)`,
            transition: "transform 220ms cubic-bezier(0.23,1,0.32,1)",
          }}
          className="h-8 w-8 rounded-full border-[5px] bg-stage"
        />
      </span>
      <span className="font-mono text-xs text-foreground tabular-nums">{stops[idx]}</span>
    </button>
  );
}

function TimecodeScrubber({ config }: ComponentPreviewProps) {
  const [sec, setSec] = useState(44);
  const accent = readStr(config, "accent", "#8fa2ff");
  const mm = String(Math.floor(sec / 60)).padStart(2, "0");
  const ss = String(sec % 60).padStart(2, "0");
  return (
    <div className="w-44 space-y-2">
      <div className="relative flex h-7 items-center gap-px overflow-hidden rounded border border-border-strong bg-stage px-1">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className="h-4 flex-1 rounded-[1px] bg-surface-elevated" />
        ))}
        <span style={{ left: `${(sec / 120) * 100}%`, backgroundColor: accent }} className="pointer-events-none absolute inset-y-0 w-0.5" />
        <input type="range" min={0} max={120} value={sec} onChange={(e) => setSec(Number(e.target.value))} aria-label="Timecode scrubber" className="absolute inset-0 h-full w-full cursor-pointer opacity-0" />
      </div>
      <div className="flex justify-between font-mono text-[9px] text-muted-foreground tabular-nums">
        <span style={{ color: accent }}>00:{mm}:{ss}</span>
        <span>02:00</span>
      </div>
    </div>
  );
}

function PitchBendWheel({ config }: ComponentPreviewProps) {
  const [pitch, setPitch] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex h-14 w-6 flex-col justify-between overflow-hidden rounded-md border border-border-strong bg-stage py-1.5">
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className="mx-1 h-px bg-border-strong" />
        ))}
        <span
          style={{
            backgroundColor: accent,
            transform: `translateY(${(-pitch / 12) * 20}px)`,
            transition: "transform 160ms cubic-bezier(0.34,1.56,0.64,1)",
          }}
          className="pointer-events-none absolute inset-x-0.5 top-1/2 h-2 -translate-y-1/2 rounded-xs"
        />
      </div>
      <div className="flex flex-col gap-1">
        <button type="button" onClick={() => setPitch((p) => (p >= 12 ? 0 : p + 6))} className="rounded border border-border px-2 py-0.5 font-mono text-[9px] text-foreground hover:border-signal">▲ Bend</button>
        <button type="button" onClick={() => setPitch(0)} className="rounded border border-border px-2 py-0.5 font-mono text-[9px] text-muted-foreground hover:text-foreground">Center {pitch}</button>
      </div>
    </div>
  );
}

function LetterTrackingSlider({ config }: ComponentPreviewProps) {
  const [track, setTrack] = useState(12);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 space-y-2">
      <div className="flex h-8 items-center justify-center rounded border border-border bg-stage">
        <span style={{ letterSpacing: `${track * 0.025}em`, color: accent }} className="font-mono text-xs font-medium uppercase">
          VEXEL
        </span>
      </div>
      <input type="range" min={0} max={28} value={track} onChange={(e) => setTrack(Number(e.target.value))} aria-label="Letter tracking" className="flux-slider" />
    </div>
  );
}

function LineLeadingSlider({ config }: ComponentPreviewProps) {
  const [lead, setLead] = useState(15);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 space-y-2">
      <div style={{ gap: `${Math.round((lead - 9) * 1.1)}px` }} className="flex h-11 flex-col justify-center rounded border border-border bg-stage px-3">
        <span style={{ backgroundColor: accent }} className="h-1 w-4/5 rounded-full" />
        <span className="h-1 w-full rounded-full bg-border-strong" />
        <span className="h-1 w-2/3 rounded-full bg-border-strong" />
      </div>
      <input type="range" min={10} max={20} value={lead} onChange={(e) => setLead(Number(e.target.value))} aria-label="Line leading" className="flux-slider" />
    </div>
  );
}

function ShadowElevationDial({ config }: ComponentPreviewProps) {
  const [elev, setElev] = useState(3);
  const accent = readStr(config, "accent", "#8fa2ff");
  const lifts = [0, -2, -4, -6, -9];
  return (
    <div className="w-44 space-y-2">
      <div className="flex h-12 items-center justify-center">
        <span
          style={{
            borderColor: accent,
            transform: `translateY(${lifts[elev] ?? -4}px)`,
            boxShadow: `0 ${elev * 5 + 2}px ${elev * 8 + 4}px rgba(0,0,0,0.55)`,
            transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)",
          }}
          className="rounded-md border bg-surface-elevated px-4 py-1.5 font-mono text-[10px] text-foreground"
        >
          Z-Level {elev}
        </span>
      </div>
      <input type="range" min={0} max={4} value={elev} onChange={(e) => setElev(Number(e.target.value))} aria-label="Shadow elevation" className="flux-slider" />
    </div>
  );
}

function BorderCaliperSlider({ config }: ComponentPreviewProps) {
  const [w, setW] = useState(2);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex items-center gap-3">
      <span style={{ borderColor: accent, borderWidth: `${w}px` }} className="flex h-10 w-10 items-center justify-center rounded bg-stage font-mono text-[10px] text-foreground tabular-nums">
        {w}px
      </span>
      <input type="range" min={1} max={6} value={w} onChange={(e) => setW(Number(e.target.value))} aria-label="Border width" className="flux-slider w-28" />
    </div>
  );
}

function ContrastRatioBar() {
  const [ratio, setRatio] = useState(11);
  const updateTheme = useThemeStore((s) => s.updateTheme);
  const badge = ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : "FAIL";
  const color = ratio >= 7 ? "#34d399" : ratio >= 4.5 ? "#e0ad52" : "#f06464";
  return (
    <div className="w-44 space-y-2">
      <div className="flex items-center justify-between font-mono text-[10px] tabular-nums">
        <span className="text-foreground">{ratio.toFixed(1)}:1</span>
        <span style={{ color, borderColor: color }} className="rounded border px-1.5 py-0.5 text-[9px] font-medium">{badge}</span>
      </div>
      <input
        type="range"
        min={2}
        max={18}
        step={0.5}
        value={ratio}
        onChange={(e) => {
          const next = Number(e.target.value);
          setRatio(next);
          updateTheme({ highContrast: next >= 7 });
        }}
        aria-label="Test site contrast level"
        className="flux-slider"
      />
    </div>
  );
}

function BpmTempoSlider({ config }: ComponentPreviewProps) {
  const [bpm, setBpm] = useState(120);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 space-y-2">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 font-mono text-xs text-foreground tabular-nums">
          <span
            style={{ backgroundColor: accent, animation: `fx-pop ${Math.round(60000 / bpm)}ms infinite` }}
            className="h-2.5 w-2.5 rounded-full"
          />
          {bpm} BPM
        </span>
        <button type="button" onClick={() => setBpm((b) => (b >= 160 ? 80 : b + 20))} className="font-mono text-[9px] text-muted-foreground hover:text-foreground">TAP</button>
      </div>
      <input type="range" min={60} max={180} value={bpm} onChange={(e) => setBpm(Number(e.target.value))} aria-label="BPM tempo" className="flux-slider" />
    </div>
  );
}

function StereoPanSlider({ config }: ComponentPreviewProps) {
  const [pan, setPan] = useState(-25);
  const accent = readStr(config, "accent", "#8fa2ff");
  const l = Math.min(1, 0.5 - pan / 200);
  const r = Math.min(1, 0.5 + pan / 200);
  return (
    <div className="w-44 space-y-2">
      <div className="grid grid-cols-2 gap-1.5">
        <span className="h-2 overflow-hidden rounded-full bg-border">
          <span style={{ backgroundColor: accent, transform: `scaleX(${l.toFixed(2)})`, transformOrigin: "right" }} className="block h-full w-full" />
        </span>
        <span className="h-2 overflow-hidden rounded-full bg-border">
          <span style={{ backgroundColor: accent, transform: `scaleX(${r.toFixed(2)})`, transformOrigin: "left" }} className="block h-full w-full" />
        </span>
      </div>
      <input type="range" min={-100} max={100} value={pan} onChange={(e) => setPan(Number(e.target.value))} aria-label="Stereo pan" className="flux-slider" />
    </div>
  );
}

function VignetteDepthSlider() {
  const [vig, setVig] = useState(52);
  return (
    <div className="w-44 space-y-2">
      <div className="relative h-10 overflow-hidden rounded border border-border-strong bg-gradient-to-br from-signal/40 to-surface-elevated">
        <span
          style={{
            boxShadow: `inset 0 0 ${Math.round(vig * 0.35)}px ${Math.round(vig * 0.14)}px rgba(0,0,0,0.92)`,
          }}
          className="pointer-events-none absolute inset-0"
        />
      </div>
      <input type="range" min={0} max={100} value={vig} onChange={(e) => setVig(Number(e.target.value))} aria-label="Vignette strength" className="flux-slider" />
    </div>
  );
}

function SaturationStripSlider({ config }: ComponentPreviewProps) {
  const [sat, setSat] = useState(76);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-44 items-center gap-2.5">
      <span style={{ backgroundColor: accent, filter: `saturate(${(sat / 100).toFixed(2)})` }} className="h-7 w-7 shrink-0 rounded-md border border-border-strong" />
      <input type="range" min={0} max={200} value={sat} onChange={(e) => setSat(Number(e.target.value))} aria-label="Saturation" className="flux-slider" />
    </div>
  );
}

function ColumnCountSlider({ config }: ComponentPreviewProps) {
  const [cols, setCols] = useState(4);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 space-y-2">
      <div className="flex h-9 gap-1 rounded border border-border bg-stage p-1.5">
        {Array.from({ length: cols }, (_, i) => (
          <span key={i} style={{ backgroundColor: accent }} className="h-full flex-1 rounded-[2px] opacity-75" />
        ))}
      </div>
      <input type="range" min={2} max={6} value={cols} onChange={(e) => setCols(Number(e.target.value))} aria-label="Column count" className="flux-slider" />
    </div>
  );
}

function PlaybackRateSlider({ config }: ComponentPreviewProps) {
  const rates = ["0.5×", "1×", "1.5×", "2×"];
  const [idx, setIdx] = useState(1);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="relative grid grid-cols-4 rounded-full border border-border-strong bg-stage p-0.5">
      <span
        style={{ backgroundColor: accent, transform: `translateX(${idx * 100}%)`, transition: "transform 180ms cubic-bezier(0.23,1,0.32,1)" }}
        className="pointer-events-none absolute top-0.5 bottom-0.5 left-0.5 w-[calc(25%-1px)] rounded-full"
      />
      {rates.map((r, i) => (
        <button key={r} type="button" onClick={() => setIdx(i)} className={`relative z-10 px-2.5 py-1 font-mono text-[10px] ${idx === i ? "font-medium text-[#0a0b0e]" : "text-muted-foreground"}`}>
          {r}
        </button>
      ))}
    </div>
  );
}

function SpringStiffnessSlider({ config }: ComponentPreviewProps) {
  const [k, setK] = useState(260);
  const accent = readStr(config, "accent", "#8fa2ff");
  const peak = Math.max(6, Math.round(28 - k / 24));
  return (
    <div className="w-44 space-y-1.5">
      <svg viewBox="0 0 120 36" className="h-9 w-full rounded border border-border bg-stage" fill="none" aria-hidden="true">
        <path d={`M4 30 Q26 ${peak} 44 22 T84 18 T116 18`} stroke={accent} strokeWidth="2" strokeLinecap="round" />
      </svg>
      <input type="range" min={80} max={500} step={20} value={k} onChange={(e) => setK(Number(e.target.value))} aria-label="Spring stiffness" className="flux-slider" />
    </div>
  );
}

function SpringDampingSlider({ config }: ComponentPreviewProps) {
  const [d, setD] = useState(14);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 space-y-2">
      <div className="flex h-6 items-center justify-between rounded-full border border-border bg-stage px-2">
        <span className="h-px flex-1 bg-border-strong" />
        <span
          style={{
            backgroundColor: accent,
            transform: `translateX(${((d - 20) * 1.4).toFixed(1)}px)`,
            transition: `transform ${260 + d * 12}ms cubic-bezier(0.34,${(2.2 - d / 26).toFixed(2)},0.64,1)`,
          }}
          className="h-3.5 w-3.5 rounded-full"
        />
        <span className="h-px flex-1 bg-border-strong" />
      </div>
      <input type="range" min={4} max={40} value={d} onChange={(e) => setD(Number(e.target.value))} aria-label="Spring damping" className="flux-slider" />
    </div>
  );
}

function RadiusMorphSlider({ config }: ComponentPreviewProps) {
  const r = useThemeStore((s) => s.theme.radius);
  const updateTheme = useThemeStore((s) => s.updateTheme);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex items-center gap-3">
      <span style={{ borderRadius: `${r}px`, borderColor: accent }} className="flex h-11 w-11 shrink-0 items-center justify-center border-2 bg-stage font-mono text-[9px] text-foreground tabular-nums">
        {r}
      </span>
      <input
        type="range"
        min={0}
        max={22}
        value={r}
        onChange={(e) => updateTheme({ radius: Number(e.target.value) })}
        aria-label="Adjust site corner radius"
        className="flux-slider w-28"
      />
    </div>
  );
}

function RotationSkewBar({ config }: ComponentPreviewProps) {
  const [deg, setDeg] = useState(25);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex items-center gap-3">
      <span
        style={{ transform: `rotate(${deg}deg)`, borderColor: accent }}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded border-2 bg-stage font-mono text-[8px] text-foreground"
      >
        +
      </span>
      <input type="range" min={-90} max={90} value={deg} onChange={(e) => setDeg(Number(e.target.value))} aria-label="Rotation angle" className="flux-slider w-28" />
    </div>
  );
}

function RevenueMixSlider({ config }: ComponentPreviewProps) {
  const [core, setCore] = useState(50);
  const accent = readStr(config, "accent", "#8fa2ff");
  const growth = Math.max(10, Math.round((100 - core) * 0.6));
  const reserve = 100 - core - growth;
  return (
    <div className="w-44 space-y-2">
      <div className="flex h-3 w-full gap-0.5 overflow-hidden rounded-full">
        <span style={{ width: `${core}%`, backgroundColor: accent }} className="h-full" />
        <span style={{ width: `${growth}%`, backgroundColor: "#34d399" }} className="h-full" />
        <span style={{ width: `${reserve}%`, backgroundColor: "#e0ad52" }} className="h-full" />
      </div>
      <div className="flex justify-between font-mono text-[8px] text-muted-foreground tabular-nums">
        <span>C {core}%</span>
        <span>G {growth}%</span>
        <span>R {reserve}%</span>
      </div>
      <input type="range" min={20} max={75} value={core} onChange={(e) => setCore(Number(e.target.value))} aria-label="Core allocation mix" className="flux-slider" />
    </div>
  );
}

export const SLIDER_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "precision-range-fader": PrecisionRangeFader,
  "bipolar-balance-slider": BipolarBalanceSlider,
  "step-notch-rail": StepNotchRail,
  "pill-fill-slider": PillFillSlider,
  "dual-range-bracket": DualRangeBracket,
  "hue-spectrum-slider": HueSpectrumSlider,
  "opacity-checker-slider": OpacityCheckerSlider,
  "vertical-trim-fader": VerticalTrimFader,
  "three-band-eq-fader": ThreeBandEqFader,
  "radial-knob-dial": RadialKnobDial,
  "led-meter-slider": LedMeterSlider,
  "color-temp-slider": ColorTempSlider,
  "blur-radius-tester": BlurRadiusTester,
  "zoom-magnifier-bar": ZoomMagnifierBar,
  "font-size-scaler": FontSizeScaler,
  "grid-gap-scaler": GridGapScaler,
  "crop-aspect-slider": CropAspectSlider,
  "score-rating-slider": ScoreRatingSlider,
  "budget-split-slider": BudgetSplitSlider,
  "compass-angle-dial": CompassAngleDial,
  "exposure-ev-slider": ExposureEvSlider,
  "aperture-fstop-scale": ApertureFstopScale,
  "timecode-scrubber": TimecodeScrubber,
  "pitch-bend-wheel": PitchBendWheel,
  "letter-tracking-slider": LetterTrackingSlider,
  "line-leading-slider": LineLeadingSlider,
  "shadow-elevation-dial": ShadowElevationDial,
  "border-caliper-slider": BorderCaliperSlider,
  "contrast-ratio-bar": ContrastRatioBar,
  "bpm-tempo-slider": BpmTempoSlider,
  "stereo-pan-slider": StereoPanSlider,
  "vignette-depth-slider": VignetteDepthSlider,
  "saturation-strip-slider": SaturationStripSlider,
  "column-count-slider": ColumnCountSlider,
  "playback-rate-slider": PlaybackRateSlider,
  "spring-stiffness-slider": SpringStiffnessSlider,
  "spring-damping-slider": SpringDampingSlider,
  "radius-morph-slider": RadiusMorphSlider,
  "rotation-skew-bar": RotationSkewBar,
  "revenue-mix-slider": RevenueMixSlider,
};
