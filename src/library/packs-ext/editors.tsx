"use client";

import { useState, type ComponentType } from "react";
import { AlignCenter, AlignLeft, AlignRight, Bold, ChevronDown, Code2, Eye, EyeOff, FlipHorizontal, Grid3X3, Italic, Layers, Link2, List, Lock, Magnet, MessageSquare, Quote, Redo2, Undo2, Unlock } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, readStr } from "@/library/packs/shared";

function EditorFormattingToolbar({ config }: ComponentPreviewProps) {
  const [on, setOn] = useState([true, false, false]);
  const accent = readStr(config, "accent", "#8fa2ff");
  const icons = [Bold, Italic, Code2];
  return (
    <div className="flex gap-1 rounded border border-border-strong bg-stage p-1">
      {icons.map((Icon, i) => (
        <button key={i} type="button" onClick={() => setOn((p) => p.map((v, j) => (j === i ? !v : v)))} aria-label={`Format ${i}`} style={{ backgroundColor: on[i] ? `${accent}24` : "transparent", color: on[i] ? accent : "var(--muted-foreground)" }} className="rounded p-1.5">
          <Icon className="h-3.5 w-3.5" />
        </button>
      ))}
    </div>
  );
}

function EditorStyleToggles({ config }: ComponentPreviewProps) {
  const [val, setVal] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex gap-1.5 font-mono text-[10px]">
      {["B", "I", "U", "S"].map((k, i) => (
        <button key={k} type="button" onClick={() => setVal(i)} style={{ borderColor: val === i ? accent : "var(--border-strong)", color: val === i ? accent : "var(--foreground)" }} className="h-7 w-7 rounded border bg-stage">
          {k}
        </button>
      ))}
    </div>
  );
}

function EditorHeadingPicker({ config }: ComponentPreviewProps) {
  const [h, setH] = useState("H1");
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex gap-1 rounded border border-border-strong bg-stage p-1 font-mono text-[9px]">
      {["H1", "H2", "H3", "P"].map((tag) => (
        <button key={tag} type="button" onClick={() => setH(tag)} style={{ backgroundColor: h === tag ? accent : "transparent", color: h === tag ? contrastInk(accent) : "var(--muted-foreground)" }} className="rounded px-2 py-1">
          {tag}
        </button>
      ))}
    </div>
  );
}

function EditorAlignGroup({ config }: ComponentPreviewProps) {
  const [a, setA] = useState(1);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex gap-1 rounded border border-border-strong bg-stage p-1">
      {[AlignLeft, AlignCenter, AlignRight].map((Icon, i) => (
        <button key={i} type="button" onClick={() => setA(i)} aria-label={`Align ${i}`} style={{ color: a === i ? accent : "var(--muted-foreground)" }} className="rounded p-1.5 hover:bg-surface-elevated">
          <Icon className="h-3.5 w-3.5" />
        </button>
      ))}
    </div>
  );
}

function EditorListSwitcher({ config }: ComponentPreviewProps) {
  const [mode, setMode] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setMode((m) => (m + 1) % 3)} className="inline-flex items-center gap-2 rounded border border-border-strong bg-stage px-3 py-1.5 font-mono text-[9px] text-foreground">
      <List style={{ color: accent }} className="h-3.5 w-3.5" />
      <span>{["Bullets", "Numbered", "Checks"][mode]}</span>
    </button>
  );
}

function EditorLinkPopover({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 items-center gap-1.5 rounded border border-border-strong bg-stage px-2 py-1.5 font-mono text-[9px]">
      <Link2 style={{ color: accent }} className="h-3 w-3 shrink-0" />
      <span className="truncate text-foreground">https://vexel.ui</span>
    </div>
  );
}

function EditorQuoteStyle({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div style={{ borderLeftColor: accent }} className="flex w-44 items-center gap-2 border-l-2 bg-stage px-2.5 py-2 font-serif text-xs italic text-foreground">
      <Quote className="h-3 w-3 text-muted-foreground" /><span>Form follows ease.</span>
    </div>
  );
}

