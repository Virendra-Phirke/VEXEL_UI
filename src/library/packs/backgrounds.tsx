"use client";

import type { ComponentType } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { readNum, readStr } from "@/library/packs/shared";

function PulseDotGrid({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const dur = Math.round(3200 / readNum(config, "speed", 1));
  return (
    <div className="relative h-24 w-44 overflow-hidden rounded-md border border-border-strong bg-stage">
      <div
        aria-hidden="true"
        style={{
          backgroundImage: `radial-gradient(${accent} 1px, transparent 1px)`,
          backgroundSize: "14px 14px",
          animation: `fx-dot-breathe ${dur}ms ease-in-out infinite`,
        }}
        className="absolute inset-0"
      />
    </div>
  );
}

function HairlineMeshSurface({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div
      style={{
        backgroundImage: `linear-gradient(to right, ${accent}24 1px, transparent 1px), linear-gradient(to bottom, ${accent}24 1px, transparent 1px)`,
        backgroundSize: "20px 20px",
      }}
      className="flex h-24 w-44 items-center justify-center rounded-md border border-border-strong bg-stage"
    >
      <span className="font-mono text-[10px] text-foreground/80 uppercase">Blueprint</span>
    </div>
  );
}

function SubtleAuroraSurface({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const dur = Math.round(7000 / readNum(config, "speed", 1));
  return (
    <div className="relative h-24 w-44 overflow-hidden rounded-md border border-border-strong bg-stage">
      <span
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle, ${accent}99 0%, transparent 70%)`,
          animation: `fx-aurora ${dur}ms ease-in-out infinite`,
        }}
        className="absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
      />
    </div>
  );
}

function RadialFocusSurface({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#e3b261");
  return (
    <div
      style={{
        background: `radial-gradient(circle at 50% 0%, ${accent}45 0%, var(--stage) 72%)`,
      }}
      className="flex h-24 w-44 items-end rounded-md border border-border-strong p-3"
    >
      <span className="font-mono text-[10px] text-foreground uppercase">Horizon Wash</span>
    </div>
  );
}

function HorizonGlowSurface({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#52c48c");
  return (
    <div
      style={{
        background: `linear-gradient(180deg, var(--stage) 0%, var(--surface) 72%, ${accent}38 100%)`,
      }}
      className="flex h-24 w-44 items-center justify-center rounded-md border border-border-strong"
    >
      <span className="font-mono text-[10px] text-foreground uppercase">Stage Rim</span>
    </div>
  );
}

function LiveCanvasPortal({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <Link
      href="/studio"
      style={{ borderColor: accent + "66" }}
      className="fx-press-btn flex h-24 w-44 flex-col justify-between rounded-md border bg-gradient-to-br from-stage to-surface-elevated p-3 hover:border-foreground/50"
    >
      <span className="font-mono text-[10px] uppercase" style={{ color: accent }}>
        Canvas 2D Engine
      </span>
      <span className="inline-flex items-center justify-between text-xs font-medium text-foreground">
        <span>Open BG Studio</span>
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    </Link>
  );
}

export const BACKGROUND_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "pulse-dot-grid": PulseDotGrid,
  "hairline-mesh": HairlineMeshSurface,
  "subtle-aurora": SubtleAuroraSurface,
  "radial-focus-surface": RadialFocusSurface,
  "horizon-rim-surface": HorizonGlowSurface,
  "live-canvas-portal": LiveCanvasPortal,
};
