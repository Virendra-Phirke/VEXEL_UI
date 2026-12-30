"use client";

import { useState } from "react";
import { Check, Clock, Link2, Lock, Mic, MicOff, MousePointer2, Pin, Unlock, Users } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, nextAccent, nextSecondary, type PreviewMap } from "@/library/packs-next/next-shared";
import { copyTextSafe } from "@/lib/utils";

function LiveCursorTrail({ config }: ComponentPreviewProps) {
  const [follow, setFollow] = useState(true);
  const a = nextAccent(config, "#8fa2ff");
  const b = nextSecondary(config, "#34d399");
  return (
    <div className="relative h-28 w-64 overflow-hidden rounded-xl border border-border-strong bg-stage p-3">
      <button
        type="button"
        onClick={() => setFollow((f) => !f)}
        aria-pressed={follow}
        className="rounded-full border border-border-strong bg-surface px-2.5 py-0.5 font-mono text-[8.5px] text-foreground"
      >
        {follow ? "Following Aria" : "Follow cursor"}
      </button>
      <span
        style={{
          transform: follow ? "translate3d(44px, 28px, 0)" : "translate3d(18px, 42px, 0)",
          transition: "transform 420ms cubic-bezier(0.23,1,0.32,1)",
        }}
        className="pointer-events-none absolute flex items-center gap-1"
      >
        <MousePointer2 className="h-3.5 w-3.5" style={{ color: a }} aria-hidden="true" />
        <span style={{ backgroundColor: a, color: contrastInk(a) }} className="rounded px-1.5 py-0.5 font-mono text-[8px] font-semibold">Aria</span>
      </span>
      <span
        style={{
          transform: follow ? "translate3d(132px, 50px, 0)" : "translate3d(152px, 22px, 0)",
          transition: "transform 520ms cubic-bezier(0.23,1,0.32,1)",
        }}
        className="pointer-events-none absolute flex items-center gap-1"
      >
        <MousePointer2 className="h-3.5 w-3.5" style={{ color: b }} aria-hidden="true" />
        <span style={{ backgroundColor: b, color: contrastInk(b) }} className="rounded px-1.5 py-0.5 font-mono text-[8px] font-semibold">Kai</span>
      </span>
    </div>
  );
}

function HuddleVoiceBar({ config }: ComponentPreviewProps) {
  const [muted, setMuted] = useState(false);
  const a = nextAccent(config, "#34d399");
  return (
    <div className="flex w-64 items-center justify-between gap-2 rounded-full border border-border-strong bg-surface px-3 py-2">
      <span className="inline-flex items-center gap-2 text-[10px] text-foreground">
        <span style={{ backgroundColor: a }} className="h-2 w-2 rounded-full" aria-hidden="true" />
        <span className="font-medium">Design sync · 4</span>
      </span>
      <span className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          aria-pressed={muted}
          aria-label={muted ? "Unmute microphone" : "Mute microphone"}
          className="flex h-7 w-7 items-center justify-center rounded-full border border-border-strong bg-stage text-foreground"
        >
          {muted ? <MicOff className="h-3.5 w-3.5 text-danger" aria-hidden="true" /> : <Mic className="h-3.5 w-3.5" style={{ color: a }} aria-hidden="true" />}
        </button>
      </span>
    </div>
  );
}

function SharedDocLockBanner({ config }: ComponentPreviewProps) {
  const [locked, setLocked] = useState(true);
  const a = nextAccent(config, "#e3b261");
  return (
    <div className="flex w-64 items-center justify-between gap-2 rounded-xl border border-border-strong bg-surface p-3">
      <span className="inline-flex items-center gap-2 text-[10px] text-foreground">
        {locked ? <Lock className="h-3.5 w-3.5" style={{ color: a }} aria-hidden="true" /> : <Unlock className="h-3.5 w-3.5 text-success" aria-hidden="true" />}
        <span>{locked ? "Locked by Sam" : "Editing open"}</span>
      </span>
      <button
        type="button"
        onClick={() => setLocked((v) => !v)}
        className="rounded-md border border-border-strong bg-stage px-2 py-1 font-mono text-[8.5px] text-foreground uppercase"
      >
        {locked ? "Unlock" : "Lock"}
      </button>
    </div>
  );
}

function InviteLinkScopes({ config }: ComponentPreviewProps) {
  const [scope, setScope] = useState<"view" | "edit">("view");
  const [copied, setCopied] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-foreground">
          <Link2 className="h-3.5 w-3.5" style={{ color: a }} aria-hidden="true" />
          Share link
        </span>
        <div className="flex gap-1 font-mono text-[8px]">
          {(["view", "edit"] as const).map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={scope === s}
              onClick={() => setScope(s)}
              style={scope === s ? { backgroundColor: a, color: contrastInk(a) } : undefined}
              className="rounded px-2 py-0.5 uppercase text-muted-foreground"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <button
        type="button"
        aria-live="polite"
        onClick={() => {
          void copyTextSafe(`https://vexel.app/s/${scope}/9k2x`).then((ok) => {
            if (!ok) return;
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1200);
          });
        }}
        className="flex w-full items-center justify-between rounded-md border border-border bg-stage px-2.5 py-1.5 font-mono text-[9px] text-foreground"
      >
        <span className="truncate">vexel.app/s/{scope}/9k2x</span>
        {copied ? <Check className="h-3 w-3 text-success" aria-hidden="true" /> : <span className="text-muted-foreground">Copy</span>}
      </button>
    </div>
  );
}