function EditorCalloutPicker({ config }: ComponentPreviewProps) {
  const [i, setI] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  const cols = [accent, "#e0ad52", "#f06464"];
  return (
    <div className="flex gap-1.5">
      {["Note", "Warn", "Alert"].map((lbl, idx) => (
        <button key={lbl} type="button" onClick={() => setI(idx)} style={{ borderLeftColor: cols[idx], borderColor: i === idx ? cols[idx] : "var(--border)" }} className="rounded border border-l-2 bg-stage px-2 py-1 font-mono text-[9px] text-foreground">
          {lbl}
        </button>
      ))}
    </div>
  );
}

function EditorTableInsertGrid({ config }: ComponentPreviewProps) {
  const [hover, setHover] = useState<[number, number]>([2, 2]);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="grid grid-cols-4 gap-0.5 rounded border border-border-strong bg-stage p-1.5">
      {Array.from({ length: 12 }, (_, idx) => {
        const r = Math.floor(idx / 4);
        const c = idx % 4;
        const lit = r <= hover[0] && c <= hover[1];
        return <button key={idx} type="button" onMouseEnter={() => setHover([r, c])} onClick={() => setHover([r, c])} aria-label={`${r + 1} by ${c + 1}`} style={{ backgroundColor: lit ? accent : "var(--border)" }} className="h-3 w-3 rounded-[1px]" />;
      })}
    </div>
  );
}

function EditorSlashMenu({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 rounded border border-border-strong bg-stage p-1.5 font-mono text-[9px]">
      <div style={{ backgroundColor: `${accent}20`, color: accent }} className="rounded px-2 py-1">/ Heading 1</div>
      <div className="px-2 py-1 text-muted-foreground">/ Code block</div>
    </div>
  );
}

function EditorDragHandle() {
  return (
    <div className="inline-flex items-center gap-2 rounded border border-border-strong bg-stage px-2.5 py-1.5">
      <span className="grid grid-cols-2 gap-0.5">
        {[0, 1, 2, 3, 4, 5].map((i) => <span key={i} className="h-1 w-1 rounded-full bg-muted-foreground" />)}
      </span>
      <span className="text-[10px] text-foreground">Paragraph block</span>
    </div>
  );
}

function EditorBubbleMenu({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-border-strong bg-stage px-2 py-1 font-mono text-[9px]">
      <span style={{ color: accent }}>Ask AI</span>
      <span className="text-border-strong">|</span>
      <span className="text-foreground">B</span>
      <span className="text-foreground">I</span>
      <span className="text-foreground">Link</span>
    </div>
  );
}

function EditorWordCountPill() {
  return (
    <span className="rounded-full border border-border-strong bg-stage px-3 py-1 font-mono text-[9px] text-foreground tabular-nums">
      1,420 words
    </span>
  );
}

function EditorReadingTime() {
  return <span className="font-mono text-[10px] text-muted-foreground tabular-nums">~6 min read</span>;
}

function EditorZoomBar({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="inline-flex items-center gap-2 rounded border border-border-strong bg-stage px-2.5 py-1 font-mono text-[9px]">
      <span className="text-muted-foreground">−</span>
      <span style={{ color: accent }} className="tabular-nums">125%</span>
      <span className="text-muted-foreground">+</span>
    </div>
  );
}

function EditorSnapToggle({ config }: ComponentPreviewProps) {
  const [on, setOn] = useState(true);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setOn((o) => !o)} className="inline-flex items-center gap-1.5 rounded border border-border-strong bg-stage px-3 py-1.5 font-mono text-[9px]">
      <Magnet style={{ color: on ? accent : "var(--muted-foreground)" }} className="h-3.5 w-3.5" />
      <span className="text-foreground">Snap {on ? "ON" : "OFF"}</span>
    </button>
  );
}

function EditorLayerItem({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div style={{ borderColor: accent }} className="flex w-44 items-center gap-2 rounded border bg-stage px-2.5 py-1.5 text-[10px] text-foreground">
      <Layers style={{ color: accent }} className="h-3 w-3" /><span>Hero Frame</span>
    </div>
  );
}

