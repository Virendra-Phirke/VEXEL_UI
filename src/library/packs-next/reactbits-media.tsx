"use client";

import { useState } from "react";
import { ChevronDown, FileCode2, Folder } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, nextAccent, type PreviewMap } from "@/library/packs-next/next-shared";

function VelocityMarquee({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-44 overflow-hidden rounded border border-border-strong bg-stage py-2">
      <div style={{ animation: "vx-next-marquee 5000ms linear infinite" }} className="vx-next-anim flex w-max gap-4 font-mono text-[9px] uppercase">
        <span style={{ color: a }}>VEXEL</span><span className="text-foreground">MOTION</span>
        <span style={{ color: a }}>VEXEL</span><span className="text-foreground">MOTION</span>
      </div>
    </div>
  );
}

function TiltedMarquee3D({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div style={{ transform: "perspective(240px) rotateX(18deg) rotateZ(-4deg)" }} className="w-40 overflow-hidden rounded border border-border-strong bg-surface px-3 py-1.5 font-mono text-[9px]">
      <span style={{ color: a }}>3D STREAM · 120HZ</span>
    </div>
  );
}

function DualOpposingRibbon({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="w-44 space-y-1 overflow-hidden">
      <div style={{ backgroundColor: `${a}20` }} className="rounded px-2 py-0.5 font-mono text-[8px] text-foreground">→ FAST · PURE · GPU</div>
      <div className="rounded bg-surface px-2 py-0.5 text-right font-mono text-[8px] text-muted-foreground">ZERO CLONES ←</div>
    </div>
  );
}

function CurvedTextArch({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#e3b261");
  return (
    <svg viewBox="0 0 180 56" className="h-14 w-44">
      <defs><path id="vx-arch" d="M16 44 Q90 4 164 44" /></defs>
      <text fill={a} fontSize="11" fontFamily="monospace" textAnchor="middle">
        <textPath href="#vx-arch" startOffset="50%">CURVED ARCH</textPath>
      </text>
    </svg>
  );
}

function CompareCurtain({ config }: ComponentPreviewProps) {
  const [pos, setPos] = useState(50);
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="w-44 space-y-1">
      <div className="relative h-14 overflow-hidden rounded border border-border-strong bg-stage">
        <div style={{ width: `${pos}%`, backgroundColor: `${a}28` }} className="absolute inset-y-0 left-0 border-r-2 border-foreground" />
      </div>
      <input type="range" min={15} max={85} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label="Compare split" className="flux-slider" />
    </div>
  );
}

function FocusBlurCarousel({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex items-center gap-2">
      <span className="h-12 w-10 rounded border border-border bg-surface opacity-45" />
      <span style={{ borderColor: a }} className="h-16 w-14 rounded-lg border-2 bg-stage" />
      <span className="h-12 w-10 rounded border border-border bg-surface opacity-45" />
    </div>
  );
}

function MasonryRevealGrid({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="grid w-40 grid-cols-3 gap-1">
      <span className="h-10 rounded bg-surface border border-border-strong" />
      <span style={{ borderColor: a }} className="h-14 rounded border bg-stage" />
      <span className="h-8 rounded bg-surface border border-border-strong" />
    </div>
  );
}

function BentoExpandGrid({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="grid h-20 w-44 grid-cols-4 gap-1">
      <span style={{ backgroundColor: `${a}22`, borderColor: a }} className="col-span-2 row-span-2 rounded border" />
      <span className="col-span-2 rounded border border-border-strong bg-surface" />
      <span className="rounded border border-border-strong bg-stage" />
      <span className="rounded border border-border-strong bg-stage" />
    </div>
  );
}

function StickySplitScroller({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex h-20 w-44 gap-2 rounded-lg border border-border-strong bg-stage p-2">
      <div className="w-14 rounded bg-surface p-1 font-mono text-[7px]" style={{ color: a }}>Sticky</div>
      <div className="flex-1 space-y-1">
        <div className="h-4 rounded bg-surface" />
        <div className="h-4 rounded bg-surface" />
        <div className="h-4 rounded bg-surface" />
      </div>
    </div>
  );
}

