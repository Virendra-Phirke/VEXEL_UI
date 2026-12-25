"use client";

import { useState } from "react";
import { Check, MessageSquare, RotateCcw, Upload, X } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, nextAccent, type PreviewMap } from "@/library/packs-next/next-shared";

function MiniKanbanBoard({ config }: ComponentPreviewProps) {
  const [col, setCol] = useState(0);
  const a = nextAccent(config, "#8fa2ff");
  const cols = ["Todo", "Doing", "Done"];
  return (
    <div className="grid w-64 grid-cols-3 gap-1.5 rounded-xl border border-border-strong bg-stage p-2">
      {cols.map((name, i) => (
        <button
          key={name}
          type="button"
          onClick={() => setCol(i)}
          className="flex min-h-18 flex-col gap-1.5 rounded-md bg-surface p-1.5 text-left"
        >
          <span className="font-mono text-[7.5px] text-muted-foreground uppercase">{name}</span>
          {col === i && (
            <span
              style={{ borderColor: a, backgroundColor: `${a}20` }}
              className="rounded border px-1.5 py-1 font-mono text-[7.5px] text-foreground"
            >
              Ship UI
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

function ShortcutCheatSheet({ config }: ComponentPreviewProps) {
  const [active, setActive] = useState("K");
  const a = nextAccent(config, "#c4a7ff");
  const keys = [
    ["⌘K", "Search"],
    ["/", "Filter"],
    ["←/→", "Step"],
    ["Esc", "Close"],
  ] as const;
  return (
    <div className="grid w-60 grid-cols-2 gap-1.5 rounded-xl border border-border-strong bg-surface p-2.5 font-mono text-[8.5px]">
      {keys.map(([k, desc]) => (
        <button
          key={k}
          type="button"
          onClick={() => setActive(k)}
          style={{ borderColor: active === k ? a : undefined }}
          className="flex items-center justify-between rounded border border-border bg-stage px-2 py-1 text-left"
        >
          <span style={{ color: a }}>{k}</span>
          <span className="text-muted-foreground">{desc}</span>
        </button>
      ))}
    </div>
  );
}

function InlineEditableTitle({ config }: ComponentPreviewProps) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState("Q1 Launch Spec");
  const a = nextAccent(config, "#34d399");
  return editing ? (
    <input
      autoFocus
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      onBlur={() => setEditing(false)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === "Escape") setEditing(false);
      }}
      style={{ borderColor: a }}
      className="w-56 rounded-lg border bg-stage px-3 py-1.5 text-sm font-semibold text-foreground focus:outline-none"
    />
  ) : (
    <button
      type="button"
      onClick={() => setEditing(true)}
      className="w-56 rounded-lg border border-dashed border-border-strong bg-surface px-3 py-1.5 text-left text-sm font-semibold text-foreground hover:border-signal"
    >
      {title}
    </button>
  );
}

function UndoSnackbar({ config }: ComponentPreviewProps) {
  const [undone, setUndone] = useState(false);
  const a = nextAccent(config, "#e3b261");
  return (
    <div className="w-60 overflow-hidden rounded-lg border border-border-strong bg-surface shadow-lg">
      <div className="flex items-center justify-between px-3 py-2 text-[10px]">
        <span className="text-foreground">{undone ? "Restored item" : "Archived 1 draft"}</span>
        <button
          type="button"
          onClick={() => setUndone((v) => !v)}
          style={{ color: a }}
          className="inline-flex items-center gap-1 font-mono text-[9px] font-semibold uppercase"
        >
          <RotateCcw className="h-2.5 w-2.5" /> {undone ? "Reset" : "Undo"}
        </button>
      </div>
      <div className="h-0.5 w-full bg-border">
        <span
          style={{
            backgroundColor: a,
            transformOrigin: "left center",
            transform: `scaleX(${undone ? 1 : 0.42})`,
            transition: "transform 240ms ease",
          }}
          className="block h-full w-full"
        />
      </div>
    </div>
  );
}

function UploadQueueCard({ config }: ComponentPreviewProps) {
  const [paused, setPaused] = useState(false);
  const a = nextAccent(config, "#60a5fa");
  const files = [
    ["hero-v2.webp", 100],
    ["tokens.css", paused ? 48 : 74],
  ] as const;
  return (
    <div className="w-60 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between font-mono text-[8px] text-muted-foreground uppercase">
        <span className="inline-flex items-center gap-1"><Upload style={{ color: a }} className="h-3 w-3" /> Queue</span>
        <button type="button" onClick={() => setPaused((p) => !p)} style={{ color: a }}>
          {paused ? "Resume" : "Pause"}
        </button>
      </div>
      {files.map(([name, pct]) => (
        <div key={name} className="space-y-1 font-mono text-[8.5px]">
          <div className="flex justify-between text-foreground"><span>{name}</span><span>{pct}%</span></div>
          <div className="h-1 rounded bg-border-strong"><span style={{ width: `${pct}%`, backgroundColor: a }} className="block h-full rounded" /></div>
        </div>
      ))}
    </div>
  );
}

function CommentReplyThread({ config }: ComponentPreviewProps) {
  const [resolved, setResolved] = useState(false);
  const a = nextAccent(config, "#34d399");
  return (
    <div className="w-60 space-y-2 rounded-xl border border-border-strong bg-surface p-3 text-left">
      <div className="flex items-center justify-between text-[9px]">
        <span className="inline-flex items-center gap-1 font-semibold text-foreground">
          <MessageSquare style={{ color: a }} className="h-3 w-3" /> @maya
        </span>
        <button
          type="button"
          onClick={() => setResolved((v) => !v)}
          style={{ color: resolved ? a : undefined }}
          className="inline-flex items-center gap-0.5 font-mono text-[8px] text-muted-foreground uppercase"
        >
          <Check className="h-2.5 w-2.5" /> {resolved ? "Resolved" : "Resolve"}
        </button>
      </div>
      <p className="text-[9px] text-muted-foreground">Love the smoother spring curve on the sidebar.</p>
    </div>
  );
}

function FilterChipBar({ config }: ComponentPreviewProps) {
  const [chips, setChips] = useState(["React", "Doodles", "Light"]);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex w-64 flex-wrap items-center gap-1.5 rounded-xl border border-border-strong bg-stage p-2.5">
      {chips.map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => setChips((list) => list.filter((x) => x !== c))}
          style={{ backgroundColor: `${a}20`, borderColor: `${a}66`, color: a }}
          className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[8.5px]"
        >
          {c} <X className="h-2.5 w-2.5" />
        </button>
      ))}
      <button
        type="button"
        onClick={() => setChips(["React", "Doodles", "Light"])}
        style={{ backgroundColor: chips.length === 0 ? a : undefined, color: chips.length === 0 ? contrastInk(a) : undefined }}
        className="rounded-full border border-border-strong bg-surface px-2 py-0.5 font-mono text-[8px] text-muted-foreground"
      >
        {chips.length === 0 ? "Restore" : `${chips.length} active`}
      </button>
    </div>
  );
}

export const WORKFLOW_PREVIEWS: PreviewMap = {
  "wf-mini-kanban-board": MiniKanbanBoard,
  "wf-shortcut-cheat-sheet": ShortcutCheatSheet,
  "wf-inline-editable-title": InlineEditableTitle,
  "wf-undo-snackbar": UndoSnackbar,
  "wf-upload-queue-card": UploadQueueCard,
  "wf-comment-reply-thread": CommentReplyThread,
  "wf-filter-chip-bar": FilterChipBar,
};
