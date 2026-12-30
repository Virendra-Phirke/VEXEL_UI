"use client";

import { useState } from "react";
import { Bell, BellOff, Clock, Globe, Pause, Play, Repeat } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, nextAccent, type PreviewMap } from "@/library/packs-next/next-shared";

const DAYS = [
  { d: "M", n: "12", dot: true },
  { d: "T", n: "13", dot: false },
  { d: "W", n: "14", dot: true },
  { d: "T", n: "15", dot: false },
  { d: "F", n: "16", dot: true },
] as const;

function MiniWeekStrip({ config }: ComponentPreviewProps) {
  const [selected, setSelected] = useState(2);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="grid w-64 grid-cols-5 gap-1.5 rounded-xl border border-border-strong bg-surface p-2.5">
      {DAYS.map((day, idx) => {
        const active = selected === idx;
        return (
          <button
            key={day.n}
            type="button"
            onClick={() => setSelected(idx)}
            aria-pressed={active}
            style={active ? { backgroundColor: a, color: contrastInk(a), borderColor: a } : undefined}
            className="flux-press flex flex-col items-center gap-0.5 rounded-lg border border-border-strong bg-stage py-1.5 font-mono text-[9px] text-foreground tabular-nums"
          >
            <span className="opacity-70">{day.d}</span>
            <span className="font-semibold">{day.n}</span>
            <span
              style={{ backgroundColor: day.dot ? (active ? contrastInk(a) : a) : "transparent" }}
              className="h-1 w-1 rounded-full"
              aria-hidden="true"
            />
          </button>
        );
      })}
    </div>
  );
}

const SLOTS = ["09:30", "11:00", "14:00", "16:30"] as const;

function SlotPickerGrid({ config }: ComponentPreviewProps) {
  const [slot, setSlot] = useState<(typeof SLOTS)[number]>("11:00");
  const a = nextAccent(config, "#52c48c");
  return (
    <div className="grid w-64 grid-cols-2 gap-1.5 rounded-xl border border-border-strong bg-surface p-2.5">
      {SLOTS.map((s) => {
        const active = slot === s;
        return (
          <button
            key={s}
            type="button"
            aria-pressed={active}
            onClick={() => setSlot(s)}
            style={active ? { backgroundColor: a, color: contrastInk(a), borderColor: a } : undefined}
            className="flux-press rounded-lg border border-border-strong bg-stage py-1.5 font-mono text-[9.5px] font-medium text-foreground tabular-nums"
          >
            {s}
          </button>
        );
      })}
    </div>
  );
}

function PomodoroPill({ config }: ComponentPreviewProps) {
  const [running, setRunning] = useState(false);
  const [mode, setMode] = useState<"Focus" | "Break">("Focus");
  const a = nextAccent(config, "#f06464");
  return (
    <div className="flex w-64 items-center justify-between gap-2 rounded-full border border-border-strong bg-surface px-3 py-2">
      <button
        type="button"
        onClick={() => setMode((m) => (m === "Focus" ? "Break" : "Focus"))}
        className="flux-press font-mono text-[9px] text-muted-foreground uppercase hover:text-foreground"
      >
        {mode}
      </button>
      <span className="font-mono text-xs font-semibold text-foreground tabular-nums">
        {mode === "Focus" ? "25:00" : "05:00"}
      </span>
      <button
        type="button"
        onClick={() => setRunning((r) => !r)}
        aria-label={running ? "Pause timer" : "Start timer"}
        style={{ backgroundColor: a, color: contrastInk(a) }}
        className="flux-press flex h-7 w-7 items-center justify-center rounded-full"
      >
        {running ? <Pause className="h-3 w-3" aria-hidden="true" /> : <Play className="h-3 w-3" aria-hidden="true" />}
      </button>
    </div>
  );
}

const RSVP_OPTS = ["Yes", "Maybe", "No"] as const;