function EditorEyeLayer() {
  const [vis, setVis] = useState(true);
  return (
    <div className="flex w-44 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-1.5 text-[10px]">
      <span className={vis ? "text-foreground" : "text-muted-foreground line-through"}>Noise Overlay</span>
      <button type="button" onClick={() => setVis((v) => !v)} aria-label="Toggle layer visibility">{vis ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5 text-muted-foreground" />}</button>
    </div>
  );
}

function EditorLockRow() {
  const [locked, setLocked] = useState(false);
  return (
    <div className="flex w-44 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-1.5 text-[10px]">
      <span className="text-foreground">Grid Guides</span>
      <button type="button" onClick={() => setLocked((l) => !l)} aria-label="Toggle lock">{locked ? <Lock className="h-3.5 w-3.5 text-amber-400" /> : <Unlock className="h-3.5 w-3.5 text-muted-foreground" />}</button>
    </div>
  );
}

function EditorBlendSelect() {
  const modes = ["Normal", "Multiply", "Screen"];
  const [i, setI] = useState(0);
  return (
    <button type="button" onClick={() => setI((x) => (x + 1) % modes.length)} className="inline-flex w-36 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-1.5 font-mono text-[9px] text-foreground">
      <span>{modes[i]}</span><ChevronDown className="h-3 w-3 text-muted-foreground" />
    </button>
  );
}

function EditorOpacitySlider({ config }: ComponentPreviewProps) {
  const [o, setO] = useState(80);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-44 items-center gap-2 font-mono text-[9px]">
      <input type="range" min={0} max={100} value={o} onChange={(e) => setO(Number(e.target.value))} aria-label="Layer opacity" className="flux-slider" />
      <span style={{ color: accent }} className="w-8 tabular-nums">{o}%</span>
    </div>
  );
}

function EditorAlignSnap({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex items-center gap-1 rounded border border-border-strong bg-stage p-1">
      {["⊢", "⏐", "⊣", "⊤", "―", "⊥"].map((g, i) => (
        <span key={g} style={{ color: i === 1 ? accent : "var(--muted-foreground)" }} className="flex h-6 w-6 items-center justify-center font-mono text-xs">{g}</span>
      ))}
    </div>
  );
}

function EditorDistributeBar({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex h-9 w-40 items-center justify-between rounded border border-border-strong bg-stage px-3">
      <span style={{ backgroundColor: accent }} className="h-4 w-3 rounded-xs" />
      <span className="h-px flex-1 mx-1 bg-border-strong" />
      <span style={{ backgroundColor: accent }} className="h-4 w-3 rounded-xs" />
      <span className="h-px flex-1 mx-1 bg-border-strong" />
      <span style={{ backgroundColor: accent }} className="h-4 w-3 rounded-xs" />
    </div>
  );
}

function EditorFlipRotate({ config }: ComponentPreviewProps) {
  const [flip, setFlip] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setFlip((f) => !f)} className="inline-flex items-center gap-2 rounded border border-border-strong bg-stage px-3 py-1.5 font-mono text-[9px] text-foreground">
      <FlipHorizontal style={{ color: accent, transform: flip ? "scaleX(-1)" : "none", transition: "transform 180ms ease" }} className="h-3.5 w-3.5" />
      <span>{flip ? "Flipped" : "Normal"}</span>
    </button>
  );
}

function EditorBezierHandles({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <svg viewBox="0 0 80 48" className="h-12 w-20 rounded border border-border-strong bg-stage" fill="none" aria-hidden="true">
      <line x1="12" y1="38" x2="26" y2="10" stroke="var(--muted-foreground)" strokeWidth="1" />
      <line x1="68" y1="10" x2="52" y2="38" stroke="var(--muted-foreground)" strokeWidth="1" />
      <path d="M12 38 C26 10 52 38 68 10" stroke={accent} strokeWidth="2" />
      <circle cx="26" cy="10" r="3" fill={accent} />
      <circle cx="52" cy="38" r="3" fill={accent} />
    </svg>
  );
}

function EditorGradientStopBar({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 space-y-1.5">
      <div style={{ background: `linear-gradient(90deg, #141518, ${accent}, #34d399)` }} className="relative h-4 rounded border border-border-strong">
        <span className="absolute top-0 bottom-0 left-[12%] w-1 rounded bg-white ring-1 ring-black/25" />
        <span className="absolute top-0 bottom-0 left-[54%] w-1 rounded bg-white ring-1 ring-black/25" />
        <span className="absolute top-0 bottom-0 left-[92%] w-1 rounded bg-white ring-1 ring-black/25" />
      </div>
    </div>
  );
}

