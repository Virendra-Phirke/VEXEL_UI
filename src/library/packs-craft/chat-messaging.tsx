"use client";

import { useState } from "react";
import { Check, CheckCheck, Clock, Hash, Pause, Pin, Play, Reply, Send, X } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, nextAccent, type PreviewMap } from "@/library/packs-next/next-shared";

function TypingIndicatorBubble({ config }: ComponentPreviewProps) {
  const [active, setActive] = useState(true);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex w-64 items-center justify-between rounded-xl border border-border-strong bg-surface p-3">
      <div className="inline-flex items-center gap-2 rounded-full border border-border bg-stage px-3 py-1.5">
        <span className="flex items-center gap-1" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                backgroundColor: active ? a : "var(--muted-foreground)",
                opacity: active ? 0.95 - i * 0.22 : 0.4,
                transform: active ? `translateY(${i === 1 ? -2 : 0}px)` : "none",
                transition: "transform 220ms cubic-bezier(0.23,1,0.32,1), opacity 200ms ease",
              }}
              className="h-1.5 w-1.5 rounded-full"
            />
          ))}
        </span>
        <span className="font-mono text-[8.5px] text-muted-foreground">
          {active ? "Maya is typing" : "Paused"}
        </span>
      </div>
      <button
        type="button"
        onClick={() => setActive((v) => !v)}
        aria-pressed={active}
        className="flux-press rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8px] text-foreground uppercase"
      >
        {active ? "Stop" : "Type"}
      </button>
    </div>
  );
}

const SPEEDS = ["1×", "1.5×", "2×"] as const;

function VoiceNotePlayer({ config }: ComponentPreviewProps) {
  const [playing, setPlaying] = useState(false);
  const [spd, setSpd] = useState(0);
  const a = nextAccent(config, "#52c48c");
  const bars = [35, 65, 90, 50, 80, 42, 70, 55, 88, 45];
  return (
    <div className="flex w-64 items-center gap-2.5 rounded-full border border-border-strong bg-surface px-2.5 py-2">
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? "Pause voice note" : "Play voice note"}
        aria-pressed={playing}
        style={{ backgroundColor: a, color: contrastInk(a) }}
        className="flux-press flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
      >
        {playing ? <Pause className="h-3 w-3" aria-hidden="true" /> : <Play className="h-3 w-3" aria-hidden="true" />}
      </button>
      <div className="flex flex-1 items-center gap-0.5" aria-hidden="true">
        {bars.map((h, i) => (
          <span
            key={i}
            style={{
              height: `${Math.round((h / 100) * 18)}px`,
              backgroundColor: i < (playing ? 7 : 4) ? a : "var(--border-strong)",
            }}
            className="w-1 rounded-full"
          />
        ))}
      </div>
      <button
        type="button"
        onClick={() => setSpd((s) => (s + 1) % SPEEDS.length)}
        className="flux-press rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8px] text-foreground tabular-nums"
      >
        {SPEEDS[spd]}
      </button>
    </div>
  );
}

