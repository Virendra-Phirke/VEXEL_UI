"use client";

import { useState } from "react";
import { ChevronDown, Plus, Search, Share2 } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, nextAccent, nextSecondary, type PreviewMap } from "@/library/packs-next/next-shared";

function MorphingDialogBtn({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <button type="button" onClick={() => setOpen((v) => !v)} style={{ borderColor: a }} className="rounded-xl border bg-surface px-4 py-2 text-left text-[10px] text-foreground transition-transform">
      <span className="block font-semibold">{open ? "Dialog Open" : "Open Dialog"}</span>
      {open && <span className="mt-1 block text-[8px] text-muted-foreground">Morphs from trigger origin.</span>}
    </button>
  );
}

function DynamicToolbarDock({ config }: ComponentPreviewProps) {
  const [wide, setWide] = useState(false);
  const a = nextAccent(config, "#34d399");
  return (
    <button type="button" onClick={() => setWide((v) => !v)} className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-3 py-1.5 font-mono text-[9px] text-foreground">
      <span style={{ backgroundColor: a }} className="h-2 w-2 rounded-full" />
      <span>{wide ? "Edit · Crop · Export" : "Toolbar"}</span>
    </button>
  );
}

function ExpandActionBar({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-border-strong bg-stage p-1">
      {open && <span className="px-2 font-mono text-[8px] text-foreground">New item</span>}
      <button type="button" onClick={() => setOpen((v) => !v)} aria-label="Expand actions" style={{ backgroundColor: a, color: contrastInk(a) }} className="flex h-6 w-6 items-center justify-center rounded-full"><Plus className="h-3.5 w-3.5" /></button>
    </div>
  );
}

function BorderTrailCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="relative h-20 w-44 overflow-hidden rounded-lg border border-border-strong bg-stage">
      <span style={{ background: `linear-gradient(90deg, transparent, ${a}, transparent)`, animation: "vx-next-beam-flow 2200ms linear infinite" }} className="vx-next-anim absolute bottom-0 left-0 h-[2px] w-16" />
      <span className="flex h-full items-center justify-center font-mono text-[10px] text-foreground">Border Trail</span>
    </div>
  );
}

function InViewStagger({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="flex gap-1.5">
      {[0, 1, 2, 3].map((i) => (
        <span key={i} style={{ backgroundColor: a, opacity: 0.35 + i * 0.2 }} className="h-8 w-6 rounded" />
      ))}
    </div>
  );
}

function TransitionPanel({ config }: ComponentPreviewProps) {
  const [i, setI] = useState(0);
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="w-44 rounded-lg border border-border-strong bg-surface p-2.5 text-left">
      <div className="flex gap-2 border-b border-border pb-1 font-mono text-[8px]">
        {["Spec", "Demo"].map((l, idx) => <button key={l} type="button" onClick={() => setI(idx)} style={{ color: i === idx ? a : undefined }} className="text-muted-foreground">{l}</button>)}
      </div>
      <div className="pt-2 text-[9px] text-foreground">{i === 0 ? "Panel A view" : "Panel B view"}</div>
    </div>
  );
}

