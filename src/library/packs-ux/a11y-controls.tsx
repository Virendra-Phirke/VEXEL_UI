"use client";

import { useState } from "react";
import { Contrast, Eye, Focus, Subtitles, Volume2 } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, nextAccent, type PreviewMap } from "@/library/packs-next/next-shared";

function FontScaleStepper({ config }: ComponentPreviewProps) {
  const [scale, setScale] = useState(100);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setScale((s) => Math.max(85, s - 10))}
          className="flux-press rounded border border-border-strong bg-stage px-2 py-1 font-mono text-[9px] text-foreground"
        >
          A-
        </button>
        <span style={{ color: a }} className="font-mono text-[10px] font-semibold tabular-nums">{scale}%</span>
        <button
          type="button"
          onClick={() => setScale((s) => Math.min(130, s + 10))}
          className="flux-press rounded border border-border-strong bg-stage px-2 py-1 font-mono text-[9px] text-foreground"
        >
          A+
        </button>
      </div>
      <p style={{ fontSize: `${(11 * scale) / 100}px` }} className="text-center text-foreground">
        Readable interface copy.
      </p>
    </div>
  );
}

const CONTRAST_PAIRS = [
  { label: "AAA 12.6:1", bg: "#0d0f14", fg: "#f2f0ec" },
  { label: "AA 6.8:1", bg: "#1c2238", fg: "#cbd5ff" },
  { label: "AAA 14.2:1", bg: "#f4f1ea", fg: "#141416" },
] as const;

function ContrastRatioBadge() {
  const [idx, setIdx] = useState(0);
  const pair = CONTRAST_PAIRS[idx]!;
  return (
    <button
      type="button"
      onClick={() => setIdx((i) => (i + 1) % CONTRAST_PAIRS.length)}
      style={{ backgroundColor: pair.bg, color: pair.fg }}
      className="flux-press inline-flex w-64 items-center justify-between rounded-xl border border-border-strong px-3.5 py-3"
    >
      <span className="inline-flex items-center gap-2 text-[10.5px] font-medium">
        <Contrast className="h-3.5 w-3.5" aria-hidden="true" />
        Contrast Sample
      </span>
      <span className="font-mono text-[9.5px] font-semibold tabular-nums">{pair.label}</span>
    </button>
  );
}

function ReadingRulerBar({ config }: ComponentPreviewProps) {
  const [line, setLine] = useState(1);
  const a = nextAccent(config, "#8fa2ff");
  const lines = ["Design tokens keep ink readable.", "Focus order follows visual layout.", "Contrast stays consistent in light."];
  return (
    <div className="w-64 space-y-1 rounded-xl border border-border-strong bg-surface p-2.5">
      {lines.map((txt, idx) => (
        <button
          key={txt}
          type="button"
          onClick={() => setLine(idx)}
          style={line === idx ? { borderColor: a, backgroundColor: `${a}16` } : undefined}
          className="block w-full rounded border border-transparent px-2 py-1 text-left text-[9.5px] text-foreground transition-colors"
        >
          {txt}
        </button>
      ))}
    </div>
  );
}

const MOTION_MODES = ["Full", "Gentle", "Off"] as const;