function HorizontalSnapStrip({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#fb7185");
  return (
    <div className="flex w-44 gap-1.5 overflow-hidden">
      {[0, 1, 2, 3].map((i) => (
        <span key={i} style={{ borderColor: i === 0 ? a : undefined }} className="h-14 w-14 shrink-0 rounded-md border border-border-strong bg-surface" />
      ))}
    </div>
  );
}

function PeekNextCarousel({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#f59e0b");
  return (
    <div className="flex w-44 items-center gap-1.5 overflow-hidden">
      <span style={{ borderColor: a }} className="h-16 w-32 shrink-0 rounded-lg border bg-surface" />
      <span className="h-14 w-14 shrink-0 rounded-lg border border-border-strong bg-stage opacity-60" />
    </div>
  );
}

function FadeEdgeList({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="w-40 space-y-1 [mask-image:linear-gradient(to_bottom,black_55%,transparent)] font-mono text-[9px]">
      <div style={{ color: a }}>01 Overview</div>
      <div className="text-foreground">02 Tokens</div>
      <div className="text-muted-foreground">03 Motion</div>
    </div>
  );
}

function PinnedChapterRail({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="flex items-center gap-3">
      <span className="flex flex-col gap-1.5">
        <span style={{ backgroundColor: a }} className="h-4 w-1 rounded-full" />
        <span className="h-2 w-1 rounded-full bg-border-strong" />
        <span className="h-2 w-1 rounded-full bg-border-strong" />
      </span>
      <span className="font-serif text-sm text-foreground">Chapter 01</span>
    </div>
  );
}

function SpotlightHeroPlate({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div style={{ background: `radial-gradient(circle at 50% 0%, ${a}38, var(--stage) 75%)` }} className="flex h-20 w-44 items-center justify-center rounded-lg border border-border-strong">
      <span className="font-serif text-base text-foreground">Hero Plate</span>
    </div>
  );
}

function FloatingBadgesStage({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="flex gap-1.5">
      <span style={{ backgroundColor: `${a}25`, color: a }} className="vx-next-anim rounded-full px-2.5 py-0.5 font-mono text-[9px]" >React</span>
      <span className="rounded-full border border-border-strong bg-surface px-2.5 py-0.5 font-mono text-[9px] text-foreground">Next 16</span>
    </div>
  );
}

function AnimatedBeamGraph({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="flex w-44 items-center justify-between">
      <span className="h-7 w-7 rounded-full border border-border-strong bg-surface" />
      <span className="relative h-px flex-1 overflow-hidden bg-border-strong">
        <span style={{ backgroundColor: a, animation: "vx-next-beam-flow 1800ms linear infinite" }} className="vx-next-anim absolute inset-y-0 left-0 w-8" />
      </span>
      <span style={{ borderColor: a }} className="h-7 w-7 rounded-full border bg-stage" />
    </div>
  );
}

function FileTreeExpand({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#e3b261");
  return (
    <div className="w-40 space-y-1 rounded-lg border border-border-strong bg-stage p-2 font-mono text-[8px]">
      <div className="flex items-center gap-1 text-foreground"><Folder style={{ color: a }} className="h-3 w-3" /> library</div>
      <div className="flex items-center gap-1 pl-3 text-muted-foreground"><FileCode2 className="h-2.5 w-2.5" /> index.ts</div>
    </div>
  );
}

function LogStreamScroll({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="w-44 space-y-0.5 rounded-lg border border-border-strong bg-stage p-2 font-mono text-[8px]">
      <div className="text-muted-foreground">[info] compiled</div>
      <div style={{ color: a }}>[ok] 1,216 ready</div>
    </div>
  );
}

function TimelineMilestoneDraw({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex w-44 items-center justify-between">
      {[0, 1, 2].map((i) => (
        <span key={i} className="flex items-center">
          <span style={{ backgroundColor: i < 2 ? a : undefined }} className="h-3 w-3 rounded-full border border-border-strong bg-stage" />
          {i < 2 && <span style={{ backgroundColor: i === 0 ? a : undefined }} className="h-px w-12 bg-border-strong" />}
        </span>
      ))}
    </div>
  );
}

function TestimonialFanDeck({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="w-44 rounded-lg border border-border-strong bg-surface p-2.5 text-left">
      <div className="text-[9px] text-foreground">&ldquo;Effortless motion kit.&rdquo;</div>
      <div style={{ color: a }} className="mt-1 font-mono text-[8px]">— Product Team</div>
    </div>
  );
}

function LogoCloudDrift({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="grid w-44 grid-cols-3 gap-1.5 font-mono text-[8px] text-muted-foreground">
      <span style={{ color: a }} className="rounded border border-border-strong bg-surface py-1 text-center">ALPHA</span>
      <span className="rounded border border-border-strong bg-surface py-1 text-center">BETA</span>
      <span className="rounded border border-border-strong bg-surface py-1 text-center">GAMMA</span>
    </div>
  );
}

function FeatureTabShowcase({ config }: ComponentPreviewProps) {
  const [tab, setTab] = useState(0);
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="w-44 space-y-1.5">
      <div className="flex gap-1">
        {["A", "B"].map((t, i) => (
          <button key={t} type="button" onClick={() => setTab(i)} style={{ backgroundColor: tab === i ? a : undefined, color: tab === i ? contrastInk(a) : undefined }} className="rounded border border-border-strong bg-surface px-2.5 py-0.5 text-[9px] font-semibold text-foreground">{t}</button>
        ))}
      </div>
      <div className="rounded border border-border-strong bg-stage px-2.5 py-2 text-[9px] text-muted-foreground">Tab {tab === 0 ? "Alpha" : "Beta"} preview</div>
    </div>
  );
}

function FaqSmoothStack({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <button type="button" onClick={() => setOpen((v) => !v)} className="w-44 rounded-lg border border-border-strong bg-surface p-2 text-left">
      <span className="flex items-center justify-between text-[9px] font-medium text-foreground"><span>Zero deps?</span><ChevronDown style={{ color: a, transform: open ? "rotate(180deg)" : "none" }} className="h-3 w-3" /></span>
      {open && <span className="mt-1 block text-[8px] text-muted-foreground">Yes — pure React & CSS.</span>}
    </button>
  );
}

function PricingSwitchToggle({ config }: ComponentPreviewProps) {
  const [yr, setYr] = useState(true);
  const a = nextAccent(config, "#34d399");
  return (
    <button type="button" onClick={() => setYr((v) => !v)} className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-stage px-3 py-1 text-[10px]">
      <span className={!yr ? "text-foreground" : "text-muted-foreground"}>Monthly</span>
      <span style={{ color: a }} className="font-mono font-bold">{yr ? "Yearly −20%" : "Switch"}</span>
    </button>
  );
}

function MetricStripRow({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="grid w-44 grid-cols-3 divide-x divide-border rounded border border-border-strong bg-surface py-1.5 text-center font-mono text-[9px]">
      <div><div style={{ color: a }} className="font-bold">1.2k</div><div className="text-[7px] text-muted-foreground">UI</div></div>
      <div><div className="font-bold text-foreground">46</div><div className="text-[7px] text-muted-foreground">Cat</div></div>
      <div><div className="font-bold text-foreground">0</div><div className="text-[7px] text-muted-foreground">Dep</div></div>
    </div>
  );
}

function GalleryLightboxZoom({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#fb7185");
  return (
    <div className="flex h-16 w-40 items-center justify-center rounded-lg border border-border-strong bg-stage">
      <span style={{ borderColor: a, backgroundColor: `${a}20` }} className="h-10 w-24 rounded border" />
    </div>
  );
}

function BeforeAfterSplit({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="flex h-14 w-44 overflow-hidden rounded border border-border-strong font-mono text-[8px]">
      <span className="flex flex-1 items-center justify-center bg-surface text-muted-foreground">RAW</span>
      <span style={{ backgroundColor: `${a}25`, color: a }} className="flex flex-1 items-center justify-center font-bold">TUNED</span>
    </div>
  );
}

function VideoChapterScrub({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#fb7185");
  return (
    <div className="w-44 space-y-1">
      <div className="flex gap-1">
        <span style={{ backgroundColor: a }} className="h-1.5 w-14 rounded-full" />
        <span className="h-1.5 flex-1 rounded-full bg-border-strong" />
        <span className="h-1.5 flex-1 rounded-full bg-border-strong" />
      </div>
      <span className="font-mono text-[8px] text-muted-foreground">Ch. 01 · Intro</span>
    </div>
  );
}

function ProgressScrollSpy({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex w-44 items-center gap-2 font-mono text-[8px]">
      <span style={{ backgroundColor: a }} className="h-2 w-2 rounded-full" />
      <span className="text-foreground">Active section</span>
    </div>
  );
}

function DockedActionBar({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="flex items-center gap-2 rounded-full border border-border-strong bg-surface px-3 py-1.5 shadow">
      <span className="text-[9px] text-foreground">2 selected</span>
      <span style={{ backgroundColor: a, color: contrastInk(a) }} className="rounded-full px-2 py-0.5 text-[9px] font-semibold">Apply</span>
    </div>
  );
}

export const REACTBITS_MEDIA_PREVIEWS: PreviewMap = {
  "rb-velocity-marquee": VelocityMarquee,
  "rb-tilted-marquee-3d": TiltedMarquee3D,
  "rb-dual-opposing-ribbon": DualOpposingRibbon,
  "rb-curved-text-arch": CurvedTextArch,
  "rb-compare-curtain": CompareCurtain,
  "rb-focus-blur-carousel": FocusBlurCarousel,
  "rb-masonry-reveal-grid": MasonryRevealGrid,
  "rb-bento-expand-grid": BentoExpandGrid,
  "rb-sticky-split-scroller": StickySplitScroller,
  "rb-horizontal-snap-strip": HorizontalSnapStrip,
  "rb-peek-next-carousel": PeekNextCarousel,
  "rb-fade-edge-list": FadeEdgeList,
  "rb-pinned-chapter-rail": PinnedChapterRail,
  "rb-spotlight-hero-plate": SpotlightHeroPlate,
  "rb-floating-badges-stage": FloatingBadgesStage,
  "rb-animated-beam-graph": AnimatedBeamGraph,
  "rb-file-tree-expand": FileTreeExpand,
  "rb-log-stream-scroll": LogStreamScroll,
  "rb-timeline-milestone-draw": TimelineMilestoneDraw,
  "rb-testimonial-fan-deck": TestimonialFanDeck,
  "rb-logo-cloud-drift": LogoCloudDrift,
  "rb-feature-tab-showcase": FeatureTabShowcase,
  "rb-faq-smooth-stack": FaqSmoothStack,
  "rb-pricing-switch-toggle": PricingSwitchToggle,
  "rb-metric-strip-row": MetricStripRow,
  "rb-gallery-lightbox-zoom": GalleryLightboxZoom,
  "rb-before-after-split": BeforeAfterSplit,
  "rb-video-chapter-scrub": VideoChapterScrub,
  "rb-progress-scroll-spy": ProgressScrollSpy,
  "rb-docked-action-bar": DockedActionBar,
};
