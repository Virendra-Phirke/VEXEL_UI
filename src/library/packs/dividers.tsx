"use client";

import type { ComponentType } from "react";
import type { ComponentPreviewProps } from "@/library/types";
import { readNum, readStr } from "@/library/packs/shared";

function TravelingBeamDivider({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const dur = Math.round(2400 / readNum(config, "speed", 1));
  return (
    <div className="relative h-px w-48 overflow-hidden bg-border-strong">
      <span
        aria-hidden="true"
        style={{
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
          animation: `fx-beam-travel ${dur}ms linear infinite`,
        }}
        className="absolute inset-y-0 w-1/3"
      />
    </div>
  );
}

function TickRulerDivider({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 items-end justify-between border-b border-border-strong pb-0.5">
      {Array.from({ length: 13 }, (_, i) => (
        <span
          key={i}
          style={{
            backgroundColor: i % 4 === 0 ? accent : "var(--border-strong)",
            height: i % 4 === 0 ? "12px" : "6px",
          }}
          className="w-px"
        />
      ))}
    </div>
  );
}

function CenterBadgeDivider({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 items-center gap-2">
      <span className="h-px flex-1 bg-border-strong" />
      <span
        style={{ borderColor: `${accent}66`, color: accent }}
        className="rounded-full border bg-stage px-2.5 py-0.5 font-mono text-[9px] tracking-[0.12em] uppercase"
      >
        {readStr(config, "label", "Or")}
      </span>
      <span className="h-px flex-1 bg-border-strong" />
    </div>
  );
}

function DiamondAxisDivider({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#e0ad52");
  return (
    <div className="flex w-48 items-center gap-3">
      <span className="h-px flex-1 bg-border-strong" />
      <span
        style={{ backgroundColor: accent }}
        className="h-2.5 w-2.5 rotate-45 transition-transform duration-200 hover:rotate-90"
      />
      <span className="h-px flex-1 bg-border-strong" />
    </div>
  );
}

function SectionMarkerRule({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="group flex w-48 items-center gap-2 font-mono text-[10px] uppercase">
      <span style={{ color: accent }} className="tabular-nums">
        01
      </span>
      <span className="text-foreground transition-transform duration-200 group-hover:translate-x-1">
        {readStr(config, "label", "Chapter")}
      </span>
      <span className="h-px flex-1 bg-border-strong" />
    </div>
  );
}

function WindowChromeMockup({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-48 overflow-hidden rounded-lg border border-border-strong bg-stage">
      <div className="flex items-center gap-1.5 border-b border-border bg-surface-elevated px-2.5 py-1.5">
        <span className="h-2 w-2 rounded-full bg-danger/80" />
        <span className="h-2 w-2 rounded-full bg-[#e0ad52]/80" />
        <span className="h-2 w-2 rounded-full bg-success/80" />
        <span className="ml-2 truncate font-mono text-[8px] text-muted-foreground">
          vexel.ui/studio
        </span>
      </div>
      <div
        style={{ background: `linear-gradient(120deg, ${accent}22, transparent 70%)` }}
        className="h-10"
      />
    </div>
  );
}

function CornerCrossRule({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="relative flex h-8 w-48 items-center justify-center">
      <span className="h-px w-full bg-border-strong" />
      <span style={{ backgroundColor: accent }} className="absolute h-5 w-px" />
      <span style={{ borderColor: accent }} className="absolute h-3 w-3 rounded-full border bg-stage" />
    </div>
  );
}

function TaperedHairlineRule({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div
      style={{
        background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
      }}
      className="h-px w-48"
    />
  );
}

export const DIVIDER_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "traveling-beam-divider": TravelingBeamDivider,
  "tick-ruler-divider": TickRulerDivider,
  "center-badge-divider": CenterBadgeDivider,
  "diamond-axis-divider": DiamondAxisDivider,
  "section-marker-rule": SectionMarkerRule,
  "window-chrome-mockup": WindowChromeMockup,
  "corner-cross-rule": CornerCrossRule,
  "tapered-hairline-rule": TaperedHairlineRule,
};
