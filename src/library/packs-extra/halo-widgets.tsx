"use client";

import { useState } from "react";
import { ArrowRight, Check, MapPin, Upload, Users } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, nextAccent, nextSecondary, type PreviewMap } from "@/library/packs-next/next-shared";

function ActivityRings({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#f06464");
  const b = nextSecondary(config, "#34d399");
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90" fill="none">
      <circle cx="32" cy="32" r="24" stroke="var(--border-strong)" strokeWidth="5" />
      <circle cx="32" cy="32" r="24" stroke={a} strokeWidth="5" strokeDasharray="150" strokeDashoffset="32" strokeLinecap="round" />
      <circle cx="32" cy="32" r="16" stroke="var(--border-strong)" strokeWidth="5" />
      <circle cx="32" cy="32" r="16" stroke={b} strokeWidth="5" strokeDasharray="100" strokeDashoffset="28" strokeLinecap="round" />
    </svg>
  );
}

function BoardingPass({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-48 rounded-lg border border-border-strong bg-surface p-2.5 text-left">
      <div className="flex items-center justify-between font-mono text-xs font-bold text-foreground">
        <span>SFO</span><ArrowRight style={{ color: a }} className="h-3 w-3" /><span>TYO</span>
      </div>
      <div className="mt-1.5 border-t border-dashed border-border-strong pt-1.5 font-mono text-[8px] text-muted-foreground">GATE B12 · SEAT 14A</div>
    </div>
  );
}

function ReceiptSlip({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="w-40 rounded-t-md border border-b-2 border-dashed border-border-strong bg-surface p-2.5 font-mono text-[8px]">
      <div className="flex justify-between text-muted-foreground"><span>Pro Plan</span><span>$19</span></div>
      <div className="mt-1 flex justify-between border-t border-border pt-1 font-bold text-foreground"><span>Total</span><span style={{ color: a }}>$19.00</span></div>
    </div>
  );
}