function RsvpResponseBar({ config }: ComponentPreviewProps) {
  const [ans, setAns] = useState<(typeof RSVP_OPTS)[number]>("Yes");
  const a = nextAccent(config, "#52c48c");
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <p className="text-[10px] font-medium text-foreground">Design Critique · Thu 14:00</p>
      <div className="grid grid-cols-3 gap-1">
        {RSVP_OPTS.map((opt) => {
          const active = ans === opt;
          return (
            <button
              key={opt}
              type="button"
              aria-pressed={active}
              onClick={() => setAns(opt)}
              style={active ? { backgroundColor: a, color: contrastInk(a), borderColor: a } : undefined}
              className="flux-press rounded-lg border border-border-strong bg-stage py-1.5 font-mono text-[8.5px] font-medium text-foreground"
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const RULES = ["Every weekday", "Weekly · Mon", "Monthly · 1st"] as const;

function RecurringRuleChip({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(1);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex w-64 items-center justify-between rounded-full border border-border-strong bg-surface px-3 py-2">
      <span className="inline-flex items-center gap-1.5 font-mono text-[9px] text-foreground">
        <Repeat className="h-3 w-3" style={{ color: a }} aria-hidden="true" />
        {RULES[idx]}
      </span>
      <button
        type="button"
        onClick={() => setIdx((i) => (i + 1) % RULES.length)}
        className="flux-press rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8px] text-foreground uppercase"
      >
        Edit
      </button>
    </div>
  );
}

const DURS = ["15m", "30m", "45m", "60m"] as const;

function DurationPresets({ config }: ComponentPreviewProps) {
  const [dur, setDur] = useState<(typeof DURS)[number]>("30m");
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="grid w-64 grid-cols-4 gap-1 rounded-xl border border-border-strong bg-surface p-2">
      {DURS.map((d) => {
        const active = dur === d;
        return (
          <button
            key={d}
            type="button"
            aria-pressed={active}
            onClick={() => setDur(d)}
            style={active ? { backgroundColor: a, color: contrastInk(a), borderColor: a } : undefined}
            className="flux-press rounded-lg border border-border-strong bg-stage py-1.5 font-mono text-[9px] font-medium text-foreground tabular-nums"
          >
            {d}
          </button>
        );
      })}
    </div>
  );
}

function CountdownUnitRow({ config }: ComponentPreviewProps) {
  const [live, setLive] = useState(true);
  const a = nextAccent(config, "#e3b261");
  const units = [
    { v: live ? "04" : "00", k: "D" },
    { v: live ? "18" : "00", k: "H" },
    { v: live ? "42" : "00", k: "M" },
    { v: live ? "09" : "00", k: "S" },
  ];
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="grid grid-cols-4 gap-1.5">
        {units.map((u) => (
          <span key={u.k} className="flex flex-col items-center rounded-lg border border-border bg-stage py-1.5 font-mono tabular-nums">
            <span style={{ color: live ? a : "var(--muted-foreground)" }} className="text-xs font-semibold">{u.v}</span>
            <span className="text-[7.5px] text-muted-foreground">{u.k}</span>
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setLive((v) => !v)}
        className="flux-press w-full rounded-full border border-border-strong bg-stage py-1 font-mono text-[8px] text-foreground uppercase"
      >
        {live ? "Preview Zero State" : "Restore Launch Timer"}
      </button>
    </div>
  );
}

function WorldClockCard({ config }: ComponentPreviewProps) {
  const [shift, setShift] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex w-64 items-center justify-between gap-2 rounded-xl border border-border-strong bg-surface p-3 font-mono tabular-nums">
      <div>
        <p className="inline-flex items-center gap-1 text-[8px] text-muted-foreground uppercase">
          <Globe className="h-2.5 w-2.5" style={{ color: a }} aria-hidden="true" />
          SF
        </p>
        <p className="text-xs font-semibold text-foreground">{shift ? "18:00" : "09:00"}</p>
      </div>
      <button
        type="button"
        onClick={() => setShift((s) => !s)}
        className="flux-press rounded-full border border-border-strong bg-stage px-2 py-0.5 text-[8px] text-foreground uppercase"
      >
        {shift ? "+9h" : "Base"}
      </button>
      <div className="text-right">
        <p className="text-[8px] text-muted-foreground uppercase">TYO</p>
        <p className="text-xs font-semibold text-foreground">{shift ? "11:00" : "02:00"}</p>
      </div>
    </div>
  );
}

function AvailabilityBar({ config }: ComponentPreviewProps) {
  const [blocks, setBlocks] = useState([true, true, false, true, false, true]);
  const a = nextAccent(config, "#52c48c");
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between font-mono text-[8.5px] text-muted-foreground tabular-nums">
        <span className="uppercase">Open Slots</span>
        <span className="text-foreground">{blocks.filter(Boolean).length} / 6</span>
      </div>
      <div className="grid grid-cols-6 gap-1">
        {blocks.map((free, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Hour ${9 + i} ${free ? "free" : "busy"}`}
            aria-pressed={free}
            onClick={() => setBlocks((prev) => prev.map((v, idx) => (idx === i ? !v : v)))}
            style={free ? { backgroundColor: a } : undefined}
            className="flux-press h-5 rounded border border-border-strong bg-stage"
          />
        ))}
      </div>
    </div>
  );
}

function AgendaItemRow({ config }: ComponentPreviewProps) {
  const [muted, setMuted] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex w-64 items-center justify-between gap-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex min-w-0 items-center gap-2">
        <Clock className="h-3.5 w-3.5 shrink-0" style={{ color: a }} aria-hidden="true" />
        <div className="min-w-0">
          <p className="truncate text-[10px] font-medium text-foreground">Sprint Handoff</p>
          <p className="font-mono text-[8px] text-muted-foreground tabular-nums">10:30 – 11:00</p>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setMuted((m) => !m)}
        aria-label={muted ? "Enable reminder" : "Mute reminder"}
        aria-pressed={!muted}
        className="flux-press flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border-strong bg-stage text-foreground"
      >
        {muted ? <BellOff className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" /> : <Bell className="h-3.5 w-3.5" style={{ color: a }} aria-hidden="true" />}
      </button>
    </div>
  );
}

export const CALENDAR_TIME_PREVIEWS: PreviewMap = {
  "cal-mini-week-strip": MiniWeekStrip,
  "cal-slot-picker-grid": SlotPickerGrid,
  "cal-pomodoro-pill": PomodoroPill,
  "cal-rsvp-response-bar": RsvpResponseBar,
  "cal-recurring-rule-chip": RecurringRuleChip,
  "cal-duration-presets": DurationPresets,
  "cal-countdown-unit-row": CountdownUnitRow,
  "cal-world-clock-card": WorldClockCard,
  "cal-availability-bar": AvailabilityBar,
  "cal-agenda-item-row": AgendaItemRow,
};
