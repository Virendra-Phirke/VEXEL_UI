"use client";

import { useState, type ComponentType } from "react";
import { Bell, BellOff, BellRing, Check, ChevronDown, ChevronLeft, ChevronRight, Clock, FileCode, FileImage, FileText, Headphones, Mic, Repeat, Shield, Volume2 } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, readStr } from "@/library/packs/shared";
import { useThemeStore, type FontPresetId } from "@/stores/theme-store";

function MiniCalendarGrid({ config }: ComponentPreviewProps) {
  const [day, setDay] = useState(14);
  const accent = readStr(config, "accent", "#8fa2ff");
  const days = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23];
  return (
    <div className="w-44 rounded-md border border-border-strong bg-stage p-2">
      <div className="mb-1.5 flex items-center justify-between font-mono text-[9px] text-muted-foreground">
        <span>OCT</span>
        <span className="flex gap-1"><ChevronLeft className="h-3 w-3" /><ChevronRight className="h-3 w-3" /></span>
      </div>
      <div className="grid grid-cols-7 gap-0.5">
        {days.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setDay(d)}
            style={{ backgroundColor: day === d ? accent : "transparent", color: day === d ? contrastInk(accent) : "var(--foreground)" }}
            className="flex h-5 items-center justify-center rounded font-mono text-[9px] tabular-nums"
          >
            {d}
          </button>
        ))}
      </div>
    </div>
  );
}