function CommentPinMarker({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(true);
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="flex w-64 items-start gap-2.5 rounded-xl border border-border-strong bg-stage p-3">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Toggle pinned comment"
        style={{ backgroundColor: a, color: contrastInk(a) }}
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
      >
        <Pin className="h-3 w-3" aria-hidden="true" />
      </button>
      {open ? (
        <div className="min-w-0 flex-1 rounded-lg border border-border-strong bg-surface p-2 text-[9.5px]">
          <div className="font-medium text-foreground">Maya · 2m ago</div>
          <div className="mt-0.5 text-muted-foreground">Tighten mobile header gap by 4px.</div>
        </div>
      ) : (
        <span className="self-center font-mono text-[9px] text-muted-foreground">1 resolved pin</span>
      )}
    </div>
  );
}

function ConflictMergeResolver({ config }: ComponentPreviewProps) {
  const [pick, setPick] = useState<"local" | "remote">("remote");
  const a = nextAccent(config, "#f06464");
  const b = nextSecondary(config, "#34d399");
  return (
    <div className="w-64 space-y-1.5 rounded-xl border border-border-strong bg-surface p-2.5 font-mono text-[8.5px]">
      <div className="text-warning uppercase">Merge conflict · line 42</div>
      <div className="grid grid-cols-2 gap-1.5">
        <button
          type="button"
          aria-pressed={pick === "local"}
          onClick={() => setPick("local")}
          style={{ borderColor: pick === "local" ? a : "var(--border-strong)" }}
          className="rounded border bg-stage px-2 py-1.5 text-left text-foreground"
        >
          <span className="block text-[7.5px] text-muted-foreground">LOCAL</span>
          <span className="block">gap: 8px</span>
        </button>
        <button
          type="button"
          aria-pressed={pick === "remote"}
          onClick={() => setPick("remote")}
          style={{ borderColor: pick === "remote" ? b : "var(--border-strong)" }}
          className="rounded border bg-stage px-2 py-1.5 text-left text-foreground"
        >
          <span className="block text-[7.5px] text-muted-foreground">REMOTE</span>
          <span className="block">gap: 12px</span>
        </button>
      </div>
    </div>
  );
}

function LiveActivityTicker({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  const items = ["Aria edited tokens", "Sam exported PNG", "Kai approved PR"];
  const [idx, setIdx] = useState(0);
  return (
    <button
      type="button"
      onClick={() => setIdx((i) => (i + 1) % items.length)}
      className="flex w-64 items-center gap-2 rounded-full border border-border-strong bg-surface px-3 py-2 text-left text-[10px] text-foreground"
    >
      <span style={{ backgroundColor: a }} className="h-2 w-2 shrink-0 rounded-full" aria-hidden="true" />
      <span className="truncate font-medium">{items[idx]}</span>
      <span className="ml-auto font-mono text-[8px] text-muted-foreground">now</span>
    </button>
  );
}

function MentionPopover({ config }: ComponentPreviewProps) {
  const [sel, setSel] = useState(0);
  const a = nextAccent(config, "#8fa2ff");
  const people = ["@aria · Design", "@kai · Motion", "@sam · Eng"];
  return (
    <div className="w-56 space-y-0.5 rounded-xl border border-border-strong bg-surface p-1.5 text-[10px]">
      {people.map((person, i) => (
        <button
          key={person}
          type="button"
          onClick={() => setSel(i)}
          style={sel === i ? { backgroundColor: `${a}26`, color: a } : undefined}
          className="flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left font-mono text-[9.5px] text-foreground"
        >
          <span>{person}</span>
          {sel === i && <Check className="h-3 w-3" aria-hidden="true" />}
        </button>
      ))}
    </div>
  );
}

function GuestAccessCountdown({ config }: ComponentPreviewProps) {
  const [hours, setHours] = useState(4);
  const a = nextAccent(config, "#e3b261");
  return (
    <div className="flex w-64 items-center justify-between rounded-xl border border-border-strong bg-surface px-3 py-2.5">
      <span className="inline-flex items-center gap-2 text-[10px] text-foreground">
        <Clock className="h-3.5 w-3.5" style={{ color: a }} aria-hidden="true" />
        <span className="tabular-nums">Guest expires in {hours}h</span>
      </span>
      <button
        type="button"
        onClick={() => setHours((h) => (h >= 24 ? 4 : h + 4))}
        className="rounded-md border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8.5px] text-foreground"
      >
        +4h
      </button>
    </div>
  );
}

function CoEditFollowChip({ config }: ComponentPreviewProps) {
  const [active, setActive] = useState(true);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <button
      type="button"
      onClick={() => setActive((v) => !v)}
      aria-pressed={active}
      style={{ borderColor: active ? a : "var(--border-strong)" }}
      className="inline-flex items-center gap-2 rounded-full border bg-surface px-3.5 py-1.5 text-[10px] text-foreground"
    >
      <Users className="h-3.5 w-3.5" style={{ color: active ? a : undefined }} aria-hidden="true" />
      <span>{active ? "Synced with 3 editors" : "Solo view"}</span>
    </button>
  );
}

export const COLLAB_UI_PREVIEWS: PreviewMap = {
  "clb-live-cursor-trail": LiveCursorTrail,
  "clb-huddle-voice-bar": HuddleVoiceBar,
  "clb-doc-lock-banner": SharedDocLockBanner,
  "clb-invite-link-scopes": InviteLinkScopes,
  "clb-comment-pin-marker": CommentPinMarker,
  "clb-conflict-merge-resolver": ConflictMergeResolver,
  "clb-live-activity-ticker": LiveActivityTicker,
  "clb-mention-popover": MentionPopover,
  "clb-guest-countdown": GuestAccessCountdown,
  "clb-coedit-follow-chip": CoEditFollowChip,
};