function DisclosureRow({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  const a = nextAccent(config, "#e3b261");
  return (
    <button type="button" onClick={() => setOpen((v) => !v)} className="w-44 rounded-lg border border-border-strong bg-stage p-2 text-left text-[9px]">
      <span className="flex justify-between text-foreground"><span>Details</span><ChevronDown style={{ color: a, transform: open ? "rotate(180deg)" : "none" }} className="h-3 w-3" /></span>
      {open && <span className="mt-1 block text-muted-foreground">Expanded cleanly.</span>}
    </button>
  );
}

function TextShimmerWave({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return <span style={{ color: a, animation: "vx-next-flicker 1800ms ease-in-out infinite" }} className="vx-next-anim font-serif text-xl italic">Shimmer Wave</span>;
}

function ContainerWordFlip({ config }: ComponentPreviewProps) {
  const words = ["Smooth", "Crisp", "Fast"];
  const [i, setI] = useState(0);
  const a = nextAccent(config, "#34d399");
  return (
    <button type="button" onClick={() => setI((v) => (v + 1) % 3)} style={{ borderColor: a, color: a }} className="rounded-md border bg-stage px-3 py-1 font-mono text-sm font-bold">
      {words[i]}
    </button>
  );
}

function ColorfulGradientWord({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  const b = nextSecondary(config, "#fb7185");
  return <span style={{ backgroundImage: `linear-gradient(90deg, ${a}, ${b})`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }} className="font-sans text-2xl font-black">VEXEL</span>;
}

function ProgressiveEdgeBlur({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="relative h-16 w-44 overflow-hidden rounded-lg border border-border-strong bg-stage p-2 font-mono text-[9px] text-foreground">
      <div>Scrollable edge fade</div>
      <div style={{ background: `linear-gradient(0deg, var(--stage), transparent)` }} className="pointer-events-none absolute inset-x-0 bottom-0 h-8 backdrop-blur-xs" />
      <span style={{ backgroundColor: a }} className="sr-only">accent</span>
    </div>
  );
}

function HoverHighlightBg({ config }: ComponentPreviewProps) {
  const [hot, setHot] = useState(0);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex gap-1 rounded-lg border border-border-strong bg-stage p-1">
      {["One", "Two", "Three"].map((l, i) => (
        <button key={l} type="button" onPointerEnter={() => setHot(i)} onClick={() => setHot(i)} style={{ backgroundColor: hot === i ? `${a}28` : undefined, color: hot === i ? a : undefined }} className="rounded px-2.5 py-1 text-[9px] text-muted-foreground">{l}</button>
      ))}
    </div>
  );
}

function GlowCursorFrame({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  return <div style={{ boxShadow: `0 0 24px ${a}44`, borderColor: a }} className="flex h-16 w-36 items-center justify-center rounded-lg border bg-surface font-mono text-[9px] text-foreground">Glow Edge</div>;
}

function PerspectiveCarousel3D({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex items-center gap-1.5">
      <span style={{ transform: "perspective(200px) rotateY(22deg)" }} className="h-14 w-10 rounded border border-border-strong bg-surface opacity-60" />
      <span style={{ borderColor: a }} className="h-16 w-14 rounded border-2 bg-stage" />
      <span style={{ transform: "perspective(200px) rotateY(-22deg)" }} className="h-14 w-10 rounded border border-border-strong bg-surface opacity-60" />
    </div>
  );
}

function CometEdgeCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#e3b261");
  return (
    <div className="relative flex h-20 w-44 items-center justify-center overflow-hidden rounded-lg border border-border-strong bg-stage">
      <span style={{ background: `radial-gradient(circle, ${a}66, transparent 60%)` }} className="absolute -top-6 -right-6 h-16 w-16 rounded-full blur-md" />
      <span className="font-mono text-[10px] text-foreground">Comet Edge</span>
    </div>
  );
}

function TextHoverStroke({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return <span style={{ WebkitTextStroke: `1px ${a}`, color: "transparent" }} className="font-sans text-2xl font-black tracking-wider">HOVER</span>;
}

function GooeyFilterPill({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="flex items-center -space-x-2">
      <span style={{ backgroundColor: a }} className="h-7 w-7 rounded-full" />
      <span style={{ backgroundColor: a }} className="h-5 w-5 rounded-full opacity-80" />
    </div>
  );
}

function MagneticNavLink({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return <span className="border-b-2 pb-0.5 text-xs font-medium text-foreground" style={{ borderColor: a }}>Components</span>;
}

function FloatingScrollSpy({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="flex gap-1 rounded-full border border-border-strong bg-surface px-2.5 py-1">
      <span style={{ backgroundColor: a }} className="h-1.5 w-4 rounded-full" />
      <span className="h-1.5 w-1.5 rounded-full bg-border-strong" />
      <span className="h-1.5 w-1.5 rounded-full bg-border-strong" />
    </div>
  );
}

function ParallaxHeroStrip({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div style={{ background: `linear-gradient(120deg, var(--stage), ${a}28)` }} className="flex h-16 w-44 items-center justify-center rounded-lg border border-border-strong font-serif text-sm text-foreground">
      Parallax Depth
    </div>
  );
}

function ElasticBadgeCount({ config }: ComponentPreviewProps) {
  const [n, setN] = useState(3);
  const a = nextAccent(config, "#fb7185");
  return (
    <button type="button" onClick={() => setN((v) => v + 1)} style={{ backgroundColor: a, color: contrastInk(a) }} className="flux-press rounded-full px-3 py-1 font-mono text-xs font-bold tabular-nums">
      {n}
    </button>
  );
}

function DualLogoSlider({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return <div className="flex w-44 justify-around rounded border border-border-strong bg-stage py-2 font-mono text-[8px]"><span style={{ color: a }}>ARC</span><span className="text-muted-foreground">MONO</span><span className="text-foreground">VEX</span></div>;
}

function SpringDragHandle({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#e3b261");
  return <span style={{ backgroundColor: a }} className="block h-1.5 w-12 rounded-full" />;
}

function ClipRevealPlate({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(true);
  const a = nextAccent(config, "#34d399");
  return (
    <button type="button" onClick={() => setOpen((v) => !v)} className="h-16 w-40 overflow-hidden rounded-lg border border-border-strong bg-stage">
      <span style={{ backgroundColor: `${a}35`, clipPath: open ? "inset(0 0 0 0)" : "inset(0 60% 0 0)", transition: "clip-path 320ms cubic-bezier(0.23,1,0.32,1)" }} className="flex h-full w-full items-center justify-center font-mono text-[9px] text-foreground">Clip Plate</span>
    </button>
  );
}

function MorphSearchPill({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <button
      type="button"
      onClick={() => setOpen((v) => !v)}
      aria-expanded={open}
      aria-label="Toggle search bar"
      className="relative flex h-9 w-40 items-center justify-center overflow-hidden rounded-full text-[10px] text-foreground"
    >
      <span
        aria-hidden="true"
        style={{
          borderColor: a,
          transform: open ? "scaleX(1)" : "scaleX(0.28)",
          transition: "transform 240ms cubic-bezier(0.23,1,0.32,1)",
        }}
        className="absolute inset-0 rounded-full border bg-surface"
      />
      <span className="relative flex items-center gap-1.5">
        <Search className="h-3.5 w-3.5 shrink-0" />
        <span
          style={{
            opacity: open ? 1 : 0,
            transform: open ? "translateX(0)" : "translateX(-6px)",
            transition: "opacity 180ms ease, transform 220ms cubic-bezier(0.23,1,0.32,1)",
          }}
          className={open ? "truncate font-mono text-[9px] text-muted-foreground" : "sr-only"}
        >
          Search…
        </span>
      </span>
    </button>
  );
}

function StepperProgressLine({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="flex w-44 items-center">
      <span style={{ backgroundColor: a }} className="h-2.5 w-2.5 rounded-full" />
      <span style={{ backgroundColor: a }} className="h-0.5 flex-1" />
      <span style={{ borderColor: a }} className="h-2.5 w-2.5 rounded-full border-2 bg-stage" />
      <span className="h-0.5 flex-1 bg-border-strong" />
      <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
    </div>
  );
}

function RollingNumberChip({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return <span style={{ color: a }} className="rounded-full border border-border-strong bg-stage px-3 py-1 font-mono text-xs font-bold tabular-nums">1,440</span>;
}

function TabUnderlineGlide({ config }: ComponentPreviewProps) {
  const [i, setI] = useState(0);
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="flex gap-3 text-[10px]">
      {["Docs", "Code"].map((l, idx) => <button key={l} type="button" onClick={() => setI(idx)} style={{ borderColor: i === idx ? a : "transparent" }} className="border-b-2 pb-1 font-medium text-foreground">{l}</button>)}
    </div>
  );
}

function QuickShareRadial({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return <span style={{ borderColor: a, color: a }} className="inline-flex h-10 w-10 items-center justify-center rounded-full border bg-surface"><Share2 className="h-4 w-4" /></span>;
}

function FocusRingSpotlight({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return <span style={{ boxShadow: `0 0 0 3px ${a}44`, borderColor: a }} className="rounded-lg border bg-surface px-4 py-1.5 text-[10px] font-medium text-foreground">Focus Ready</span>;
}

export const MOTION_BLOCK_PREVIEWS: PreviewMap = {
  "mp-morphing-dialog": MorphingDialogBtn,
  "mp-dynamic-toolbar": DynamicToolbarDock,
  "mp-expand-action-bar": ExpandActionBar,
  "mp-border-trail-card": BorderTrailCard,
  "mp-in-view-stagger": InViewStagger,
  "mp-transition-panel": TransitionPanel,
  "mp-disclosure-row": DisclosureRow,
  "mp-text-shimmer-wave": TextShimmerWave,
  "mp-container-word-flip": ContainerWordFlip,
  "mp-colorful-grad-word": ColorfulGradientWord,
  "mp-progressive-edge-blur": ProgressiveEdgeBlur,
  "mp-hover-highlight-bg": HoverHighlightBg,
  "mp-glow-cursor-frame": GlowCursorFrame,
  "mp-carousel-3d": PerspectiveCarousel3D,
  "mp-comet-edge-card": CometEdgeCard,
  "mp-text-hover-stroke": TextHoverStroke,
  "mp-gooey-filter-pill": GooeyFilterPill,
  "mp-magnetic-nav-link": MagneticNavLink,
  "mp-floating-scroll-spy": FloatingScrollSpy,
  "mp-parallax-hero-strip": ParallaxHeroStrip,
  "mp-elastic-badge-count": ElasticBadgeCount,
  "mp-dual-logo-slider": DualLogoSlider,
  "mp-spring-drag-handle": SpringDragHandle,
  "mp-clip-reveal-plate": ClipRevealPlate,
  "mp-morph-search-pill": MorphSearchPill,
  "mp-stepper-progress-line": StepperProgressLine,
  "mp-rolling-number-chip": RollingNumberChip,
  "mp-tab-underline-glide": TabUnderlineGlide,
  "mp-quick-share-radial": QuickShareRadial,
  "mp-focus-ring-spotlight": FocusRingSpotlight,
};
