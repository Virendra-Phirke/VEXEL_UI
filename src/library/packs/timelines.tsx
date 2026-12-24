"use client";

import { useState, type ComponentType } from "react";
import { Check, ChevronRight, Folder, FolderOpen, FileCode2, Plus } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, readNum, readStr } from "@/library/packs/shared";

function AnimatedNodeBeam({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const dur = Math.round(2200 / readNum(config, "speed", 1));
  return (
    <div className="flex w-48 items-center gap-2">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border-strong bg-surface-elevated font-mono text-[9px] text-foreground">
        UI
      </span>
      <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-border">
        <span
          aria-hidden="true"
          style={{
            background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
            animation: `fx-beam-travel ${dur}ms linear infinite`,
          }}
          className="absolute inset-y-0 w-1/2"
        />
      </div>
      <span
        style={{ borderColor: `${accent}88` }}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border bg-stage font-mono text-[9px] text-foreground"
      >
        API
      </span>
    </div>
  );
}

function HubSpokeNetwork({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const dur = Math.round(2400 / readNum(config, "speed", 1));
  return (
    <div className="flex w-48 items-center justify-between">
      <span
        style={{ borderColor: accent }}
        className="flex h-9 w-9 items-center justify-center rounded-full border bg-surface-elevated font-mono text-[9px] text-foreground"
      >
        HUB
      </span>
      <div className="flex flex-1 flex-col gap-2 px-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="relative h-px w-full overflow-hidden bg-border">
            <span
              style={{
                background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
                animation: `fx-beam-travel ${dur}ms linear ${i * 380}ms infinite`,
              }}
              className="absolute inset-y-0 w-1/2"
            />
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-1.5">
        {["A", "B", "C"].map((id) => (
          <span key={id} className="flex h-4 w-4 items-center justify-center rounded bg-surface-elevated font-mono text-[8px] text-muted-foreground">
            {id}
          </span>
        ))}
      </div>
    </div>
  );
}

function VerticalChangelogList({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <ul className="relative space-y-2.5 pl-4 text-left">
      <span aria-hidden="true" className="absolute top-1.5 bottom-1.5 left-[4px] w-px bg-border-strong" />
      {["v1.2 Tokens", "v1.1 Codegen", "v1.0 Core"].map((item, i) => (
        <li key={item} className="relative flex items-center gap-2 font-mono text-[10px]">
          <span
            style={{ backgroundColor: i === 0 ? accent : "var(--border-strong)" }}
            className="absolute -left-4 h-2.5 w-2.5 rounded-full ring-2 ring-stage"
          />
          <span className={i === 0 ? "text-foreground" : "text-muted-foreground"}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function CommandPaletteRow({ config }: ComponentPreviewProps) {
  const [selected, setSelected] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  const rows = [
    { name: "Open Theme", key: "T" },
    { name: "Copy Snippet", key: "C" },
  ];
  return (
    <div className="w-48 space-y-1 rounded-lg border border-border-strong bg-stage p-1.5">
      {rows.map((r, i) => (
        <button
          key={r.name}
          type="button"
          onPointerEnter={() => setSelected(i)}
          onClick={() => setSelected(i)}
          style={{
            backgroundColor: selected === i ? `${accent}22` : "transparent",
          }}
          className="flex w-full items-center justify-between rounded px-2.5 py-1.5 text-xs text-foreground transition-colors"
        >
          <span>{r.name}</span>
          <kbd className="rounded border border-border bg-surface-elevated px-1.5 font-mono text-[9px] text-muted-foreground">
            {r.key}
          </kbd>
        </button>
      ))}
    </div>
  );
}

function FileTreeBranch({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(true);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 font-mono text-[11px]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 text-foreground"
      >
        <ChevronRight
          style={{
            transform: open ? "rotate(90deg)" : "rotate(0deg)",
            transition: "transform 160ms ease",
          }}
          className="h-3 w-3 text-muted-foreground"
          aria-hidden="true"
        />
        {open ? (
          <FolderOpen className="h-3.5 w-3.5" style={{ color: accent }} aria-hidden="true" />
        ) : (
          <Folder className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
        )}
        <span>library</span>
      </button>
      {open && (
        <div className="fx-pop-now mt-1.5 ml-4 space-y-1 border-l border-border pl-2.5 text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <FileCode2 className="h-3 w-3" aria-hidden="true" />
            <span>registry.ts</span>
          </div>
          <div className="flex items-center gap-1.5">
            <FileCode2 className="h-3 w-3" aria-hidden="true" />
            <span>runtime.css</span>
          </div>
        </div>
      )}
    </div>
  );
}

function ActivityFeedStream({ config }: ComponentPreviewProps) {
  const [items, setItems] = useState(["Ready", "Compiled"]);
  const accent = readStr(config, "accent", "#4ade80");
  return (
    <div className="w-48 space-y-2">
      <button
        type="button"
        onClick={() =>
          setItems((prev) => [`Event #${prev.length + 1}`, ...prev].slice(0, 3))
        }
        className="fx-press-btn inline-flex items-center gap-1 rounded border border-border-strong bg-surface-elevated px-2.5 py-1 font-mono text-[10px] text-foreground uppercase"
      >
        <Plus className="h-3 w-3" aria-hidden="true" />
        <span>Push Event</span>
      </button>
      <ul className="space-y-1">
        {items.map((item) => (
          <li
            key={item}
            style={{ borderColor: `${accent}44` }}
            className="fx-pop-now rounded border bg-stage px-2.5 py-1 font-mono text-[10px] text-foreground"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ShortcutKeyList({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-48 space-y-1.5 font-mono text-[10px]">
      {[
        ["Search", "/"],
        ["Save", "⌘S"],
        ["Undo", "⌘Z"],
      ].map(([label, key]) => (
        <div key={label} className="group flex items-center justify-between rounded px-2 py-1 hover:bg-surface-elevated">
          <span className="text-muted-foreground group-hover:text-foreground">{label}</span>
          <kbd style={{ borderColor: `${accent}55` }} className="rounded border bg-stage px-1.5 py-0.5 text-foreground transition-transform group-hover:scale-105">
            {key}
          </kbd>
        </div>
      ))}
    </div>
  );
}

function PipelineStageFlow({ config }: ComponentPreviewProps) {
  const [stage, setStage] = useState(1);
  const accent = readStr(config, "accent", "#4ade80");
  return (
    <div className="flex items-center gap-2">
      {["Lint", "Test", "Ship"].map((label, i) => {
        const done = i <= stage;
        return (
          <button
            key={label}
            type="button"
            onClick={() => setStage(i)}
            className="flex flex-col items-center gap-1"
          >
            <span
              style={{
                backgroundColor: done ? accent : "var(--surface-elevated)",
                color: done ? contrastInk(accent) : "var(--muted-foreground)",
                transition: "background-color 180ms ease",
              }}
              className="flex h-6 w-6 items-center justify-center rounded-full font-mono text-[9px]"
            >
              {done ? <Check className="h-3 w-3" aria-hidden="true" /> : i + 1}
            </span>
            <span className="font-mono text-[9px] text-muted-foreground uppercase">{label}</span>
          </button>
        );
      })}
    </div>
  );
}

export const TIMELINE_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "animated-node-beam": AnimatedNodeBeam,
  "hub-spoke-network": HubSpokeNetwork,
  "vertical-changelog-list": VerticalChangelogList,
  "command-palette-row": CommandPaletteRow,
  "file-tree-branch": FileTreeBranch,
  "activity-feed-stream": ActivityFeedStream,
  "shortcut-key-list": ShortcutKeyList,
  "pipeline-stage-flow": PipelineStageFlow,
};