function EditorShadowPad({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex h-12 w-24 items-center justify-center rounded border border-border-strong bg-stage">
      <span style={{ boxShadow: `6px 6px 0px ${accent}55` }} className="h-6 w-12 rounded-xs border border-foreground/50 bg-surface-elevated" />
    </div>
  );
}

function EditorWeightLadder() {
  return (
    <div className="flex items-baseline gap-2.5 text-foreground">
      <span className="text-sm font-light">Aa</span>
      <span className="text-sm font-normal">Aa</span>
      <span className="text-sm font-semibold">Aa</span>
      <span className="text-sm font-black">Aa</span>
    </div>
  );
}

function EditorTrackingRuler() {
  return (
    <div className="flex w-44 flex-col gap-1">
      <span className="font-mono text-[9px] tracking-[0.28em] text-foreground uppercase">VEXEL</span>
      <span className="flex justify-between">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <span key={i} className="h-1.5 w-px bg-border-strong" />)}
      </span>
    </div>
  );
}

function EditorUndoRedoList() {
  return (
    <div className="inline-flex items-center gap-1 rounded border border-border-strong bg-stage p-1">
      <span className="rounded p-1.5 text-foreground"><Undo2 className="h-3.5 w-3.5" /></span>
      <span className="rounded p-1.5 text-muted-foreground"><Redo2 className="h-3.5 w-3.5" /></span>
    </div>
  );
}

function EditorRevisionPill({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-stage px-3 py-1 font-mono text-[9px]">
      <span style={{ backgroundColor: accent }} className="h-1.5 w-1.5 rounded-full" />
      <span className="text-foreground">v14 · Autosaved</span>
    </span>
  );
}

function EditorCommentPin({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div style={{ backgroundColor: accent }} className="inline-flex h-7 w-7 items-center justify-center rounded-full rounded-bl-none text-[#0a0b0e]">
      <MessageSquare className="h-3.5 w-3.5" />
    </div>
  );
}

function EditorCursorPresence({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#34d399");
  return (
    <div className="flex items-start gap-1">
      <span style={{ borderColor: `${accent} transparent transparent transparent` }} className="h-0 w-0 -rotate-45 border-t-[10px] border-r-[6px] border-l-[6px]" />
      <span style={{ backgroundColor: accent }} className="mt-1.5 rounded-full px-2 py-0.5 font-mono text-[8px] font-medium text-[#0a0b0e]">Maya</span>
    </div>
  );
}

function EditorMarginRuler() {
  return (
    <div className="flex h-6 w-48 items-end justify-between rounded border border-border-strong bg-stage px-2 pb-0.5 font-mono text-[7px] text-muted-foreground">
      <span>0</span><span>|</span><span>50</span><span>|</span><span>100</span><span>|</span><span>150</span>
    </div>
  );
}

function EditorArtboardLabel({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-36 space-y-1">
      <span style={{ color: accent }} className="block font-mono text-[8px]">Frame 1 · 1440×900</span>
      <div className="h-8 rounded border border-border-strong bg-stage" />
    </div>
  );
}

function EditorCropCorners({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#e0ad52");
  return (
    <div className="relative h-10 w-24">
      <span style={{ borderColor: accent }} className="absolute top-0 left-0 h-2.5 w-2.5 border-t-2 border-l-2" />
      <span style={{ borderColor: accent }} className="absolute top-0 right-0 h-2.5 w-2.5 border-t-2 border-r-2" />
      <span style={{ borderColor: accent }} className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b-2 border-l-2" />
      <span style={{ borderColor: accent }} className="absolute right-0 bottom-0 h-2.5 w-2.5 border-r-2 border-b-2" />
    </div>
  );
}

function EditorExportScalePills({ config }: ComponentPreviewProps) {
  const [s, setS] = useState("2×");
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex gap-1 font-mono text-[9px]">
      {["1×", "2×", "3×", "SVG"].map((x) => (
        <button key={x} type="button" onClick={() => setS(x)} style={{ backgroundColor: s === x ? accent : "var(--stage)", color: s === x ? contrastInk(accent) : "var(--foreground)" }} className="rounded border border-border-strong px-2 py-1">{x}</button>
      ))}
    </div>
  );
}

function EditorPreviewToggle({ config }: ComponentPreviewProps) {
  const [prev, setPrev] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="grid grid-cols-2 overflow-hidden rounded border border-border-strong bg-stage font-mono text-[9px]">
      <button type="button" onClick={() => setPrev(false)} style={{ backgroundColor: !prev ? accent : "transparent", color: !prev ? contrastInk(accent) : "var(--muted-foreground)" }} className="px-3 py-1">Edit</button>
      <button type="button" onClick={() => setPrev(true)} style={{ backgroundColor: prev ? accent : "transparent", color: prev ? contrastInk(accent) : "var(--muted-foreground)" }} className="px-3 py-1">Preview</button>
    </div>
  );
}

