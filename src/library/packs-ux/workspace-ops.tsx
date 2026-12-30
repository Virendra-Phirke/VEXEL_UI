"use client";

import { useState } from "react";
import { BookOpen, Check, ChevronDown, Copy, Link2, ThumbsDown, ThumbsUp } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, nextAccent, type PreviewMap } from "@/library/packs-next/next-shared";
import { copyTextSafe } from "@/lib/utils";

const TOC_SECTIONS = ["Overview", "Tokens", "Accessibility", "Examples"] as const;

function TocScrollSpy({ config }: ComponentPreviewProps) {
  const [active, setActive] = useState(1);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-64 space-y-1 rounded-xl border border-border-strong bg-surface p-3">
      {TOC_SECTIONS.map((sec, idx) => (
        <button
          key={sec}
          type="button"
          onClick={() => setActive(idx)}
          className="flex w-full items-center gap-2 rounded px-1.5 py-1 text-left text-[10px]"
        >
          <span
            style={{ backgroundColor: active === idx ? a : "var(--border-strong)" }}
            className="h-3 w-0.5 rounded-full"
            aria-hidden="true"
          />
          <span className={active === idx ? "font-medium text-foreground" : "text-muted-foreground"}>{sec}</span>
        </button>
      ))}
    </div>
  );
}

const SLASH_ITEMS = ["/heading", "/callout", "/code", "/table"] as const;

function SlashCommandMenu({ config }: ComponentPreviewProps) {
  const [pick, setPick] = useState<(typeof SLASH_ITEMS)[number]>("/callout");
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-64 space-y-1 rounded-xl border border-border-strong bg-surface p-2">
      {SLASH_ITEMS.map((cmd) => {
        const active = pick === cmd;
        return (
          <button
            key={cmd}
            type="button"
            onClick={() => setPick(cmd)}
            aria-pressed={active}
            style={active ? { backgroundColor: `${a}24`, color: "var(--foreground)" } : undefined}
            className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 font-mono text-[9.5px] text-muted-foreground"
          >
            <span>{cmd}</span>
            {active && <span style={{ color: a }} className="text-[8px] uppercase">Insert</span>}
          </button>
        );
      })}
    </div>
  );
}

function FootnotePopoverChip({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-64 space-y-1.5 rounded-xl border border-border-strong bg-surface p-3">
      <p className="text-[10.5px] leading-relaxed text-foreground">
        Composite properties skip layout paint
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          style={{ backgroundColor: a, color: contrastInk(a) }}
          className="ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full align-super font-mono text-[8px] font-bold"
        >
          1
        </button>
      </p>
      {open && (
        <p className="rounded-md border border-border bg-stage px-2 py-1.5 font-mono text-[8px] text-muted-foreground">
          [1] transform, opacity, and clip-path run off-main-thread.
        </p>
      )}
    </div>
  );
}

function ReadingProgressChip({ config }: ComponentPreviewProps) {
  const [pct, setPct] = useState(42);
  const a = nextAccent(config, "#52c48c");
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between font-mono text-[9px] tabular-nums">
        <span className="inline-flex items-center gap-1.5 text-foreground">
          <BookOpen className="h-3 w-3" style={{ color: a }} aria-hidden="true" />
          {Math.max(1, Math.round((100 - pct) / 14))} min left
        </span>
        <button
          type="button"
          onClick={() => setPct((p) => (p >= 90 ? 15 : p + 25))}
          className="flux-press text-muted-foreground hover:text-foreground"
        >
          {pct}%
        </button>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-stage">
        <div
          style={{
            backgroundColor: a,
            transform: `scaleX(${pct / 100})`,
            transformOrigin: "left",
            transition: "transform 220ms cubic-bezier(0.23,1,0.32,1)",
          }}
          className="h-full w-full"
        />
      </div>
    </div>
  );
}

const CALLOUTS = [
  { id: "Note", cls: "text-signal" },
  { id: "Tip", cls: "text-success" },
  { id: "Warning", cls: "text-warning" },
  { id: "Caution", cls: "text-danger" },
] as const;

function CalloutVariantCard() {
  const [idx, setIdx] = useState(0);
  const c = CALLOUTS[idx]!;
  return (
    <div className="flex w-64 items-center justify-between gap-2 rounded-xl border border-border-strong bg-surface p-3">
      <div>
        <p className={`font-mono text-[8.5px] font-semibold uppercase ${c.cls}`}>{c.id}</p>
        <p className="text-[10px] text-foreground">Respect reduced-motion settings.</p>
      </div>
      <button
        type="button"
        onClick={() => setIdx((i) => (i + 1) % CALLOUTS.length)}
        className="flux-press shrink-0 rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8px] text-foreground uppercase"
      >
        Next
      </button>
    </div>
  );
}

function BacklinksListCard() {
  const [open, setOpen] = useState(true);
  return (
    <div className="w-64 overflow-hidden rounded-xl border border-border-strong bg-surface">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-3 py-2 font-mono text-[9px] text-foreground uppercase"
      >
        <span className="inline-flex items-center gap-1.5">
          <Link2 className="h-3 w-3 text-signal" aria-hidden="true" />
          2 Backlinks
        </span>
        <ChevronDown
          style={{
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 180ms cubic-bezier(0.23,1,0.32,1)",
          }}
          className="h-3.5 w-3.5 text-muted-foreground"
          aria-hidden="true"
        />
      </button>
      {open && (
        <div className="space-y-1 border-t border-border bg-stage px-3 py-2 font-mono text-[8.5px] text-muted-foreground">
          <span className="block">↗ Design System Tokens</span>
          <span className="block">↗ Motion Architecture</span>
        </div>
      )}
    </div>
  );
}