function MotionPrefCard({ config }: ComponentPreviewProps) {
  const [mode, setMode] = useState<(typeof MOTION_MODES)[number]>("Gentle");
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between font-mono text-[9px] text-muted-foreground uppercase">
        <span>Motion Preference</span>
        <span
          style={{
            backgroundColor: a,
            transform: mode === "Full" ? "scale(1.15)" : mode === "Gentle" ? "scale(1)" : "scale(0.8)",
            transition: mode === "Off" ? "none" : "transform 220ms cubic-bezier(0.23,1,0.32,1)",
          }}
          className="h-2.5 w-2.5 rounded-full"
          aria-hidden="true"
        />
      </div>
      <div className="grid grid-cols-3 gap-1">
        {MOTION_MODES.map((m) => {
          const active = mode === m;
          return (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              aria-pressed={active}
              style={active ? { backgroundColor: a, color: contrastInk(a), borderColor: a } : undefined}
              className="flux-press rounded-lg border border-border-strong bg-stage py-1.5 font-mono text-[8.5px] font-medium text-foreground"
            >
              {m}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function CaptionsPreviewStrip({ config }: ComponentPreviewProps) {
  const [on, setOn] = useState(true);
  const a = nextAccent(config, "#52c48c");
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-foreground">
          <Subtitles className="h-3.5 w-3.5" style={{ color: a }} aria-hidden="true" />
          Closed Captions
        </span>
        <button
          type="button"
          onClick={() => setOn((v) => !v)}
          aria-pressed={on}
          style={on ? { backgroundColor: a, color: contrastInk(a), borderColor: a } : undefined}
          className="flux-press rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8px] font-semibold uppercase"
        >
          {on ? "CC On" : "CC Off"}
        </button>
      </div>
      <p className="rounded-md bg-stage px-2 py-1.5 text-center font-mono text-[8.5px] text-foreground">
        {on ? "[Soft synth swells gently]" : "Captions hidden"}
      </p>
    </div>
  );
}

const RING_STYLES = [
  { id: "Solid", ring: "0 0 0 2px var(--signal)" },
  { id: "Offset", ring: "0 0 0 2px var(--surface), 0 0 0 4px var(--signal)" },
  { id: "Double", ring: "0 0 0 1px var(--foreground), 0 0 0 3px var(--signal)" },
] as const;

function FocusRingStylePicker() {
  const [idx, setIdx] = useState(1);
  const current = RING_STYLES[idx]!;
  return (
    <div className="flex w-64 flex-col items-center gap-2.5 rounded-xl border border-border-strong bg-surface p-3">
      <span
        style={{ boxShadow: current.ring }}
        className="inline-flex items-center gap-1.5 rounded-full bg-stage px-3.5 py-1.5 font-mono text-[9.5px] text-foreground"
      >
        <Focus className="h-3 w-3 text-signal" aria-hidden="true" />
        Focus Target
      </span>
      <div className="flex gap-1">
        {RING_STYLES.map((style, i) => (
          <button
            key={style.id}
            type="button"
            aria-pressed={idx === i}
            onClick={() => setIdx(i)}
            className="flux-press rounded-full border border-border-strong bg-stage px-2.5 py-0.5 font-mono text-[8px] text-foreground uppercase"
          >
            {style.id}
          </button>
        ))}
      </div>
    </div>
  );
}

function AltTextAuditCard() {
  const [alt, setAlt] = useState("Indigo flow field lines radiating softly");
  const ok = alt.trim().length >= 16;
  return (
    <div className="w-64 space-y-1.5 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between font-mono text-[8.5px] uppercase">
        <span className="inline-flex items-center gap-1 text-muted-foreground">
          <Eye className="h-3 w-3" aria-hidden="true" />
          Alt Description
        </span>
        <span className={ok ? "text-success" : "text-warning"}>{ok ? "Clear" : "Too short"}</span>
      </div>
      <input
        type="text"
        value={alt}
        onChange={(e) => setAlt(e.target.value)}
        aria-label="Edit image alt text"
        className="h-7 w-full rounded-md border border-border-strong bg-stage px-2 text-[9.5px] text-foreground focus:border-signal focus:outline-none"
      />
    </div>
  );
}

function SkipLinkDemoChip({ config }: ComponentPreviewProps) {
  const [jumped, setJumped] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex w-64 items-center justify-between gap-2 rounded-xl border border-border-strong bg-surface p-3">
      <button
        type="button"
        onClick={() => setJumped((j) => !j)}
        style={{ backgroundColor: a, color: contrastInk(a) }}
        className="flux-press rounded-full px-3 py-1 font-mono text-[8.5px] font-semibold uppercase"
      >
        Skip to content
      </button>
      <span className="font-mono text-[8.5px] text-muted-foreground">
        {jumped ? "Focus: <main>" : "Focus: header"}
      </span>
    </div>
  );
}

function LineHeightSlider() {
  const [leading, setLeading] = useState(1.5);
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between font-mono text-[8.5px] text-muted-foreground tabular-nums">
        <span>Leading</span>
        <span className="text-foreground">{leading.toFixed(1)}×</span>
      </div>
      <p style={{ lineHeight: leading }} className="text-[9.5px] text-foreground">
        Generous vertical rhythm improves long-form scanability across screens.
      </p>
      <input
        type="range"
        min={12}
        max={20}
        value={Math.round(leading * 10)}
        onChange={(e) => setLeading(Number(e.target.value) / 10)}
        aria-label="Adjust line height"
        className="w-full accent-signal"
      />
    </div>
  );
}

function AriaLiveAnnouncer({ config }: ComponentPreviewProps) {
  const [mode, setMode] = useState<"polite" | "assertive">("polite");
  const [msg, setMsg] = useState("Saved 3 changes");
  const a = nextAccent(config, "#52c48c");
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-mono text-[8.5px] text-muted-foreground uppercase">
          <Volume2 className="h-3 w-3" style={{ color: a }} aria-hidden="true" />
          aria-live=&quot;{mode}&quot;
        </span>
        <button
          type="button"
          onClick={() => {
            const next = mode === "polite" ? "assertive" : "polite";
            setMode(next);
            setMsg(next === "polite" ? "Draft synced quietly" : "Connection dropped");
          }}
          className="flux-press rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8px] text-foreground uppercase"
        >
          Trigger
        </button>
      </div>
      <p role="status" aria-live={mode} className="rounded bg-stage px-2 py-1 font-mono text-[8.5px] text-foreground">
        {msg}
      </p>
    </div>
  );
}

export const A11Y_CONTROLS_PREVIEWS: PreviewMap = {
  "a11y-font-scale-stepper": FontScaleStepper,
  "a11y-contrast-ratio-badge": ContrastRatioBadge,
  "a11y-reading-ruler-bar": ReadingRulerBar,
  "a11y-motion-pref-card": MotionPrefCard,
  "a11y-captions-preview": CaptionsPreviewStrip,
  "a11y-focus-ring-preview": FocusRingStylePicker,
  "a11y-alt-text-editor": AltTextAuditCard,
  "a11y-skip-link-demo": SkipLinkDemoChip,
  "a11y-line-height-slider": LineHeightSlider,
  "a11y-aria-live-tester": AriaLiveAnnouncer,
};