function ReplyQuoteCard({ config }: ComponentPreviewProps) {
  const [dismissed, setDismissed] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-64 rounded-xl border border-border-strong bg-surface p-2.5">
      {dismissed ? (
        <button
          type="button"
          onClick={() => setDismissed(false)}
          className="flux-press inline-flex items-center gap-1.5 font-mono text-[9px] text-muted-foreground hover:text-foreground"
        >
          <Reply className="h-3 w-3" style={{ color: a }} aria-hidden="true" />
          Restore reply quote
        </button>
      ) : (
        <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-stage px-2.5 py-1.5">
          <div className="min-w-0">
            <p style={{ color: a }} className="font-mono text-[8px] font-semibold uppercase">Replying to Leo</p>
            <p className="truncate text-[9.5px] text-foreground">Ship the mobile pill fade mask tonight.</p>
          </div>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss quote"
            className="flux-press shrink-0 rounded p-0.5 text-muted-foreground hover:text-foreground"
          >
            <X className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

const RECEIPTS = ["Sent", "Delivered", "Seen"] as const;

function ReadReceiptRow({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(2);
  const a = nextAccent(config, "#8fa2ff");
  const state = RECEIPTS[idx]!;
  return (
    <div className="flex w-64 items-center justify-between gap-2 rounded-xl border border-border-strong bg-surface px-3 py-2.5">
      <div className="min-w-0">
        <p className="truncate text-[10px] text-foreground">Build #412 is green on preview.</p>
        <p className="inline-flex items-center gap-1 font-mono text-[8px] text-muted-foreground tabular-nums">
          {idx === 0 ? (
            <Check className="h-2.5 w-2.5" aria-hidden="true" />
          ) : (
            <CheckCheck className="h-2.5 w-2.5" style={{ color: idx === 2 ? a : "var(--muted-foreground)" }} aria-hidden="true" />
          )}
          {state} · 10:14
        </p>
      </div>
      <button
        type="button"
        onClick={() => setIdx((i) => (i + 1) % RECEIPTS.length)}
        className="flux-press shrink-0 rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8px] text-foreground uppercase"
      >
        Step
      </button>
    </div>
  );
}

function ReactionPickerBar({ config }: ComponentPreviewProps) {
  const [counts, setCounts] = useState([4, 2, 1]);
  const [picked, setPicked] = useState<number | null>(0);
  const a = nextAccent(config, "#8fa2ff");
  const labels = ["Ship", "Heart", "Fire"] as const;
  return (
    <div className="flex w-64 items-center justify-center gap-1.5 rounded-full border border-border-strong bg-surface px-3 py-2">
      {labels.map((label, idx) => {
        const active = picked === idx;
        return (
          <button
            key={label}
            type="button"
            aria-pressed={active}
            onClick={() => {
              setPicked(active ? null : idx);
              setCounts((prev) => prev.map((c, i) => (i === idx ? c + (active ? -1 : 1) : c)));
            }}
            style={active ? { backgroundColor: a, color: contrastInk(a), borderColor: a } : undefined}
            className="flux-press inline-flex items-center gap-1 rounded-full border border-border-strong bg-stage px-2.5 py-1 font-mono text-[8.5px] font-medium text-foreground tabular-nums"
          >
            <span>{label}</span>
            <span>{counts[idx]}</span>
          </button>
        );
      })}
    </div>
  );
}

function ThreadSummaryChip({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-64 space-y-1.5 rounded-xl border border-border-strong bg-surface p-3">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flux-press flex w-full items-center justify-between font-mono text-[9px] text-foreground"
      >
        <span style={{ color: a }} className="font-semibold">6 replies in thread</span>
        <span className="text-muted-foreground">{open ? "Hide" : "View"}</span>
      </button>
      {open && (
        <div className="space-y-1 rounded-md border border-border bg-stage px-2.5 py-1.5 text-[9px] text-muted-foreground">
          <span className="block text-foreground">Nora: Looks crisp on 360px!</span>
          <span className="block">Dev: Merged into main.</span>
        </div>
      )}
    </div>
  );
}

function InlineMessageComposer({ config }: ComponentPreviewProps) {
  const [text, setText] = useState("Looks great!");
  const [sent, setSent] = useState(false);
  const a = nextAccent(config, "#52c48c");
  return (
    <div className="flex w-64 items-center gap-1.5 rounded-full border border-border-strong bg-surface p-1.5 pl-3">
      <input
        type="text"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setSent(false);
        }}
        aria-label="Draft reply message"
        className="min-w-0 flex-1 bg-transparent text-[10px] text-foreground placeholder:text-muted-foreground focus:outline-none"
      />
      <button
        type="button"
        onClick={() => setSent(true)}
        aria-label="Send message"
        style={{ backgroundColor: a, color: contrastInk(a) }}
        className="flux-press flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
      >
        {sent ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Send className="h-3 w-3" aria-hidden="true" />}
      </button>
    </div>
  );
}

const PINNED = ["Release freeze Thu 18:00 UTC", "Design review moved to Studio B"] as const;

function PinnedMessageStrip({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(0);
  const a = nextAccent(config, "#e3b261");
  return (
    <div className="flex w-64 items-center justify-between gap-2 rounded-xl border border-border-strong bg-surface px-3 py-2">
      <span className="flex min-w-0 items-center gap-2 text-[9.5px] text-foreground">
        <Pin className="h-3 w-3 shrink-0" style={{ color: a }} aria-hidden="true" />
        <span className="truncate">{PINNED[idx]}</span>
      </span>
      <button
        type="button"
        onClick={() => setIdx((i) => (i + 1) % PINNED.length)}
        className="flux-press shrink-0 rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8px] text-foreground uppercase"
      >
        Next
      </button>
    </div>
  );
}

function ChannelUnreadRow({ config }: ComponentPreviewProps) {
  const [unread, setUnread] = useState(5);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <button
      type="button"
      onClick={() => setUnread((u) => (u > 0 ? 0 : 5))}
      className="flux-press flex w-64 items-center justify-between rounded-xl border border-border-strong bg-surface px-3 py-2.5 text-left"
    >
      <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-foreground">
        <Hash className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
        design-systems
      </span>
      <span
        style={unread > 0 ? { backgroundColor: a, color: contrastInk(a) } : undefined}
        className="rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8.5px] font-semibold text-muted-foreground tabular-nums"
      >
        {unread > 0 ? unread : "Read"}
      </span>
    </button>
  );
}

const SCHEDULES = ["Now", "+1 hour", "Tomorrow 9 AM"] as const;

function ScheduleSendPill({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(1);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex w-64 items-center justify-between rounded-full border border-border-strong bg-surface px-3 py-2">
      <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] text-foreground">
        <Clock className="h-3 w-3" style={{ color: a }} aria-hidden="true" />
        Send: {SCHEDULES[idx]}
      </span>
      <button
        type="button"
        onClick={() => setIdx((i) => (i + 1) % SCHEDULES.length)}
        className="flux-press rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8px] text-foreground uppercase"
      >
        Change
      </button>
    </div>
  );
}

export const CHAT_MESSAGING_PREVIEWS: PreviewMap = {
  "msg-typing-indicator": TypingIndicatorBubble,
  "msg-voice-note-player": VoiceNotePlayer,
  "msg-reply-quote-card": ReplyQuoteCard,
  "msg-read-receipt-row": ReadReceiptRow,
  "msg-reaction-picker": ReactionPickerBar,
  "msg-thread-summary-chip": ThreadSummaryChip,
  "msg-message-composer": InlineMessageComposer,
  "msg-pin-banner": PinnedMessageStrip,
  "msg-channel-unread-row": ChannelUnreadRow,
  "msg-schedule-send-pill": ScheduleSendPill,
};