function EditorGridOverlay({ config }: ComponentPreviewProps) {
  const [on, setOn] = useState(true);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setOn((o) => !o)} className="inline-flex items-center gap-1.5 rounded border border-border-strong bg-stage px-3 py-1.5 font-mono text-[9px] text-foreground">
      <Grid3X3 style={{ color: on ? accent : "var(--muted-foreground)" }} className="h-3.5 w-3.5" />
      <span>Grid {on ? "Visible" : "Hidden"}</span>
    </button>
  );
}

function EditorInspectorFold() {
  const [open, setOpen] = useState(true);
  return (
    <div className="w-44 rounded border border-border-strong bg-stage text-[9px]">
      <button type="button" onClick={() => setOpen((o) => !o)} className="flex w-full justify-between px-2.5 py-1.5 font-mono uppercase text-foreground">
        <span>Layout</span><span>{open ? "▾" : "▸"}</span>
      </button>
      {open && <div className="border-t border-border px-2.5 py-1.5 font-mono text-muted-foreground">W 320 · H 240</div>}
    </div>
  );
}

export const EDITOR_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "editor-formatting-toolbar": EditorFormattingToolbar,
  "editor-style-toggles": EditorStyleToggles,
  "editor-heading-picker": EditorHeadingPicker,
  "editor-align-group": EditorAlignGroup,
  "editor-list-switcher": EditorListSwitcher,
  "editor-link-popover": EditorLinkPopover,
  "editor-quote-style": EditorQuoteStyle,
  "editor-callout-picker": EditorCalloutPicker,
  "editor-table-insert-grid": EditorTableInsertGrid,
  "editor-slash-menu": EditorSlashMenu,
  "editor-drag-handle": EditorDragHandle,
  "editor-bubble-menu": EditorBubbleMenu,
  "editor-word-count-pill": EditorWordCountPill,
  "editor-reading-time": EditorReadingTime,
  "editor-zoom-bar": EditorZoomBar,
  "editor-snap-toggle": EditorSnapToggle,
  "editor-layer-item": EditorLayerItem,
  "editor-eye-layer": EditorEyeLayer,
  "editor-lock-row": EditorLockRow,
  "editor-blend-select": EditorBlendSelect,
  "editor-opacity-slider": EditorOpacitySlider,
  "editor-align-snap": EditorAlignSnap,
  "editor-distribute-bar": EditorDistributeBar,
  "editor-flip-rotate": EditorFlipRotate,
  "editor-bezier-handles": EditorBezierHandles,
  "editor-gradient-stop-bar": EditorGradientStopBar,
  "editor-shadow-pad": EditorShadowPad,
  "editor-weight-ladder": EditorWeightLadder,
  "editor-tracking-ruler": EditorTrackingRuler,
  "editor-undo-redo-list": EditorUndoRedoList,
  "editor-revision-pill": EditorRevisionPill,
  "editor-comment-pin": EditorCommentPin,
  "editor-cursor-presence": EditorCursorPresence,
  "editor-margin-ruler": EditorMarginRuler,
  "editor-artboard-label": EditorArtboardLabel,
  "editor-crop-corners": EditorCropCorners,
  "editor-export-scale-pills": EditorExportScalePills,
  "editor-preview-toggle": EditorPreviewToggle,
  "editor-grid-overlay": EditorGridOverlay,
  "editor-inspector-fold": EditorInspectorFold,
};