function WeekStripSelector({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(2);
  const accent = readStr(config, "accent", "#8fa2ff");
  const days = [["M", "12"], ["T", "13"], ["W", "14"], ["T", "15"], ["F", "16"], ["S", "17"], ["S", "18"]];
  return (
    <div className="flex gap-1">
      {days.map(([wd, num], i) => (
        <button
          key={`${wd}-${num}`}
          type="button"
          onClick={() => setIdx(i)}
          style={{ borderColor: idx === i ? accent : "var(--border)", backgroundColor: idx === i ? `${accent}20` : "var(--stage)" }}
          className="flex w-6 flex-col items-center gap-0.5 rounded border py-1 font-mono text-[8px]"
        >
          <span className="text-muted-foreground">{wd}</span>
          <span className="text-foreground tabular-nums">{num}</span>
        </button>
      ))}
    </div>
  );
}

function TimeSlotChips({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(1);
  const accent = readStr(config, "accent", "#8fa2ff");
  const slots = ["09:00", "11:30", "14:00", "16:30"];
  return (
    <div className="grid grid-cols-2 gap-1.5">
      {slots.map((s, i) => (
        <button
          key={s}
          type="button"
          onClick={() => setIdx(i)}
          style={{ borderColor: idx === i ? accent : "var(--border-strong)", color: idx === i ? accent : "var(--foreground)" }}
          className="inline-flex items-center gap-1.5 rounded border bg-stage px-2.5 py-1 font-mono text-[10px] tabular-nums"
        >
          <Clock className="h-2.5 w-2.5" aria-hidden="true" />
          <span>{s}</span>
        </button>
      ))}
    </div>
  );
}

function ClockFaceSelector({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(1);
  const accent = readStr(config, "accent", "#8fa2ff");
  const hours = ["12", "3", "6", "9"];
  const pos = ["top-1 left-1/2 -translate-x-1/2", "right-1.5 top-1/2 -translate-y-1/2", "bottom-1 left-1/2 -translate-x-1/2", "left-1.5 top-1/2 -translate-y-1/2"];
  return (
    <div className="relative h-16 w-16 rounded-full border border-border-strong bg-stage">
      {hours.map((h, i) => (
        <button key={h} type="button" onClick={() => setIdx(i)} style={{ color: idx === i ? accent : "var(--muted-foreground)" }} className={`absolute ${pos[i]} font-mono text-[9px]`}>
          {h}
        </button>
      ))}
      <span
        style={{ backgroundColor: accent, transform: `rotate(${idx * 90}deg)`, transformOrigin: "bottom center", transition: "transform 220ms cubic-bezier(0.34,1.56,0.64,1)" }}
        className="pointer-events-none absolute top-4 left-1/2 h-4 w-0.5 -translate-x-1/2 rounded-full"
      />
      <span className="pointer-events-none absolute top-1/2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground" />
    </div>
  );
}

function TimezoneOffsetPicker({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  const zones = [["SFO", "09:14", "-8h"], ["LDN", "17:14", "+0h"], ["TYO", "02:14", "+9h"]];
  return (
    <div className="w-44 divide-y divide-border overflow-hidden rounded border border-border-strong bg-stage">
      {zones.map(([city, time, off], i) => (
        <button key={city} type="button" onClick={() => setIdx(i)} className="flex w-full items-center justify-between px-2.5 py-1.5 font-mono text-[10px] hover:bg-surface-elevated">
          <span style={{ color: idx === i ? accent : "var(--foreground)" }} className="font-medium">{city}</span>
          <span className="text-foreground tabular-nums">{time}</span>
          <span className="text-muted-foreground tabular-nums">{off}</span>
        </button>
      ))}
    </div>
  );
}

function DateRangeBracket({ config }: ComponentPreviewProps) {
  const [span, setSpan] = useState(1);
  const accent = readStr(config, "accent", "#8fa2ff");
  const labels = ["7D", "30D", "90D"];
  return (
    <div className="w-44 space-y-2">
      <div className="relative flex h-5 items-center rounded border border-border bg-stage px-1">
        <span style={{ backgroundColor: accent, transform: `scaleX(${span === 0 ? 0.3 : span === 1 ? 0.62 : 1})`, transformOrigin: "left", transition: "transform 220ms ease" }} className="h-2.5 w-full rounded-xs opacity-60" />
      </div>
      <div className="flex justify-between">
        {labels.map((l, i) => (
          <button key={l} type="button" onClick={() => setSpan(i)} style={{ color: span === i ? accent : "var(--muted-foreground)" }} className="font-mono text-[9px] uppercase">
            {l}
          </button>
        ))}
      </div>
    </div>
  );
}

function MonthWheelSwitcher({ config }: ComponentPreviewProps) {
  const months = ["Sep", "Oct", "Nov", "Dec", "Jan", "Feb"];
  const [idx, setIdx] = useState(2);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border-strong bg-stage px-3 py-1.5">
      <button type="button" onClick={() => setIdx((i) => (i + months.length - 1) % months.length)} aria-label="Previous month" className="text-muted-foreground hover:text-foreground">
        <ChevronLeft className="h-3.5 w-3.5" />
      </button>
      <span className="flex w-12 flex-col items-center font-mono">
        <span className="text-[8px] text-muted-foreground">{months[(idx + months.length - 1) % months.length]}</span>
        <span style={{ color: accent }} className="text-xs font-medium">{months[idx]}</span>
        <span className="text-[8px] text-muted-foreground">{months[(idx + 1) % months.length]}</span>
      </span>
      <button type="button" onClick={() => setIdx((i) => (i + 1) % months.length)} aria-label="Next month" className="text-muted-foreground hover:text-foreground">
        <ChevronRight className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

function SwatchMatrixPicker() {
  const signal = useThemeStore((s) => s.theme.signal);
  const updateTheme = useThemeStore((s) => s.updateTheme);
  const hexes = ["#8fa2ff", "#34d399", "#ea6a47", "#e0ad52", "#f472b6", "#2e4fbf"];
  return (
    <div role="group" aria-label="Apply site accent color" className="grid grid-cols-3 gap-2">
      {hexes.map((hex) => {
        const active = signal.toLowerCase() === hex.toLowerCase();
        return (
          <button
            key={hex}
            type="button"
            onClick={() => updateTheme({ signal: hex })}
            aria-label={`Apply site accent ${hex}`}
            aria-pressed={active}
            style={{ backgroundColor: hex }}
            className={`flex h-6 w-6 items-center justify-center rounded-full border ${active ? "border-foreground ring-2 ring-signal/50" : "border-border-strong"}`}
          >
            {active && <Check style={{ color: contrastInk(hex) }} className="h-3 w-3" aria-hidden="true" />}
          </button>
        );
      })}
    </div>
  );
}

function ShadeRampPicker() {
  const signal = useThemeStore((s) => s.theme.signal);
  const updateTheme = useThemeStore((s) => s.updateTheme);
  const ramp = ["#161b2e", "#2b365e", "#4b61b5", "#8fa2ff", "#cfd8ff"];
  return (
    <div role="group" aria-label="Apply site accent shade" className="flex overflow-hidden rounded-full border border-border-strong">
      {ramp.map((hex, i) => {
        const active = signal.toLowerCase() === hex.toLowerCase();
        return (
          <button
            key={hex}
            type="button"
            onClick={() => updateTheme({ signal: hex })}
            aria-label={`Apply accent shade ${i + 1}`}
            aria-pressed={active}
            style={{ backgroundColor: hex }}
            className={`h-7 w-7 transition-transform ${active ? "scale-y-110 ring-1 ring-inset ring-foreground" : ""}`}
          />
        );
      })}
    </div>
  );
}

function GradientAnglePicker({ config }: ComponentPreviewProps) {
  const [deg, setDeg] = useState(135);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button
      type="button"
      onClick={() => setDeg((d) => (d + 45) % 360)}
      aria-label="Rotate gradient angle"
      className="flex items-center gap-3"
    >
      <span style={{ background: `linear-gradient(${deg}deg, ${accent}, #0e1017)` }} className="relative flex h-12 w-12 items-center justify-center rounded-full border border-border-strong">
        <span style={{ transform: `rotate(${deg}deg)`, transition: "transform 180ms ease" }} className="h-6 w-0.5 bg-foreground/90" />
      </span>
      <span className="font-mono text-xs text-foreground tabular-nums">{deg}°</span>
    </button>
  );
}

function FontPairingPicker({ config }: ComponentPreviewProps) {
  const fontPreset = useThemeStore((s) => s.theme.fontPreset);
  const updateTheme = useThemeStore((s) => s.updateTheme);
  const accent = readStr(config, "accent", "#8fa2ff");
  const styles: readonly { id: FontPresetId; label: string; cls: string }[] = [
    { id: "editorial", label: "Serif", cls: "font-serif text-lg" },
    { id: "sans", label: "Sans", cls: "font-sans text-sm font-medium" },
    { id: "mono", label: "Mono", cls: "font-mono text-xs" },
  ];
  return (
    <div role="group" aria-label="Switch site heading font" className="flex gap-1.5">
      {styles.map((s) => {
        const active = fontPreset === s.id;
        return (
          <button
            key={s.id}
            type="button"
            aria-pressed={active}
            onClick={() => updateTheme({ fontPreset: s.id })}
            style={{ borderColor: active ? accent : "var(--border-strong)" }}
            className="flex h-12 w-12 flex-col items-center justify-center rounded-md border bg-stage"
          >
            <span className={`text-foreground ${s.cls}`}>Aa</span>
            <span className="font-mono text-[7px] text-muted-foreground uppercase">{s.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function AspectRatioPicker({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(2);
  const accent = readStr(config, "accent", "#8fa2ff");
  const shapes = [
    ["1:1", "h-7 w-7"],
    ["4:3", "h-6 w-8"],
    ["16:9", "h-5 w-9"],
    ["9:16", "h-9 w-5"],
  ] as const;
  return (
    <div className="flex items-end gap-2">
      {shapes.map(([r, dim], i) => (
        <button key={r} type="button" onClick={() => setIdx(i)} style={{ borderColor: idx === i ? accent : "var(--border-strong)", color: idx === i ? accent : "var(--muted-foreground)" }} className={`flex ${dim} items-center justify-center rounded border bg-stage font-mono text-[7px]`}>
          {r}
        </button>
      ))}
    </div>
  );
}

function PaperSizePicker({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  const sizes = [["A5", "h-7 w-5"], ["A4", "h-9 w-6"], ["A3", "h-11 w-8"]] as const;
  return (
    <div className="flex items-end gap-2">
      {sizes.map(([s, d], i) => (
        <button key={s} type="button" onClick={() => setIdx(i)} style={{ borderColor: idx === i ? accent : "var(--border-strong)", backgroundColor: idx === i ? `${accent}1a` : "var(--stage)" }} className={`flex ${d} items-end justify-center rounded-xs border pb-0.5 font-mono text-[8px] text-foreground`}>
          {s}
        </button>
      ))}
    </div>
  );
}

function DpiPresetPicker({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(1);
  const accent = readStr(config, "accent", "#8fa2ff");
  const opts = [["72", 8], ["144", 5], ["300", 3]] as const;
  return (
    <div className="flex gap-2">
      {opts.map(([dpi, step], i) => (
        <button key={dpi} type="button" onClick={() => setIdx(i)} style={{ borderColor: idx === i ? accent : "var(--border-strong)" }} className="flex flex-col items-center gap-1 rounded border bg-stage p-1.5">
          <span style={{ backgroundImage: `radial-gradient(${accent} 1px, transparent 1px)`, backgroundSize: `${step}px ${step}px` }} className="block h-6 w-8 rounded-xs" />
          <span className="font-mono text-[8px] text-muted-foreground">{dpi}</span>
        </button>
      ))}
    </div>
  );
}

function ExportFormatPicker({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  const items = [
    ["PNG", FileImage],
    ["SVG", FileCode],
    ["PDF", FileText],
  ] as const;
  return (
    <div className="flex gap-1.5">
      {items.map(([fmt, Icon], i) => (
        <button key={fmt} type="button" onClick={() => setIdx(i)} style={{ borderColor: idx === i ? accent : "var(--border-strong)", color: idx === i ? accent : "var(--foreground)" }} className="flex w-12 flex-col items-center gap-1 rounded-md border bg-stage py-2">
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-mono text-[8px]">{fmt}</span>
        </button>
      ))}
    </div>
  );
}

function CurrencyCodePicker({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  const syms = [["$", "USD"], ["€", "EUR"], ["£", "GBP"], ["¥", "JPY"]];
  return (
    <div className="flex gap-1.5">
      {syms.map(([sym, code], i) => (
        <button key={code} type="button" onClick={() => setIdx(i)} style={{ borderColor: idx === i ? accent : "var(--border)", backgroundColor: idx === i ? `${accent}18` : "var(--stage)" }} className="flex h-11 w-9 flex-col items-center justify-center rounded border">
          <span className="font-serif text-base leading-none text-foreground">{sym}</span>
          <span className="mt-0.5 font-mono text-[7px] text-muted-foreground">{code}</span>
        </button>
      ))}
    </div>
  );
}

function UnitSystemPicker({ config }: ComponentPreviewProps) {
  const [unit, setUnit] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="relative grid grid-cols-2 rounded-full border border-border-strong bg-stage p-0.5">
      <span style={{ backgroundColor: accent, transform: `translateX(${unit * 100}%)`, transition: "transform 180ms cubic-bezier(0.23,1,0.32,1)" }} className="pointer-events-none absolute top-0.5 bottom-0.5 left-0.5 w-[calc(50%-2px)] rounded-full" />
      {["px", "rem"].map((u, i) => (
        <button key={u} type="button" onClick={() => setUnit(i)} className={`relative z-10 px-4 py-1 font-mono text-[10px] ${unit === i ? "font-medium text-[#0a0b0e]" : "text-muted-foreground"}`}>{u}</button>
      ))}
    </div>
  );
}

function LocaleLanguagePicker({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  const [loc, setLoc] = useState("English");
  const accent = readStr(config, "accent", "#8fa2ff");
  const opts = ["English", "Deutsch", "日本語"];
  return (
    <div className="relative w-36">
      <button type="button" onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between rounded-md border border-border-strong bg-stage px-3 py-1.5 text-xs text-foreground">
        <span>{loc}</span>
        <ChevronDown className={`h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="mt-1 overflow-hidden rounded-md border border-border-strong bg-surface-elevated">
          {opts.map((o) => (
            <button key={o} type="button" onClick={() => { setLoc(o); setOpen(false); }} style={{ color: loc === o ? accent : "var(--foreground)" }} className="block w-full px-3 py-1 text-left text-[11px] hover:bg-stage">
              {o}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function SortOrderPicker({ config }: ComponentPreviewProps) {
  const [desc, setDesc] = useState(true);
  const accent = readStr(config, "accent", "#8fa2ff");
  const scales = desc ? [1, 0.66, 0.34] : [0.34, 0.66, 1];
  return (
    <button type="button" onClick={() => setDesc((d) => !d)} className="inline-flex items-center gap-2.5 rounded-md border border-border-strong bg-stage px-3 py-2 font-mono text-[10px] text-foreground uppercase">
      <span className="flex h-[18px] items-end gap-0.5">
        {scales.map((s, i) => (
          <span key={i} style={{ transform: `scaleY(${s})`, transformOrigin: "bottom", backgroundColor: accent, transition: "transform 180ms cubic-bezier(0.23,1,0.32,1)" }} className="h-full w-1 rounded-xs" />
        ))}
      </span>
      <span>{desc ? "Desc" : "Asc"}</span>
    </button>
  );
}

function ViewDensityPicker({ config }: ComponentPreviewProps) {
  const [compact, setCompact] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setCompact((c) => !c)} className="flex w-40 flex-col rounded-md border border-border-strong bg-stage p-2" style={{ gap: compact ? "3px" : "7px" }}>
      {[0, 1, 2].map((i) => (
        <span key={i} style={{ backgroundColor: i === 0 ? accent : "var(--border-strong)" }} className="block h-1.5 w-full rounded-full" />
      ))}
    </button>
  );
}

function PriorityFlagPicker() {
  const [idx, setIdx] = useState(2);
  const items = [
    ["Low", "#9d9a94", 1],
    ["Med", "#60a5fa", 2],
    ["High", "#e0ad52", 3],
    ["Crit", "#f06464", 4],
  ] as const;
  return (
    <div className="flex gap-1.5">
      {items.map(([label, col, bars], i) => (
        <button key={label} type="button" onClick={() => setIdx(i)} style={{ borderColor: idx === i ? col : "var(--border)" }} className="flex flex-col items-center gap-1 rounded border bg-stage px-2 py-1.5">
          <span className="flex items-end gap-px">
            {[1, 2, 3, 4].map((b) => (
              <span key={b} style={{ height: `${b * 3 + 2}px`, backgroundColor: b <= bars ? col : "var(--border)" }} className="w-1 rounded-xs" />
            ))}
          </span>
          <span className="font-mono text-[8px] text-muted-foreground">{label}</span>
        </button>
      ))}
    </div>
  );
}

function StatusLabelPicker({ config }: ComponentPreviewProps) {
  const [step, setStep] = useState(1);
  const accent = readStr(config, "accent", "#8fa2ff");
  const stages = ["Todo", "Active", "Done"];
  return (
    <div className="relative flex w-44 items-center justify-between">
      <span className="pointer-events-none absolute right-3 left-3 h-px bg-border-strong" />
      {stages.map((s, i) => (
        <button key={s} type="button" onClick={() => setStep(i)} className="relative z-10 flex flex-col items-center gap-1">
          <span style={{ backgroundColor: i <= step ? accent : "var(--stage)", borderColor: accent }} className="h-3.5 w-3.5 rounded-full border" />
          <span className="font-mono text-[8px] text-muted-foreground">{s}</span>
        </button>
      ))}
    </div>
  );
}

function SprintWeekPicker({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(1);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-44 gap-0.5 rounded border border-border-strong bg-stage p-1">
      {["W1", "W2", "W3", "W4"].map((w, i) => (
        <button key={w} type="button" onClick={() => setIdx(i)} style={{ backgroundColor: i === idx ? accent : "var(--surface-elevated)", color: i === idx ? contrastInk(accent) : "var(--muted-foreground)" }} className="flex-1 rounded-xs py-1.5 font-mono text-[9px] font-medium">
          {w}
        </button>
      ))}
    </div>
  );
}

function RecurrenceIntervalPicker({ config }: ComponentPreviewProps) {
  const opts = ["Daily", "Weekly", "Monthly", "Yearly"];
  const [idx, setIdx] = useState(1);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setIdx((i) => (i + 1) % opts.length)} className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-stage px-3.5 py-1.5 font-mono text-[10px] text-foreground">
      <Repeat style={{ color: accent, transform: `rotate(${idx * 90}deg)`, transition: "transform 220ms ease" }} className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{opts[idx]}</span>
    </button>
  );
}

function SnoozeDelayPicker({ config }: ComponentPreviewProps) {
  const [sel, setSel] = useState("1h");
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-40 divide-y divide-border overflow-hidden rounded-md border border-border-strong bg-stage">
      {[["15m", "Later today"], ["1h", "This afternoon"], ["1d", "Tomorrow 9 AM"]].map(([k, d]) => (
        <button key={k} type="button" onClick={() => setSel(k!)} className="flex w-full items-center justify-between px-2.5 py-1 text-[10px] hover:bg-surface-elevated">
          <span className="text-foreground">{d}</span>
          <span style={{ color: sel === k ? accent : "var(--muted-foreground)" }} className="font-mono">{k}</span>
        </button>
      ))}
    </div>
  );
}

function CompressionQualityPicker({ config }: ComponentPreviewProps) {
  const [q, setQ] = useState(1);
  const accent = readStr(config, "accent", "#8fa2ff");
  const blurs = ["blur(2.5px)", "blur(1px)", "none"];
  return (
    <div className="flex items-center gap-3">
      <span style={{ filter: blurs[q], background: `linear-gradient(135deg, ${accent}, #34d399)` }} className="h-10 w-10 rounded-md border border-border-strong" />
      <div className="flex flex-col gap-0.5">
        {["Lo", "Hi", "Raw"].map((l, i) => (
          <button key={l} type="button" onClick={() => setQ(i)} style={{ color: q === i ? accent : "var(--muted-foreground)" }} className="text-left font-mono text-[9px] uppercase">
            {l}
          </button>
        ))}
      </div>
    </div>
  );
}

function ResolutionPresetPicker({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(1);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="relative flex h-12 w-24 items-end justify-start">
      {[["1×", "h-6 w-10"], ["2×", "h-9 w-16"], ["4K", "h-12 w-24"]].map(([l, dim], i) => (
        <button key={l} type="button" onClick={() => setIdx(i)} style={{ borderColor: idx === i ? accent : "var(--border-strong)", color: idx === i ? accent : "var(--muted-foreground)" }} className={`absolute bottom-0 left-0 flex ${dim} items-start justify-end rounded border bg-stage/60 p-0.5 font-mono text-[7px]`}>
          {l}
        </button>
      ))}
    </div>
  );
}

function ShortcutRecorderChip({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  const keys = ["K", "P", "/"];
  return (
    <div className="flex items-center gap-1.5">
      <kbd className="rounded border border-b-2 border-border-strong bg-stage px-2 py-1 font-mono text-[10px] text-foreground">⌘</kbd>
      <span className="font-mono text-[10px] text-muted-foreground">+</span>
      {keys.map((k, i) => (
        <button key={k} type="button" onClick={() => setIdx(i)} style={{ borderColor: idx === i ? accent : "var(--border-strong)", transform: idx === i ? "translateY(1px)" : "none" }} className="rounded border border-b-2 bg-stage px-2 py-1 font-mono text-[10px] text-foreground transition-transform">
          {k}
        </button>
      ))}
    </div>
  );
}

function IconGridSelector({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="grid grid-cols-2 gap-1.5">
      {["●", "■", "▲", "◆"].map((glyph, i) => (
        <button key={glyph} type="button" onClick={() => setIdx(i)} style={{ borderColor: idx === i ? accent : "var(--border-strong)", color: idx === i ? accent : "var(--foreground)" }} className="flex h-8 w-8 items-center justify-center rounded border bg-stage text-xs">
          {glyph}
        </button>
      ))}
    </div>
  );
}

function CountryDialPicker({ config }: ComponentPreviewProps) {
  const codes = ["+1", "+44", "+49", "+91"];
  const [idx, setIdx] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex overflow-hidden rounded-md border border-border-strong bg-stage">
      <button type="button" onClick={() => setIdx((i) => (i + 1) % codes.length)} style={{ color: accent }} className="border-r border-border px-2.5 py-1.5 font-mono text-[10px] hover:bg-surface-elevated">
        {codes[idx]} ▾
      </button>
      <span className="px-2.5 py-1.5 font-mono text-[10px] text-muted-foreground tabular-nums">555 014 82</span>
    </div>
  );
}

function ColumnTogglePicker({ config }: ComponentPreviewProps) {
  const [on, setOn] = useState<boolean[]>([true, true, false]);
  const accent = readStr(config, "accent", "#8fa2ff");
  const cols = ["Name", "Status", "Owner"];
  return (
    <div className="w-36 space-y-1 rounded border border-border-strong bg-stage p-2">
      {cols.map((c, i) => (
        <button key={c} type="button" onClick={() => setOn((p) => p.map((v, j) => (j === i ? !v : v)))} className="flex w-full items-center gap-2 text-[10px] text-foreground">
          <span style={{ backgroundColor: on[i] ? accent : "transparent", borderColor: accent }} className="flex h-3 w-3 items-center justify-center rounded-[2px] border">
            {on[i] && <Check className="h-2.5 w-2.5 text-[#0a0b0e]" aria-hidden="true" />}
          </span>
          <span>{c}</span>
        </button>
      ))}
    </div>
  );
}

function RoleAccessPicker({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(1);
  const accent = readStr(config, "accent", "#8fa2ff");
  const roles = [["View", 1], ["Edit", 2], ["Admin", 3]] as const;
  return (
    <div className="flex gap-1.5">
      {roles.map(([name, dots], i) => (
        <button key={name} type="button" onClick={() => setIdx(i)} style={{ borderColor: idx === i ? accent : "var(--border-strong)" }} className="flex w-12 flex-col items-center gap-1 rounded border bg-stage py-1.5">
          <Shield style={{ color: idx === i ? accent : "var(--muted-foreground)" }} className="h-3 w-3" aria-hidden="true" />
          <span className="font-mono text-[8px] text-foreground">{name}</span>
          <span className="flex gap-0.5">{[1, 2, 3].map((d) => <span key={d} style={{ backgroundColor: d <= dots ? accent : "var(--border)" }} className="h-1 w-1 rounded-full" />)}</span>
        </button>
      ))}
    </div>
  );
}

function EasingCurvePicker({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  const paths = ["M4 26 C8 6 18 4 28 4", "M4 26 C12 2 18 0 28 6", "M4 26 L28 4"];
  const names = ["Out", "Spr", "Lin"];
  return (
    <div className="flex gap-1.5">
      {paths.map((d, i) => (
        <button key={names[i]} type="button" onClick={() => setIdx(i)} style={{ borderColor: idx === i ? accent : "var(--border-strong)" }} className="flex flex-col items-center gap-1 rounded border bg-stage p-1.5">
          <svg viewBox="0 0 32 30" className="h-6 w-7" fill="none" aria-hidden="true">
            <path d={d} stroke={idx === i ? accent : "var(--muted-foreground)"} strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="font-mono text-[7px] text-muted-foreground">{names[i]}</span>
        </button>
      ))}
    </div>
  );
}

function BlendModePicker({ config }: ComponentPreviewProps) {
  const modes = ["normal", "screen", "difference"] as const;
  const [idx, setIdx] = useState(1);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setIdx((i) => (i + 1) % modes.length)} className="flex items-center gap-3">
      <span className="relative h-9 w-12">
        <span style={{ backgroundColor: accent }} className="absolute top-0.5 left-0 h-8 w-8 rounded-full opacity-90" />
        <span style={{ mixBlendMode: modes[idx] }} className="absolute top-0.5 right-0 h-8 w-8 rounded-full bg-amber-400" />
      </span>
      <span className="font-mono text-[10px] text-foreground uppercase">{modes[idx]}</span>
    </button>
  );
}

function AlignmentAnchorPicker({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(4);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="grid grid-cols-3 gap-1 rounded border border-border-strong bg-stage p-1.5">
      {Array.from({ length: 9 }, (_, i) => (
        <button key={i} type="button" onClick={() => setIdx(i)} aria-label={`Anchor ${i + 1}`} className="flex h-3.5 w-3.5 items-center justify-center rounded-[2px] hover:bg-surface-elevated">
          <span style={{ backgroundColor: idx === i ? accent : "var(--border-strong)", transform: idx === i ? "scale(1.4)" : "scale(1)" }} className="h-1.5 w-1.5 rounded-full transition-transform" />
        </button>
      ))}
    </div>
  );
}

function ThemeTonePicker({ config }: ComponentPreviewProps) {
  const activeId = useThemeStore((s) => s.theme.id);
  const applyPreset = useThemeStore((s) => s.applyPreset);
  const accent = readStr(config, "accent", "#8fa2ff");
  const tones = [
    { id: "obsidian-optical", name: "Dark", a: "#0a0b0f", b: "#181a22" },
    { id: "midnight-nordic", name: "Slate", a: "#141824", b: "#242b3d" },
    { id: "archival-paper", name: "Paper", a: "#edeae2", b: "#fbfaf7" },
  ] as const;
  return (
    <div role="group" aria-label="Apply site theme preset" className="flex gap-2">
      {tones.map((t) => {
        const active = activeId === t.id;
        return (
          <button
            key={t.id}
            type="button"
            aria-pressed={active}
            onClick={() => applyPreset(t.id)}
            style={{ borderColor: active ? accent : "var(--border-strong)" }}
            className="flex flex-col items-center gap-1 rounded border p-1"
          >
            <span style={{ background: `linear-gradient(135deg, ${t.a} 50%, ${t.b} 50%)` }} className="h-6 w-9 rounded-xs" />
            <span className="font-mono text-[7px] text-muted-foreground">{t.name}</span>
          </button>
        );
      })}
    </div>
  );
}

function AudioDevicePicker({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(1);
  const accent = readStr(config, "accent", "#8fa2ff");
  const devs = [["Spkr", Volume2], ["Head", Headphones], ["Mic", Mic]] as const;
  return (
    <div className="flex gap-1.5">
      {devs.map(([name, Icon], i) => (
        <button key={name} type="button" aria-label={name} aria-pressed={idx === i} onClick={() => setIdx(i)} style={{ borderColor: idx === i ? accent : "var(--border-strong)", color: idx === i ? accent : "var(--muted-foreground)" }} className="flex h-10 w-10 flex-col items-center justify-center gap-0.5 rounded-full border bg-stage">
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}

function NotificationModePicker({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  const modes = [["All", BellRing], ["Ping", Bell], ["Mute", BellOff]] as const;
  return (
    <div className="flex overflow-hidden rounded-full border border-border-strong bg-stage p-0.5">
      {modes.map(([name, Icon], i) => (
        <button key={name} type="button" onClick={() => setIdx(i)} style={{ backgroundColor: idx === i ? accent : "transparent", color: idx === i ? contrastInk(accent) : "var(--muted-foreground)" }} className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[9px]">
          <Icon className="h-2.5 w-2.5" aria-hidden="true" />
          <span>{name}</span>
        </button>
      ))}
    </div>
  );
}

function ChartWindowPicker({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(1);
  const accent = readStr(config, "accent", "#8fa2ff");
  const paths = ["M2 20 L18 14 L34 16 L50 8 L66 10", "M2 16 L18 22 L34 10 L50 14 L66 4", "M2 22 L18 18 L34 14 L50 10 L66 6"];
  return (
    <div className="w-40 space-y-1.5 rounded border border-border-strong bg-stage p-2">
      <svg viewBox="0 0 68 24" className="h-6 w-full" fill="none" aria-hidden="true">
        <path d={paths[idx]} stroke={accent} strokeWidth="2" strokeLinecap="round" />
      </svg>
      <div className="flex justify-between">
        {["1H", "7D", "1Y"].map((w, i) => (
          <button key={w} type="button" onClick={() => setIdx(i)} style={{ color: idx === i ? accent : "var(--muted-foreground)" }} className="font-mono text-[9px]">{w}</button>
        ))}
      </div>
    </div>
  );
}

function LicenseTierPicker({ config }: ComponentPreviewProps) {
  const [tier, setTier] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="grid w-44 grid-cols-2 gap-1.5">
      {[["MIT", "Free"], ["Commercial", "$49"]].map(([name, price], i) => (
        <button key={name} type="button" onClick={() => setTier(i)} style={{ borderColor: tier === i ? accent : "var(--border-strong)", backgroundColor: tier === i ? `${accent}18` : "var(--stage)" }} className="flex flex-col items-start rounded border px-2.5 py-1.5">
          <span className="font-mono text-[9px] text-foreground">{name}</span>
          <span style={{ color: tier === i ? accent : "var(--muted-foreground)" }} className="font-mono text-[10px] font-medium tabular-nums">{price}</span>
        </button>
      ))}
    </div>
  );
}

export const PICKER_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "mini-calendar-grid": MiniCalendarGrid,
  "week-strip-selector": WeekStripSelector,
  "time-slot-chips": TimeSlotChips,
  "clock-face-selector": ClockFaceSelector,
  "timezone-offset-picker": TimezoneOffsetPicker,
  "date-range-bracket": DateRangeBracket,
  "month-wheel-switcher": MonthWheelSwitcher,
  "swatch-matrix-picker": SwatchMatrixPicker,
  "shade-ramp-picker": ShadeRampPicker,
  "gradient-angle-picker": GradientAnglePicker,
  "font-pairing-picker": FontPairingPicker,
  "aspect-ratio-picker": AspectRatioPicker,
  "paper-size-picker": PaperSizePicker,
  "dpi-preset-picker": DpiPresetPicker,
  "export-format-picker": ExportFormatPicker,
  "currency-code-picker": CurrencyCodePicker,
  "unit-system-picker": UnitSystemPicker,
  "locale-language-picker": LocaleLanguagePicker,
  "sort-order-picker": SortOrderPicker,
  "view-density-picker": ViewDensityPicker,
  "priority-flag-picker": PriorityFlagPicker,
  "status-label-picker": StatusLabelPicker,
  "sprint-week-picker": SprintWeekPicker,
  "recurrence-interval-picker": RecurrenceIntervalPicker,
  "snooze-delay-picker": SnoozeDelayPicker,
  "compression-quality-picker": CompressionQualityPicker,
  "resolution-preset-picker": ResolutionPresetPicker,
  "shortcut-recorder-chip": ShortcutRecorderChip,
  "icon-grid-selector": IconGridSelector,
  "country-dial-picker": CountryDialPicker,
  "column-toggle-picker": ColumnTogglePicker,
  "role-access-picker": RoleAccessPicker,
  "easing-curve-picker": EasingCurvePicker,
  "blend-mode-picker": BlendModePicker,
  "alignment-anchor-picker": AlignmentAnchorPicker,
  "theme-tone-picker": ThemeTonePicker,
  "audio-device-picker": AudioDevicePicker,
  "notification-mode-picker": NotificationModePicker,
  "chart-window-picker": ChartWindowPicker,
  "license-tier-picker": LicenseTierPicker,
};
