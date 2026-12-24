"use client";

import { useState, type ComponentType } from "react";
import { X } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { readNum, readStr } from "@/library/packs/shared";

function LiveBeaconBadge({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#52c48c");
  const dur = Math.round(1700 / readNum(config, "speed", 1));
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface-elevated px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-foreground uppercase">
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span
          style={{ backgroundColor: accent, animation: `fx-pulse-ring ${dur}ms ease-out infinite` }}
          className="absolute inset-0 rounded-full"
        />
        <span style={{ backgroundColor: accent }} className="relative h-2 w-2 rounded-full" />
      </span>
      {readStr(config, "label", "Live")}
    </span>
  );
}

function ShimmerTagBadge({ config }: ComponentPreviewProps) {
  return (
    <span
      style={{ borderColor: readStr(config, "accent", "#8fa2ff") + "66" }}
      className="fx-shimmer-track relative inline-flex overflow-hidden rounded-full border bg-surface-elevated px-3.5 py-1 font-mono text-[10px] tracking-[0.12em] text-foreground uppercase"
    >
      {readStr(config, "label", "v2.0 Beta")}
    </span>
  );
}

function RollCounterBadge({ config }: ComponentPreviewProps) {
  const [n, setN] = useState(7);
  return (
    <button
      type="button"
      onClick={() => setN((v) => v + 1)}
      className="fx-press-btn inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface-elevated px-3 py-1 text-xs text-foreground"
    >
      <span>Inbox</span>
      <span
        key={n}
        style={{ backgroundColor: readStr(config, "accent", "#8fa2ff") }}
        className="fx-pop-now inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#0a0b0e] tabular-nums"
      >
        {n}
      </span>
    </button>
  );
}

function DismissChipBadge({ config }: ComponentPreviewProps) {
  const [visible, setVisible] = useState(true);
  if (!visible) {
    return (
      <button
        type="button"
        onClick={() => setVisible(true)}
        className="font-mono text-[10px] text-muted-foreground uppercase underline"
      >
        Restore chip
      </button>
    );
  }
  return (
    <span
      style={{ borderColor: readStr(config, "accent", "#8fa2ff") + "66" }}
      className="fx-pop-now inline-flex items-center gap-1.5 rounded-full border bg-surface-elevated py-1 pr-1.5 pl-3 text-xs text-foreground"
    >
      <span>{readStr(config, "label", "GPU Accelerated")}</span>
      <button
        type="button"
        aria-label="Dismiss chip"
        onClick={() => setVisible(false)}
        className="fx-press-btn rounded-full p-0.5 text-muted-foreground hover:bg-background hover:text-foreground"
      >
        <X className="h-3 w-3" aria-hidden="true" />
      </button>
    </span>
  );
}

function StatusDotChip({ config }: ComponentPreviewProps) {
  const states = [
    { label: "Operational", color: "#52c48c" },
    { label: "Degraded", color: "#e3b261" },
    { label: "Offline", color: "#f06464" },
  ];
  const [idx, setIdx] = useState(0);
  const current = states[idx]!;
  return (
    <button
      type="button"
      onClick={() => setIdx((i) => (i + 1) % states.length)}
      style={{ borderColor: `${config.accent ? String(config.accent) : current.color}44` }}
      className="fx-press-btn inline-flex items-center gap-2 rounded-md border bg-stage px-3 py-1.5 font-mono text-[11px] text-foreground"
    >
      <span key={idx} className="fx-pop-now h-2 w-2 rounded-full" style={{ backgroundColor: current.color }} />
      <span>{current.label}</span>
    </button>
  );
}

function BeamPillBadge({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const dur = Math.round(2800 / readNum(config, "speed", 1));
  return (
    <span className="relative inline-flex overflow-hidden rounded-full p-px">
      <span
        aria-hidden="true"
        style={{
          background: `conic-gradient(from 0deg, transparent 65%, ${accent} 100%)`,
          animation: `fx-beam-rotate ${dur}ms linear infinite`,
        }}
        className="pointer-events-none absolute top-1/2 left-1/2 h-[320%] w-[320%]"
      />
      <span className="relative rounded-full bg-surface px-3 py-1 font-mono text-[10px] tracking-[0.1em] text-foreground uppercase">
        {readStr(config, "label", "Featured")}
      </span>
    </span>
  );
}

function KeycapPressBadge({ config }: ComponentPreviewProps) {
  const [down, setDown] = useState(false);
  return (
    <div className="flex items-center gap-2">
      {["⌘", "K"].map((key) => (
        <kbd
          key={key}
          onPointerDown={() => setDown(true)}
          onPointerUp={() => setDown(false)}
          onPointerLeave={() => setDown(false)}
          style={{
            borderColor: down ? readStr(config, "accent", "#8fa2ff") : undefined,
            transform: down ? "translateY(2px)" : "translateY(0)",
            transition: "transform 90ms ease, border-color 120ms ease",
          }}
          className="cursor-pointer rounded border border-b-2 border-border-strong bg-surface-elevated px-2.5 py-1 font-mono text-xs text-foreground select-none"
        >
          {key}
        </kbd>
      ))}
    </div>
  );
}

function AvatarHaloBadge({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const dur = Math.round(2400 / readNum(config, "speed", 1));
  return (
    <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-surface-elevated">
      <span
        aria-hidden="true"
        style={{
          borderColor: accent,
          animation: `fx-pulse-ring ${dur}ms ease-out infinite`,
        }}
        className="absolute inset-0 rounded-full border"
      />
      <span className="font-serif text-lg text-foreground">FX</span>
    </div>
  );
}

function RibbonCornerBadge({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#e3b261");
  return (
    <div className="relative h-20 w-40 overflow-hidden rounded-lg border border-border-strong bg-surface-elevated p-3">
      <span
        style={{ backgroundColor: accent }}
        className="absolute top-3 -right-7 w-24 rotate-45 py-0.5 text-center font-mono text-[9px] font-medium tracking-[0.1em] uppercase text-[#0a0b0e]"
      >
        {readStr(config, "label", "New")}
      </span>
      <p className="text-xs font-medium text-foreground">Module Plate</p>
      <p className="mt-1 font-mono text-[10px] text-muted-foreground">Corner tag</p>
    </div>
  );
}

export const BADGE_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "live-beacon-badge": LiveBeaconBadge,
  "shimmer-tag-badge": ShimmerTagBadge,
  "roll-counter-badge": RollCounterBadge,
  "dismiss-chip-badge": DismissChipBadge,
  "status-dot-chip": StatusDotChip,
  "beam-pill-badge": BeamPillBadge,
  "keycap-press-badge": KeycapPressBadge,
  "avatar-halo-badge": AvatarHaloBadge,
  "ribbon-corner-badge": RibbonCornerBadge,
};
