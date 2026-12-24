"use client";

import { useState, type ComponentType } from "react";
import { ChevronRight, Command, Home, Layers, Settings, Sparkles } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, readEase, readNum, readStr } from "@/library/packs/shared";

function SlidingPillTabs({ config }: ComponentPreviewProps) {
  const tabs = ["Overview", "Motion", "Tokens"];
  const [active, setActive] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div role="tablist" aria-label="Sliding tabs" className="relative grid grid-cols-3 rounded-full border border-border-strong bg-stage p-1">
      <span
        aria-hidden="true"
        style={{
          backgroundColor: accent,
          transform: `translateX(${active * 100}%)`,
          transition: `transform ${readNum(config, "duration", 220)}ms ${readEase(config)}`,
        }}
        className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(33.333%-2.6px)] rounded-full"
      />
      {tabs.map((label, i) => (
        <button
          key={label}
          type="button"
          role="tab"
          aria-selected={active === i}
          onClick={() => setActive(i)}
          className={`relative z-10 px-3 py-1 font-mono text-[10px] uppercase transition-colors ${
            active === i ? "text-[#0a0b0e] font-medium" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function ClipPathTabs({ config }: ComponentPreviewProps) {
  const tabs = ["Design", "Code", "Spec"];
  const [active, setActive] = useState(1);
  const leftInset = active * 33.333;
  const rightInset = (2 - active) * 33.333;
  const accent = readStr(config, "accent", "#8fa2ff");

  return (
    <div className="relative inline-grid grid-cols-3 rounded-md border border-border-strong bg-stage p-1 font-mono text-[10px] uppercase">
      {tabs.map((tab, i) => (
        <button
          key={tab}
          type="button"
          onClick={() => setActive(i)}
          className="px-3 py-1.5 text-muted-foreground hover:text-foreground"
        >
          {tab}
        </button>
      ))}
      <div
        aria-hidden="true"
        style={{
          backgroundColor: accent,
          color: contrastInk(accent),
          clipPath: `inset(4px ${rightInset}% 4px ${leftInset}% round 4px)`,
          transition: `clip-path ${readNum(config, "duration", 240)}ms ${readEase(config)}`,
        }}
        className="pointer-events-none absolute inset-0 grid grid-cols-3 p-1 font-medium"
      >
        {tabs.map((tab) => (
          <span key={tab} className="flex items-center justify-center">
            {tab}
          </span>
        ))}
      </div>
    </div>
  );
}

function HoverDock({ config }: ComponentPreviewProps) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const icons = [Home, Layers, Sparkles, Settings];
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div
      onPointerLeave={() => setHoverIdx(null)}
      className="flex items-end gap-2 rounded-full border border-border-strong bg-surface-elevated px-3 py-2"
    >
      {icons.map((Icon, i) => {
        const dist = hoverIdx === null ? 9 : Math.abs(hoverIdx - i);
        const scale = dist === 0 ? 1.28 : dist === 1 ? 1.12 : 1;
        const lift = dist === 0 ? -5 : dist === 1 ? -2 : 0;
        return (
          <button
            key={i}
            type="button"
            aria-label={`Dock item ${i + 1}`}
            onPointerEnter={() => setHoverIdx(i)}
            style={{
              transform: `translateY(${lift}px) scale(${scale})`,
              color: dist === 0 ? accent : undefined,
              transition: `transform ${readNum(config, "duration", 180)}ms ${readEase(config)}, color 140ms ease`,
            }}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-stage text-foreground"
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}

function ExpandingBreadcrumb({ config }: ComponentPreviewProps) {
  const [expanded, setExpanded] = useState(false);
  const items = expanded ? ["Vexel", "Library", "Motion", "Tabs"] : ["Vexel", "…", "Tabs"];
  return (
    <nav aria-label="Breadcrumb demo" className="flex items-center gap-1 font-mono text-[11px]">
      {items.map((item, idx) => (
        <span key={`${item}-${idx}`} className="flex items-center gap-1">
          {idx > 0 && <ChevronRight className="h-3 w-3 text-muted-foreground" aria-hidden="true" />}
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            style={{
              color: idx === items.length - 1 ? readStr(config, "accent", "#8fa2ff") : undefined,
            }}
            className="fx-press-btn rounded px-1.5 py-0.5 text-muted-foreground hover:bg-surface-elevated hover:text-foreground"
          >
            {item}
          </button>
        </span>
      ))}
    </nav>
  );
}

function MorphMenuIcon({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  const dur = readNum(config, "duration", 220);
  const ease = readEase(config);
  const color = open ? readStr(config, "accent", "#8fa2ff") : "var(--foreground)";
  return (
    <button
      type="button"
      onClick={() => setOpen((v) => !v)}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      className="fx-press-btn flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-md border border-border-strong bg-surface-elevated"
    >
      <span
        style={{
          backgroundColor: color,
          transform: open ? "translateY(4px) rotate(45deg)" : "translateY(0) rotate(0deg)",
          transition: `transform ${dur}ms ${ease}, background-color 160ms ease`,
        }}
        className="block h-[1.5px] w-4 rounded-full"
      />
      <span
        style={{
          backgroundColor: color,
          transform: open ? "translateY(-3.5px) rotate(-45deg)" : "translateY(0) rotate(0deg)",
          transition: `transform ${dur}ms ${ease}, background-color 160ms ease`,
        }}
        className="block h-[1.5px] w-4 rounded-full"
      />
    </button>
  );
}

function VerticalRailNav({ config }: ComponentPreviewProps) {
  const items = ["Intro", "Engine", "Export"];
  const [idx, setIdx] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="relative flex flex-col gap-1 pl-3">
      <span aria-hidden="true" className="absolute top-1 bottom-1 left-0 w-px bg-border" />
      <span
        aria-hidden="true"
        style={{
          backgroundColor: accent,
          transform: `translateY(${idx * 28}px)`,
          transition: `transform ${readNum(config, "duration", 200)}ms ${readEase(config)}`,
        }}
        className="absolute top-1 left-0 h-5 w-0.5 rounded-full"
      />
      {items.map((item, i) => (
        <button
          key={item}
          type="button"
          onClick={() => setIdx(i)}
          className={`h-6 text-left font-mono text-[11px] uppercase transition-colors ${
            idx === i ? "text-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

function ReadingProgressBar({ config }: ComponentPreviewProps) {
  const [progress, setProgress] = useState(0.55);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-52 space-y-3">
      <div className="h-1 w-full overflow-hidden rounded-full bg-border">
        <div
          style={{
            backgroundColor: accent,
            transform: `scaleX(${progress})`,
            transformOrigin: "left center",
            transition: `transform ${readNum(config, "duration", 180)}ms ${readEase(config)}`,
          }}
          className="h-full w-full"
        />
      </div>
      <input
        type="range"
        min={0.05}
        max={1}
        step={0.05}
        value={progress}
        aria-label="Simulated scroll progress"
        onChange={(e) => setProgress(Number(e.target.value))}
        className="flux-slider"
      />
    </div>
  );
}

function OriginDropdown({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="fx-press-btn rounded-md border border-border-strong bg-surface-elevated px-3.5 py-1.5 text-xs font-medium text-foreground"
      >
        Menu ▾
      </button>
      <div
        aria-hidden={!open}
        style={{
          transformOrigin: "top left",
          transform: open ? "scale(1) translateY(0)" : "scale(0.95) translateY(-4px)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: `transform ${readNum(config, "duration", 160)}ms ${readEase(config)}, opacity 140ms ease`,
        }}
        className="absolute top-full left-0 z-20 mt-1.5 w-32 rounded-md border border-border-strong bg-surface-elevated p-1 shadow-xl"
      >
        {["Duplicate", "Export", "Archive"].map((action) => (
          <button
            key={action}
            type="button"
            onClick={() => setOpen(false)}
            className="block w-full rounded px-2.5 py-1.5 text-left text-xs text-foreground hover:bg-background"
          >
            {action}
          </button>
        ))}
      </div>
    </div>
  );
}

function CommandPillTrigger({ config }: ComponentPreviewProps) {
  return (
    <button
      type="button"
      style={{ borderColor: readStr(config, "accent", "#8fa2ff") + "55" }}
      className="fx-press-btn group flex items-center gap-4 rounded-full border bg-stage px-3.5 py-2 text-xs text-muted-foreground hover:border-border-strong hover:text-foreground"
    >
      <span className="inline-flex items-center gap-1.5">
        <Command className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Quick Jump</span>
      </span>
      <kbd className="rounded border border-border bg-surface-elevated px-1.5 py-0.5 font-mono text-[10px] text-foreground transition-transform duration-150 group-hover:scale-105">
        ⌘K
      </kbd>
    </button>
  );
}

function StepTracker({ config }: ComponentPreviewProps) {
  const [step, setStep] = useState(1);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex items-center gap-2">
        {[0, 1, 2, 3].map((i) => {
          const active = i <= step;
          return (
            <button
              key={i}
              type="button"
              onClick={() => setStep(i)}
              aria-label={`Jump to step ${i + 1}`}
              style={{
                backgroundColor: active ? accent : "#26262f",
                transform: i === step ? "scaleX(1.3)" : "scaleX(1)",
                transition: `transform ${readNum(config, "duration", 220)}ms ${readEase(config)}, background-color 180ms ease`,
              }}
              className="h-1.5 w-6 rounded-full"
            />
          );
        })}
      </div>
      <span className="font-mono text-[10px] text-muted-foreground uppercase tabular-nums">
        Step {step + 1} / 4
      </span>
    </div>
  );
}

export const NAVIGATION_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "sliding-pill-tabs": SlidingPillTabs,
  "clip-path-tabs": ClipPathTabs,
  "hover-dock": HoverDock,
  "expanding-breadcrumb": ExpandingBreadcrumb,
  "morph-menu-icon": MorphMenuIcon,
  "vertical-rail-nav": VerticalRailNav,
  "reading-progress-bar": ReadingProgressBar,
  "origin-dropdown": OriginDropdown,
  "command-pill-trigger": CommandPillTrigger,
  "step-tracker": StepTracker,
};
