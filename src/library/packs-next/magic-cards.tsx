"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Code2, Sparkles, Star } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, nextAccent, nextRadius, nextSecondary, type PreviewMap } from "@/library/packs-next/next-shared";

function MagicSpotCard({ config }: ComponentPreviewProps) {
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
      }}
      style={{
        borderRadius: `${nextRadius(config, 10)}px`,
        backgroundImage: `radial-gradient(120px circle at ${pos.x}% ${pos.y}%, ${a}30, transparent 70%)`,
      }}
      className="flex h-24 w-44 flex-col justify-between border border-border-strong bg-surface p-3"
    >
      <span className="font-mono text-[9px] text-signal uppercase">Spotlight</span>
      <span className="text-xs font-medium text-foreground">Move pointer</span>
    </div>
  );
}

function GlareDiagCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#e3b261");
  return (
    <div className="group relative flex h-24 w-44 items-end overflow-hidden rounded-lg border border-border-strong bg-surface p-3">
      <span aria-hidden="true" style={{ background: `linear-gradient(115deg, transparent 20%, ${a}44 50%, transparent 80%)`, animation: "vx-next-glint 3200ms ease-in-out infinite" }} className="vx-next-anim pointer-events-none absolute inset-y-0 left-0 w-16" />
      <span className="relative text-xs font-medium text-foreground">Diagonal Glare</span>
    </div>
  );
}

function NeonRimCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  const b = nextSecondary(config, "#34d399");
  return (
    <div style={{ background: `linear-gradient(135deg, ${a}, ${b})`, borderRadius: `${nextRadius(config, 12)}px` }} className="p-[1.5px]">
      <div style={{ borderRadius: `${Math.max(2, nextRadius(config, 12) - 2)}px` }} className="flex h-22 w-42 flex-col justify-center bg-stage px-3">
        <span className="text-xs font-semibold text-foreground">Neon Rim</span>
        <span className="font-mono text-[9px] text-muted-foreground">Dual-token edge</span>
      </div>
    </div>
  );
}

function ShineSweepCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="relative flex h-24 w-44 items-center justify-center overflow-hidden rounded-lg border border-border-strong bg-stage">
      <span aria-hidden="true" style={{ background: `linear-gradient(90deg, transparent, ${a}, transparent)`, animation: "vx-next-beam-flow 2400ms linear infinite" }} className="vx-next-anim absolute top-0 left-0 h-[1.5px] w-20" />
      <span className="text-xs font-medium text-foreground">Top Beam Sweep</span>
    </div>
  );
}

function PixelDissolveCard({ config }: ComponentPreviewProps) {
  const [on, setOn] = useState(false);
  const a = nextAccent(config, "#34d399");
  return (
    <button type="button" onClick={() => setOn((v) => !v)} className="relative grid h-24 w-44 grid-cols-6 gap-0.5 overflow-hidden rounded-lg border border-border-strong bg-stage p-2">
      {Array.from({ length: 18 }, (_, i) => (
        <span key={i} style={{ backgroundColor: a, opacity: on ? 0.12 + ((i * 3) % 6) * 0.13 : 0.08, transition: `opacity 240ms ease ${i * 18}ms` }} className="rounded-[2px]" />
      ))}
    </button>
  );
}

function DecayNoiseCard({ config }: ComponentPreviewProps) {
  const [tilt, setTilt] = useState(false);
  const a = nextAccent(config, "#f06464");
  return (
    <button type="button" onPointerEnter={() => setTilt(true)} onPointerLeave={() => setTilt(false)} onClick={() => setTilt((v) => !v)} style={{ transform: tilt ? "rotate(-2deg) scale(1.03)" : "none", transition: "transform 220ms cubic-bezier(0.23,1,0.32,1)", borderColor: tilt ? a : undefined }} className="flex h-24 w-44 flex-col justify-between rounded-lg border border-border-strong bg-surface p-3 text-left">
      <span style={{ color: a }} className="font-mono text-[9px] uppercase">Decay Plate</span>
      <span className="text-xs font-medium text-foreground">Hover impulse</span>
    </button>
  );
}

function BounceFanCard({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  const a = nextAccent(config, "#c4a7ff");
  return (
    <button type="button" onClick={() => setOpen((v) => !v)} aria-label="Fan cards" className="relative flex h-24 w-44 items-center justify-center">
      {[-1, 0, 1].map((d) => (
        <span key={d} style={{ transform: `rotate(${open ? d * 14 : d * 4}deg) translateX(${open ? d * 24 : d * 6}px)`, borderColor: d === 0 ? a : undefined, transition: "transform 260ms cubic-bezier(0.34,1.56,0.64,1)" }} className="absolute h-16 w-14 rounded-md border border-border-strong bg-surface shadow-md" />
      ))}
    </button>
  );
}

function OrbitTagCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="relative flex h-24 w-44 items-center justify-center rounded-lg border border-border-strong bg-stage">
      <span style={{ backgroundColor: `${a}25`, color: a }} className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold">Core</span>
      <span style={{ animation: "vx-next-orbit-slow 4400ms linear infinite" }} className="vx-next-anim absolute h-16 w-16">
        <span style={{ backgroundColor: a }} className="block h-2 w-2 rounded-full" />
      </span>
    </div>
  );
}

function TweetProofCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-44 space-y-1.5 rounded-lg border border-border-strong bg-surface p-2.5 text-left">
      <div className="flex items-center gap-2">
        <span style={{ backgroundColor: a, color: contrastInk(a) }} className="flex h-5 w-5 items-center justify-center rounded-full font-mono text-[8px] font-bold">V</span>
        <span className="text-[10px] font-semibold text-foreground">@vexel_ui</span>
      </div>
      <p className="text-[9px] leading-snug text-muted-foreground">Zero clone bloat, 120Hz composite motion out of the box.</p>
    </div>
  );
}

function FolderPeekCard({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  const a = nextAccent(config, "#e3b261");
  return (
    <button type="button" onClick={() => setOpen((v) => !v)} aria-label="Peek folder" className="relative h-24 w-36">
      <span style={{ transform: open ? "translateY(-14px) rotate(-4deg)" : "translateY(-2px)", transition: "transform 240ms cubic-bezier(0.34,1.56,0.64,1)" }} className="absolute top-6 left-4 h-12 w-24 rounded border border-border-strong bg-surface-elevated" />
      <span style={{ backgroundColor: a, color: contrastInk(a) }} className="absolute right-2 bottom-2 left-2 flex h-12 items-center justify-center rounded-md font-mono text-[9px] font-bold uppercase shadow">
        {open ? "Open" : "Folder"}
      </span>
    </button>
  );
}

function BentoSpanCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="grid h-24 w-44 grid-cols-3 gap-1.5">
      <div style={{ borderColor: a }} className="col-span-2 rounded-md border bg-surface p-2 font-mono text-[9px] text-foreground">2×1 Span</div>
      <div className="rounded-md border border-border-strong bg-stage" />
      <div className="rounded-md border border-border-strong bg-stage" />
      <div className="col-span-2 rounded-md border border-border-strong bg-surface" />
    </div>
  );
}

function MagneticTiltFrame({ config }: ComponentPreviewProps) {
  const [rot, setRot] = useState({ x: 0, y: 0 });
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setRot({ x: -((e.clientY - r.top) / r.height - 0.5) * 18, y: ((e.clientX - r.left) / r.width - 0.5) * 18 });
      }}
      onPointerLeave={() => setRot({ x: 0, y: 0 })}
      style={{ transform: `perspective(420px) rotateX(${rot.x}deg) rotateY(${rot.y}deg)`, transition: "transform 160ms ease-out", borderColor: a }}
      className="flex h-24 w-44 items-center justify-center rounded-lg border bg-surface font-mono text-[10px] text-foreground"
    >
      Tilt Plane
    </div>
  );
}

function PolaroidScatterCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#fb7185");
  return (
    <div className="flex h-24 w-44 items-center justify-center">
      <div style={{ transform: "rotate(-6deg)" }} className="w-20 rounded-xs border border-border-strong bg-foreground p-1.5 pb-4 shadow">
        <div style={{ backgroundColor: `${a}55` }} className="h-11 rounded-xs" />
      </div>
      <div style={{ transform: "rotate(5deg) translateX(-10px)" }} className="w-20 rounded-xs border border-border-strong bg-surface p-1.5 pb-4 shadow">
        <div style={{ backgroundColor: `${a}88` }} className="h-11 rounded-xs" />
      </div>
    </div>
  );
}

function GlassDrawerCard({ config }: ComponentPreviewProps) {
  const [up, setUp] = useState(false);
  const a = nextAccent(config, "#60a5fa");
  return (
    <button type="button" onClick={() => setUp((v) => !v)} className="relative h-24 w-44 overflow-hidden rounded-lg border border-border-strong bg-stage text-left">
      <span className="absolute top-3 left-3 font-mono text-[9px] text-muted-foreground">Click card</span>
      <span style={{ transform: up ? "translateY(0)" : "translateY(62%)", borderColor: a, transition: "transform 260ms cubic-bezier(0.23,1,0.32,1)" }} className="absolute inset-x-0 bottom-0 flex h-14 items-center justify-between border-t bg-surface/90 px-3 backdrop-blur-xs">
        <span className="text-[10px] font-medium text-foreground">Details drawer</span>
        <ArrowUpRight className="h-3 w-3 text-signal" />
      </span>
    </button>
  );
}

function CornerExpandBadgeCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#f59e0b");
  return (
    <div className="relative flex h-24 w-44 items-center justify-center rounded-lg border border-border-strong bg-surface">
      <span style={{ backgroundColor: a, color: contrastInk(a) }} className="absolute -top-2 -right-2 rounded-full px-2 py-0.5 font-mono text-[8px] font-bold uppercase">New</span>
      <span className="text-xs font-medium text-foreground">Badge Anchor</span>
    </div>
  );
}

function FlipStatCard({ config }: ComponentPreviewProps) {
  const [flip, setFlip] = useState(false);
  const a = nextAccent(config, "#34d399");
  return (
    <button type="button" onClick={() => setFlip((v) => !v)} style={{ borderColor: flip ? a : undefined }} className="flex h-24 w-44 flex-col items-center justify-center rounded-lg border border-border-strong bg-surface">
      <span style={{ color: a }} className="font-mono text-lg font-bold tabular-nums">{flip ? "120Hz" : "0 deps"}</span>
      <span className="font-mono text-[8px] text-muted-foreground uppercase">{flip ? "frame target" : "click to flip"}</span>
    </button>
  );
}

function LayeredOffsetPlate({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="relative h-20 w-40">
      <span style={{ borderColor: a, transform: "translate(6px, 6px)" }} className="absolute inset-0 rounded-lg border bg-stage" />
      <div className="relative flex h-full w-full items-center justify-center rounded-lg border border-border-strong bg-surface text-xs font-medium text-foreground">Offset Plate</div>
    </div>
  );
}

function PrismHoloCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  const b = nextSecondary(config, "#60a5fa");
  return (
    <div style={{ background: `linear-gradient(125deg, ${a}25, transparent 45%, ${b}28)` }} className="flex h-24 w-44 flex-col justify-between rounded-lg border border-border-strong p-3">
      <Sparkles style={{ color: a }} className="h-4 w-4" />
      <span className="text-xs font-medium text-foreground">Prism Foil</span>
    </div>
  );
}

function DottedMatrixCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#52c48c");
  return (
    <div style={{ backgroundImage: `radial-gradient(${a}44 1px, transparent 1px)`, backgroundSize: "8px 8px" }} className="flex h-24 w-44 items-end rounded-lg border border-border-strong bg-stage p-3">
      <span className="rounded bg-surface px-2 py-0.5 font-mono text-[9px] text-foreground">Matrix</span>
    </div>
  );
}

function LiveStatusCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="flex w-44 items-center justify-between rounded-lg border border-border-strong bg-surface px-3 py-3">
      <span className="text-xs font-medium text-foreground">Edge API</span>
      <span className="inline-flex items-center gap-1.5 font-mono text-[9px]" style={{ color: a }}>
        <span style={{ backgroundColor: a }} className="h-2 w-2 rounded-full" />
        UP
      </span>
    </div>
  );
}

function PreviewLinkCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-44 space-y-2 rounded-lg border border-border-strong bg-surface p-2.5 text-left">
      <div style={{ backgroundColor: `${a}25` }} className="h-10 rounded" />
      <div className="flex items-center justify-between text-[10px]">
        <span className="font-medium text-foreground">vexel-ui.dev</span>
        <ArrowUpRight className="h-3 w-3 text-muted-foreground" />
      </div>
    </div>
  );
}

function ProfileGlowCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#e879f9");
  return (
    <div className="flex w-44 items-center gap-2.5 rounded-lg border border-border-strong bg-surface p-3">
      <span style={{ boxShadow: `0 0 14px ${a}66`, backgroundColor: a, color: contrastInk(a) }} className="flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs font-bold">M</span>
      <div className="min-w-0">
        <div className="truncate text-xs font-semibold text-foreground">Maya Lin</div>
        <div className="font-mono text-[8px] text-muted-foreground">Design Engineer</div>
      </div>
    </div>
  );
}

function FeatureSpotlightTile({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="w-44 space-y-1.5 rounded-lg border border-border-strong bg-stage p-3 text-left">
      <span style={{ backgroundColor: `${a}22`, color: a }} className="inline-flex rounded p-1"><Star className="h-3.5 w-3.5" /></span>
      <div className="text-xs font-semibold text-foreground">Zero Dependencies</div>
      <div className="text-[9px] text-muted-foreground">Copy pure TSX straight in.</div>
    </div>
  );
}

function InteractiveQuoteCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#e3b261");
  return (
    <div style={{ borderLeftColor: a }} className="w-44 rounded-r-lg border border-l-2 border-border-strong bg-surface p-3 text-left">
      <p className="font-serif text-xs italic text-foreground">&ldquo;Ridiculously crisp physics.&rdquo;</p>
      <span className="mt-1 block font-mono text-[8px] text-muted-foreground">— Studio Lead</span>
    </div>
  );
}

function PricingHaloCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div style={{ borderColor: `${a}88` }} className="w-40 space-y-2 rounded-lg border bg-surface p-3 text-left">
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-[9px] text-muted-foreground uppercase">Pro</span>
        <span style={{ color: a }} className="font-mono text-sm font-bold">$19</span>
      </div>
      <div className="flex items-center gap-1 text-[9px] text-foreground"><Check style={{ color: a }} className="h-3 w-3" /> Unlimited exports</div>
    </div>
  );
}

function CodePeekCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="w-44 overflow-hidden rounded-lg border border-border-strong bg-stage font-mono text-[9px]">
      <div className="flex items-center gap-1.5 border-b border-border px-2.5 py-1.5 text-muted-foreground"><Code2 className="h-3 w-3" style={{ color: a }} /> button.tsx</div>
      <div className="px-2.5 py-2 text-foreground">export const Btn = …</div>
    </div>
  );
}

function MetricRibbonCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#52c48c");
  return (
    <div className="flex w-44 items-center justify-between rounded-lg border border-border-strong bg-surface p-3">
      <div className="text-left">
        <div className="font-mono text-[8px] text-muted-foreground uppercase">FPS</div>
        <div className="font-mono text-base font-bold text-foreground tabular-nums">120</div>
      </div>
      <span style={{ backgroundColor: `${a}24`, color: a }} className="rounded px-1.5 py-0.5 font-mono text-[9px]">+99%</span>
    </div>
  );
}

function StoryReelCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#fb7185");
  return (
    <div className="flex h-24 w-28 flex-col justify-between rounded-lg border border-border-strong bg-stage p-2">
      <div className="flex gap-1">
        <span style={{ backgroundColor: a }} className="h-0.5 flex-1 rounded-full" />
        <span className="h-0.5 flex-1 rounded-full bg-border-strong" />
      </div>
      <span className="font-mono text-[8px] text-foreground">01 / Story</span>
    </div>
  );
}

function SplitCompareCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex h-20 w-44 overflow-hidden rounded-lg border border-border-strong">
      <div className="flex flex-1 items-center justify-center bg-stage font-mono text-[9px] text-muted-foreground">Before</div>
      <div style={{ backgroundColor: `${a}25`, color: a }} className="flex flex-1 items-center justify-center font-mono text-[9px] font-semibold">After</div>
    </div>
  );
}

function PressStampCard({ config }: ComponentPreviewProps) {
  const [ok, setOk] = useState(false);
  const a = nextAccent(config, "#e3b261");
  return (
    <button type="button" onClick={() => setOk((v) => !v)} style={{ transform: ok ? "scale(0.96)" : "scale(1)", borderColor: ok ? a : undefined, transition: "transform 140ms ease" }} className="flex h-20 w-44 items-center justify-center rounded-lg border border-dashed border-border-strong bg-surface font-mono text-[10px] text-foreground uppercase">
      {ok ? "✓ Stamped" : "Press Stamp"}
    </button>
  );
}

export const MAGIC_CARD_PREVIEWS: PreviewMap = {
  "magic-spot-card": MagicSpotCard,
  "magic-glare-diag-card": GlareDiagCard,
  "magic-neon-rim-card": NeonRimCard,
  "magic-shine-sweep-card": ShineSweepCard,
  "magic-pixel-dissolve-card": PixelDissolveCard,
  "magic-decay-noise-card": DecayNoiseCard,
  "magic-bounce-fan-card": BounceFanCard,
  "magic-orbit-tag-card": OrbitTagCard,
  "magic-tweet-proof-card": TweetProofCard,
  "magic-folder-peek-card": FolderPeekCard,
  "magic-bento-span-card": BentoSpanCard,
  "magic-tilt-frame-card": MagneticTiltFrame,
  "magic-polaroid-scatter-card": PolaroidScatterCard,
  "magic-glass-drawer-card": GlassDrawerCard,
  "magic-corner-expand-card": CornerExpandBadgeCard,
  "magic-flip-stat-card": FlipStatCard,
  "magic-layered-offset-card": LayeredOffsetPlate,
  "magic-prism-holo-card": PrismHoloCard,
  "magic-dotted-matrix-card": DottedMatrixCard,
  "magic-live-status-card": LiveStatusCard,
  "magic-preview-link-card": PreviewLinkCard,
  "magic-profile-glow-card": ProfileGlowCard,
  "magic-feature-spotlight-card": FeatureSpotlightTile,
  "magic-interactive-quote-card": InteractiveQuoteCard,
  "magic-pricing-halo-card": PricingHaloCard,
  "magic-code-peek-card": CodePeekCard,
  "magic-metric-ribbon-card": MetricRibbonCard,
  "magic-story-reel-card": StoryReelCard,
  "magic-split-compare-card": SplitCompareCard,
  "magic-press-stamp-card": PressStampCard,
};
