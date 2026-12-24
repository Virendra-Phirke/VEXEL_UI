"use client";

import { useState, type ComponentType } from "react";
import type { ComponentPreviewProps } from "@/library/types";
import { readNum, readStr } from "@/library/packs/shared";

function HorizontalTicker({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const dur = Math.round(9000 / readNum(config, "speed", 1));
  const items = [readStr(config, "label", "VEXEL"), "GPU", "60 FPS", "TSX"];
  return (
    <div className="fx-marquee-group w-48 overflow-hidden rounded-md border border-border-strong bg-stage py-2.5">
      <div
        style={{ animation: `fx-marquee-x ${dur}ms linear infinite` }}
        className="fx-marquee-track flex w-max gap-4 font-mono text-[10px] tracking-[0.14em] uppercase whitespace-nowrap"
      >
        {[...items, ...items].map((word, i) => (
          <span key={i} style={{ color: i % 2 === 0 ? accent : "var(--muted-foreground)" }}>
            {word}
          </span>
        ))}
      </div>
    </div>
  );
}

function DualOppositeMarquee({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const dur = Math.round(8500 / readNum(config, "speed", 1));
  const row = ["MOTION", "CSS", "REACT", "UI"];
  return (
    <div className="fx-marquee-group w-48 space-y-1.5 overflow-hidden">
      <div className="overflow-hidden rounded border border-border bg-stage py-1">
        <div
          style={{ animation: `fx-marquee-x ${dur}ms linear infinite` }}
          className="fx-marquee-track flex w-max gap-3 font-mono text-[9px] uppercase whitespace-nowrap"
        >
          {[...row, ...row].map((w, i) => (
            <span key={i} style={{ color: i % 2 === 0 ? accent : "var(--foreground)" }}>
              {w}
            </span>
          ))}
        </div>
      </div>
      <div className="overflow-hidden rounded border border-border bg-stage py-1">
        <div
          style={{ animation: `fx-marquee-x-rev ${dur * 1.15}ms linear infinite` }}
          className="fx-marquee-track flex w-max gap-3 font-mono text-[9px] text-muted-foreground uppercase whitespace-nowrap"
        >
          {[...row, ...row].map((w, i) => (
            <span key={i}>{w} ·</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function VerticalFeedTicker({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const dur = Math.round(7000 / readNum(config, "speed", 1));
  const rows = ["Build passed", "Tokens synced", "PR approved", "Asset exported"];
  return (
    <div className="fx-marquee-group h-20 w-48 overflow-hidden rounded-md border border-border-strong bg-stage px-3">
      <div
        style={{ animation: `fx-marquee-y ${dur}ms linear infinite` }}
        className="fx-marquee-track flex flex-col"
      >
        {[...rows, ...rows].map((row, i) => (
          <span key={i} className="flex h-7 items-center gap-2 font-mono text-[10px] text-foreground">
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accent }} />
            {row}
          </span>
        ))}
      </div>
    </div>
  );
}

function CardCarouselLoop({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const dur = Math.round(11000 / readNum(config, "speed", 1));
  const cards = ["Crisp", "Fast", "Zero Deps", "Typed"];
  return (
    <div className="fx-marquee-group w-48 overflow-hidden">
      <div
        style={{ animation: `fx-marquee-x ${dur}ms linear infinite` }}
        className="fx-marquee-track flex w-max gap-2"
      >
        {[...cards, ...cards].map((label, i) => (
          <span
            key={i}
            style={{ borderColor: i % 2 === 0 ? `${accent}66` : undefined }}
            className="flex h-14 w-20 shrink-0 items-end rounded-md border border-border-strong bg-surface-elevated p-2 font-mono text-[9px] text-foreground uppercase"
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

function EdgeMaskTicker({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const dur = Math.round(8000 / readNum(config, "speed", 1));
  const words = ["Smooth", "Native", "Light", "Modular"];
  return (
    <div
      style={{
        maskImage: "linear-gradient(to right, transparent, black 22%, black 78%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 22%, black 78%, transparent)",
      }}
      className="fx-marquee-group w-48 overflow-hidden py-2"
    >
      <div
        style={{ animation: `fx-marquee-x ${dur}ms linear infinite` }}
        className="fx-marquee-track flex w-max gap-4 font-serif text-lg italic whitespace-nowrap"
      >
        {[...words, ...words].map((w, i) => (
          <span key={i} style={{ color: i % 2 === 0 ? accent : "var(--foreground)" }}>
            {w}
          </span>
        ))}
      </div>
    </div>
  );
}

function DiagonalTapeRibbon({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#e0ad52");
  const dur = Math.round(7500 / readNum(config, "speed", 1));
  const text = readStr(config, "label", "RELEASE");
  return (
    <div className="relative flex h-20 w-48 items-center justify-center overflow-hidden rounded-md border border-border-strong bg-stage">
      <div
        style={{ backgroundColor: accent }}
        className="fx-marquee-group w-64 -rotate-6 py-1 text-[#0a0b0e]"
      >
        <div
          style={{ animation: `fx-marquee-x ${dur}ms linear infinite` }}
          className="fx-marquee-track flex w-max gap-3 font-mono text-[10px] font-medium tracking-[0.14em] uppercase whitespace-nowrap"
        >
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i}>{text} ·</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function PauseToggleMarquee({ config }: ComponentPreviewProps) {
  const [paused, setPaused] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  const dur = Math.round(8000 / readNum(config, "speed", 1));
  const items = ["PLAY", "PAUSE", "STEP", "EXPORT"];
  return (
    <button
      type="button"
      onClick={() => setPaused((v) => !v)}
      className="w-48 overflow-hidden rounded-md border border-border-strong bg-stage py-2 text-left"
      aria-label={paused ? "Resume marquee" : "Pause marquee"}
    >
      <span
        style={{
          animation: `fx-marquee-x ${dur}ms linear infinite`,
          animationPlayState: paused ? "paused" : "running",
        }}
        className="flex w-max gap-3 font-mono text-[10px] uppercase whitespace-nowrap"
      >
        {[...items, ...items].map((w, i) => (
          <span key={i} style={{ color: paused ? "var(--muted-foreground)" : i % 2 === 0 ? accent : "var(--foreground)" }}>
            {w}
          </span>
        ))}
      </span>
    </button>
  );
}

function StackedWordStream({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const dur = Math.round(12000 / readNum(config, "speed", 1));
  return (
    <div className="fx-marquee-group w-48 space-y-0.5 overflow-hidden py-1">
      <div
        style={{ animation: `fx-marquee-x ${dur}ms linear infinite` }}
        className="fx-marquee-track flex w-max gap-3 font-serif text-base text-foreground whitespace-nowrap"
      >
        {["Design", "Motion", "Craft", "Design", "Motion", "Craft"].map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </div>
      <div
        style={{ animation: `fx-marquee-x-rev ${dur}ms linear infinite` }}
        className="fx-marquee-track flex w-max gap-3 font-mono text-[10px] uppercase whitespace-nowrap"
      >
        {["TOKENS", "TRANSFORM", "OPACITY", "TOKENS", "TRANSFORM", "OPACITY"].map((w, i) => (
          <span key={i} style={{ color: accent }}>
            {w}
          </span>
        ))}
      </div>
    </div>
  );
}

export const MARQUEE_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "horizontal-logo-ticker": HorizontalTicker,
  "dual-opposite-marquee": DualOppositeMarquee,
  "vertical-feed-ticker": VerticalFeedTicker,
  "card-carousel-loop": CardCarouselLoop,
  "edge-mask-ticker": EdgeMaskTicker,
  "diagonal-tape-ribbon": DiagonalTapeRibbon,
  "pause-toggle-marquee": PauseToggleMarquee,
  "stacked-word-stream": StackedWordStream,
};