function CurrencyTransfer({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#52c48c");
  return (
    <div className="flex w-48 items-center justify-between rounded-lg border border-border-strong bg-stage px-3 py-2 font-mono text-[10px]">
      <span className="text-foreground">$100</span>
      <span style={{ color: a }}>→</span>
      <span className="font-bold text-foreground">€92.4</span>
    </div>
  );
}

function DynamicIsland({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  const a = nextAccent(config, "#34d399");
  return (
    <button type="button" onClick={() => setOpen((v) => !v)} style={{ borderColor: a }} className="flex items-center gap-2 rounded-full border bg-foreground px-3 py-1.5 font-mono text-[9px] text-stage transition-transform">
      <span style={{ backgroundColor: a }} className="h-2 w-2 rounded-full" />
      <span>{open ? "Playing · 02:14" : "Live"}</span>
    </button>
  );
}

function SlideToConfirm({ config }: ComponentPreviewProps) {
  const [pos, setPos] = useState(0);
  const a = nextAccent(config, "#34d399");
  return (
    <div className="w-48 space-y-1">
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label="Slide to confirm" className="flux-slider" />
      <div className="text-center font-mono text-[8px]" style={{ color: pos > 90 ? a : undefined }}>{pos > 90 ? "✓ Confirmed" : "Slide right to confirm"}</div>
    </div>
  );
}

function TearTicketBtn({ config }: ComponentPreviewProps) {
  const [torn, setTorn] = useState(false);
  const a = nextAccent(config, "#e3b261");
  return (
    <button type="button" onClick={() => setTorn((v) => !v)} className="inline-flex overflow-hidden rounded-lg border border-border-strong font-mono text-[9px]">
      <span className="bg-surface px-3 py-1.5 text-foreground">ADMIT ONE</span>
      <span style={{ backgroundColor: a, color: contrastInk(a), transform: torn ? "translateX(6px) rotate(6deg)" : "none", transition: "transform 220ms ease" }} className="border-l border-dashed border-stage px-2 py-1.5 font-bold">
        {torn ? "✓" : "→"}
      </span>
    </button>
  );
}

function SignaturePad({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-44 rounded-lg border border-border-strong bg-stage p-2">
      <svg viewBox="0 0 160 40" fill="none" stroke={a} strokeWidth={2} strokeLinecap="round" className="h-10 w-full">
        <path d="M12 28 C28 6, 40 34, 62 18 C78 6, 86 30, 108 22 C122 16, 138 24, 150 18" />
      </svg>
    </div>
  );
}

function TimezonePlanner({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="w-48 space-y-1 font-mono text-[9px] tabular-nums">
      <div className="flex justify-between rounded bg-surface px-2 py-1"><span className="text-muted-foreground">NYC</span><span className="text-foreground">09:00</span></div>
      <div className="flex justify-between rounded border border-border-strong bg-stage px-2 py-1"><span style={{ color: a }}>TYO</span><span className="text-foreground">23:00</span></div>
    </div>
  );
}

function AmountKeypad({ config }: ComponentPreviewProps) {
  const [val, setVal] = useState("24");
  const a = nextAccent(config, "#34d399");
  return (
    <div className="w-36 space-y-1.5 text-center font-mono">
      <div style={{ color: a }} className="text-base font-bold tabular-nums">${val}</div>
      <div className="grid grid-cols-3 gap-1">
        {["1", "2", "3"].map((d) => <button key={d} type="button" onClick={() => setVal((v) => (v.length > 4 ? d : v + d))} className="rounded border border-border-strong bg-surface py-1 text-[9px] text-foreground">{d}</button>)}
      </div>
    </div>
  );
}

function UptimeHeartbeat({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="w-48 space-y-1.5 rounded-lg border border-border-strong bg-surface p-2.5">
      <div className="flex justify-between font-mono text-[8px]"><span className="text-foreground">API</span><span style={{ color: a }}>99.98%</span></div>
      <div className="flex gap-0.5">{Array.from({ length: 14 }, (_, i) => <span key={i} style={{ backgroundColor: a, opacity: i === 6 ? 0.45 : 0.85 }} className="h-3 flex-1 rounded-[1px]" />)}</div>
    </div>
  );
}

function CollabToolbar({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-3 py-1.5 text-[9px]">
      <Users style={{ color: a }} className="h-3.5 w-3.5" />
      <span className="text-foreground">3 editing</span>
    </div>
  );
}

function FamilyDrawer({ config }: ComponentPreviewProps) {
  const [step, setStep] = useState(0);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <button type="button" onClick={() => setStep((s) => (s + 1) % 2)} style={{ borderColor: a }} className="w-44 rounded-xl border bg-surface p-2.5 text-left text-[10px]">
      <span className="block font-semibold text-foreground">{step === 0 ? "Options" : "Confirm"}</span>
      <span className="font-mono text-[8px] text-muted-foreground">Tap to transition</span>
    </button>
  );
}

function HaloNotifPill({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#f59e0b");
  return (
    <div style={{ boxShadow: `0 0 18px ${a}33`, borderColor: a }} className="rounded-full border bg-stage px-3.5 py-1 font-mono text-[9px] text-foreground">
      ● 2 new updates
    </div>
  );
}

function HaloDropzone({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div style={{ borderColor: `${a}88` }} className="flex h-20 w-44 flex-col items-center justify-center gap-1 rounded-lg border border-dashed bg-stage text-[9px] text-muted-foreground">
      <Upload style={{ color: a }} className="h-4 w-4" />
      <span>Drop file here</span>
    </div>
  );
}

function LightBoardMatrix({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="grid grid-cols-7 gap-1 rounded border border-border-strong bg-stage p-2">
      {[1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0].map((on, i) => (
        <span key={i} style={{ backgroundColor: on ? a : "var(--border)" }} className="h-2 w-2 rounded-full" />
      ))}
    </div>
  );
}

function FoldedPaperCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#e3b261");
  return (
    <div className="relative h-20 w-36 rounded border border-border-strong bg-surface p-3 text-left">
      <span style={{ backgroundColor: a }} className="absolute top-0 right-0 h-5 w-5 rounded-bl-md" />
      <span className="font-serif text-sm text-foreground">Folded</span>
    </div>
  );
}

function PinLocation3D({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#fb7185");
  return (
    <div className="flex flex-col items-center gap-1">
      <span style={{ backgroundColor: a, color: contrastInk(a) }} className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[8px] font-bold"><MapPin className="h-2.5 w-2.5" /> HQ</span>
      <span style={{ backgroundColor: a }} className="h-5 w-px" />
      <span style={{ backgroundColor: a }} className="h-1.5 w-4 rounded-full opacity-40" />
    </div>
  );
}

function WobbleBentoCard({ config }: ComponentPreviewProps) {
  const [on, setOn] = useState(false);
  const a = nextAccent(config, "#c4a7ff");
  return (
    <button type="button" onPointerEnter={() => setOn(true)} onPointerLeave={() => setOn(false)} onClick={() => setOn((v) => !v)} style={{ backgroundColor: `${a}24`, transform: on ? "scale(1.04) rotate(1.5deg)" : "none", transition: "transform 220ms cubic-bezier(0.34,1.56,0.64,1)" }} className="flex h-20 w-44 items-center justify-center rounded-xl border border-border-strong font-mono text-[10px] text-foreground">
      Wobble Bento
    </button>
  );
}

function FocusCardGallery({ config }: ComponentPreviewProps) {
  const [hot, setHot] = useState(1);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex gap-1.5">
      {[0, 1, 2].map((i) => (
        <button key={i} type="button" onClick={() => setHot(i)} aria-label={`Focus card ${i + 1}`} style={{ opacity: hot === i ? 1 : 0.35, borderColor: hot === i ? a : undefined }} className="h-14 w-12 rounded border border-border-strong bg-surface transition-opacity" />
      ))}
    </div>
  );
}

function OrganicBlobBadge({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#f472b6");
  return <span style={{ backgroundColor: `${a}30`, borderColor: a, borderRadius: "62% 38% 46% 54% / 56% 44% 56% 44%" }} className="inline-flex h-12 w-24 items-center justify-center border font-mono text-[9px] text-foreground">Organic</span>;
}

function FocalPointPicker({ config }: ComponentPreviewProps) {
  const [x, setX] = useState(40);
  const a = nextAccent(config, "#e3b261");
  return (
    <button type="button" onClick={() => setX((v) => (v === 40 ? 70 : 40))} aria-label="Move focal point" className="relative h-16 w-36 rounded border border-border-strong bg-stage">
      <span style={{ left: `${x}%`, top: "45%", borderColor: a }} className="absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2" />
    </button>
  );
}

function PhotoStraighten({ config }: ComponentPreviewProps) {
  const [deg, setDeg] = useState(3);
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="w-40 space-y-1.5 text-center">
      <div className="font-mono text-[9px]" style={{ color: a }}>{deg > 0 ? `+${deg}` : deg}°</div>
      <input type="range" min={-15} max={15} value={deg} onChange={(e) => setDeg(Number(e.target.value))} aria-label="Straighten angle" className="flux-slider" />
    </div>
  );
}

function SyncedTranscript({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="w-48 space-y-1 text-left text-[9px]">
      <div className="text-muted-foreground">00:12 Motion design</div>
      <div style={{ color: a }} className="font-semibold">00:16 Composite transforms</div>
    </div>
  );
}

function PromiseToastStates({ config }: ComponentPreviewProps) {
  const [st, setSt] = useState(0);
  const labels = ["Loading…", "✓ Done", "Retry"];
  const a = nextAccent(config, "#34d399");
  return (
    <button type="button" onClick={() => setSt((s) => (s + 1) % 3)} style={{ borderColor: st === 1 ? a : undefined }} className="rounded-lg border border-border-strong bg-surface px-3 py-1.5 font-mono text-[10px] text-foreground">
      {labels[st]}
    </button>
  );
}

function SaveStatusMorph({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return <span className="inline-flex items-center gap-1 font-mono text-[10px]" style={{ color: a }}><Check className="h-3 w-3" /> Saved</span>;
}

function SwipeTabStrip({ config }: ComponentPreviewProps) {
  const [t, setT] = useState(0);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex gap-3 border-b border-border pb-1 text-[10px]">
      {["All", "New", "Fav"].map((l, i) => <button key={l} type="button" onClick={() => setT(i)} style={{ color: t === i ? a : undefined }} className="font-medium text-muted-foreground">{l}</button>)}
    </div>
  );
}

function MarkingRadialMenu({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-dashed border-border-strong">
      <span style={{ backgroundColor: a }} className="h-3 w-3 rounded-full" />
      {[0, 90, 180, 270].map((d) => <span key={d} style={{ transform: `rotate(${d}deg) translateY(-22px)` }} className="absolute h-2 w-2 rounded-full bg-foreground/60" />)}
    </div>
  );
}

function WheelDrumPicker({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-24 rounded-lg border border-border-strong bg-stage py-1 text-center font-mono text-[10px]">
      <div className="opacity-35">10</div>
      <div style={{ color: a }} className="border-y border-border bg-surface py-0.5 font-bold">11</div>
      <div className="opacity-35">12</div>
    </div>
  );
}

function SeatMapCluster({ config }: ComponentPreviewProps) {
  const [sel, setSel] = useState(2);
  const a = nextAccent(config, "#34d399");
  return (
    <div className="grid grid-cols-4 gap-1">
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <button key={i} type="button" onClick={() => setSel(i)} aria-label={`Seat ${i + 1}`} style={{ backgroundColor: sel === i ? a : undefined }} className="h-5 w-5 rounded-t-md border border-border-strong bg-surface" />
      ))}
    </div>
  );
}