const PM_CMDS = {
  npm: "npm i lucide-react",
  pnpm: "pnpm add lucide-react",
  bun: "bun add lucide-react",
} as const;

function MultiPmInstallTabs({ config }: ComponentPreviewProps) {
  const [pm, setPm] = useState<keyof typeof PM_CMDS>("npm");
  const [copied, setCopied] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-2.5">
      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          {(Object.keys(PM_CMDS) as (keyof typeof PM_CMDS)[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={pm === key}
              onClick={() => setPm(key)}
              style={pm === key ? { backgroundColor: a, color: contrastInk(a) } : undefined}
              className="flux-press rounded px-2 py-0.5 font-mono text-[8px] font-medium text-muted-foreground"
            >
              {key}
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-live="polite"
          onClick={() => {
            void copyTextSafe(PM_CMDS[pm]).then((ok) => {
              if (!ok) return;
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1200);
            });
          }}
          aria-label="Copy install command"
          className="flux-press text-foreground"
        >
          {copied ? <Check className="h-3 w-3 text-success" aria-hidden="true" /> : <Copy className="h-3 w-3" aria-hidden="true" />}
        </button>
      </div>
      <span className="block truncate rounded bg-stage px-2 py-1.5 font-mono text-[9px] text-foreground">
        {PM_CMDS[pm]}
      </span>
    </div>
  );
}

function DocFeedbackBar({ config }: ComponentPreviewProps) {
  const [vote, setVote] = useState<"up" | "down" | null>(null);
  const a = nextAccent(config, "#52c48c");
  return (
    <div className="flex w-64 items-center justify-between rounded-xl border border-border-strong bg-surface px-3 py-2.5">
      <span className="text-[10px] font-medium text-foreground">
        {vote === "up" ? "Thanks for the vote!" : vote === "down" ? "We will improve this." : "Was this helpful?"}
      </span>
      <span className="flex items-center gap-1">
        <button
          type="button"
          aria-label="Helpful"
          aria-pressed={vote === "up"}
          onClick={() => setVote("up")}
          style={vote === "up" ? { backgroundColor: a, color: contrastInk(a), borderColor: a } : undefined}
          className="flux-press flex h-7 w-7 items-center justify-center rounded-full border border-border-strong bg-stage text-foreground"
        >
          <ThumbsUp className="h-3 w-3" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Not helpful"
          aria-pressed={vote === "down"}
          onClick={() => setVote("down")}
          className="flux-press flex h-7 w-7 items-center justify-center rounded-full border border-border-strong bg-stage text-foreground"
        >
          <ThumbsDown className="h-3 w-3" aria-hidden="true" />
        </button>
      </span>
    </div>
  );
}

const VERSIONS = [
  { v: "v3.2", tag: "Latest" },
  { v: "v3.1", tag: "Stable" },
  { v: "v2.x", tag: "Legacy" },
] as const;

function VersionSelectorPill({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(0);
  const a = nextAccent(config, "#8fa2ff");
  const cur = VERSIONS[idx]!;
  return (
    <div className="flex w-64 items-center justify-between rounded-full border border-border-strong bg-surface px-3 py-2">
      <span className="inline-flex items-center gap-2 font-mono text-[9.5px] text-foreground">
        <span style={{ color: a }} className="font-semibold">{cur.v}</span>
        <span className="rounded-full border border-border bg-stage px-1.5 py-0.5 text-[7.5px] text-muted-foreground uppercase">
          {cur.tag}
        </span>
      </span>
      <button
        type="button"
        onClick={() => setIdx((i) => (i + 1) % VERSIONS.length)}
        className="flux-press rounded-full border border-border-strong bg-stage px-2.5 py-0.5 font-mono text-[8px] text-foreground uppercase"
      >
        Switch
      </button>
    </div>
  );
}

function GlossaryTermChip({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="w-64 space-y-1.5 rounded-xl border border-border-strong bg-surface p-3">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        style={{ borderBottomColor: a }}
        className="border-b border-dashed text-[10.5px] font-medium text-foreground"
      >
        Compositor layer
      </button>
      {open ? (
        <p className="rounded-md border border-border bg-stage px-2 py-1.5 font-mono text-[8.5px] leading-relaxed text-muted-foreground">
          GPU texture rasterized separately for smooth transform/opacity animation.
        </p>
      ) : (
        <p className="font-mono text-[8.5px] text-muted-foreground">Tap term for definition</p>
      )}
    </div>
  );
}

export const WORKSPACE_OPS_PREVIEWS: PreviewMap = {
  "doc-toc-scroll-spy": TocScrollSpy,
  "doc-slash-command-menu": SlashCommandMenu,
  "doc-footnote-popover": FootnotePopoverChip,
  "doc-reading-progress-chip": ReadingProgressChip,
  "doc-callout-variant-card": CalloutVariantCard,
  "doc-backlinks-list": BacklinksListCard,
  "doc-snippet-copy-tabs": MultiPmInstallTabs,
  "doc-doc-feedback-bar": DocFeedbackBar,
  "doc-version-selector-pill": VersionSelectorPill,
  "doc-glossary-term-chip": GlossaryTermChip,
};