export const HALO_WIDGET_PREVIEWS: PreviewMap = {
  "hw-activity-rings": ActivityRings,
  "hw-boarding-pass": BoardingPass,
  "hw-receipt-slip": ReceiptSlip,
  "hw-currency-transfer": CurrencyTransfer,
  "hw-dynamic-island": DynamicIsland,
  "hw-slide-to-confirm": SlideToConfirm,
  "hw-tear-ticket-btn": TearTicketBtn,
  "hw-signature-pad": SignaturePad,
  "hw-timezone-planner": TimezonePlanner,
  "hw-amount-keypad": AmountKeypad,
  "hw-uptime-heartbeat": UptimeHeartbeat,
  "hw-collab-toolbar": CollabToolbar,
  "hw-family-drawer": FamilyDrawer,
  "hw-notif-pill": HaloNotifPill,
  "hw-dropzone-well": HaloDropzone,
  "hw-lightboard-matrix": LightBoardMatrix,
  "hw-folded-paper-card": FoldedPaperCard,
  "hw-pin-location-3d": PinLocation3D,
  "hw-wobble-bento-card": WobbleBentoCard,
  "hw-focus-card-gallery": FocusCardGallery,
  "hw-organic-blob-badge": OrganicBlobBadge,
  "hw-focal-point-picker": FocalPointPicker,
  "hw-photo-straighten": PhotoStraighten,
  "hw-synced-transcript": SyncedTranscript,
  "hw-promise-toast": PromiseToastStates,
  "hw-save-status-morph": SaveStatusMorph,
  "hw-swipe-tab-strip": SwipeTabStrip,
  "hw-marking-radial": MarkingRadialMenu,
  "hw-wheel-drum-picker": WheelDrumPicker,
  "hw-seat-map-cluster": SeatMapCluster,
};
