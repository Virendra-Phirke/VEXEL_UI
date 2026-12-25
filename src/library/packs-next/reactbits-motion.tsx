"use client";

import { useState } from "react";
import { Check, Copy, Moon, Search, Star, Sun } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, nextAccent, nextSecondary, type PreviewMap } from "@/library/packs-next/next-shared";
import { useThemeStore } from "@/stores/theme-store";

function SmoothCursorTrail({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex h-20 w-44 items-center justify-center gap-2 rounded-lg border border-border-strong bg-stage">
      {[1, 0.7, 0.45, 0.25].map((op, i) => (
        <span key={i} style={{ backgroundColor: a, opacity: op, transform: `scale(${1 - i * 0.16})` }} className="h-4 w-4 rounded-full" />
      ))}
    </div>
  );
}

function MagneticPillCluster({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="flex gap-1.5">
      {["UI", "FX", "2D"].map((l, i) => (
        <span key={l} style={{ borderColor: i === 1 ? a : undefined, color: i === 1 ? a : undefined }} className="rounded-full border border-border-strong bg-surface px-3 py-1 font-mono text-[10px] font-medium text-foreground">
          {l}
        </span>
      ))}
    </div>
  );
}

function ClickSparkBurst({ config }: ComponentPreviewProps) {
  const [pop, setPop] = useState(0);
  const a = nextAccent(config, "#f59e0b");
  return (
    <button type="button" onClick={() => setPop((v) => v + 1)} className="relative flex h-16 w-28 items-center justify-center rounded-lg border border-border-strong bg-surface font-mono text-[10px] text-foreground">
      <span key={pop} style={{ borderColor: a, animation: pop > 0 ? "vx-next-ripple-ring 480ms ease-out 1" : "none" }} className="vx-next-anim pointer-events-none absolute inset-0 rounded-lg border" />
      <span>Spark</span>
    </button>
  );
}

function CoolPopTrigger({ config }: ComponentPreviewProps) {
  const [n, setN] = useState(0);
  const a = nextAccent(config, "#c4a7ff");
  return (
    <button type="button" onClick={() => setN((v) => v + 1)} style={{ backgroundColor: a, color: contrastInk(a) }} className="flux-press rounded-full px-4 py-1.5 text-xs font-semibold">
      Pop {n > 0 ? `+${n}` : "✦"}
    </button>
  );
}

function ScratchFoilReveal({ config }: ComponentPreviewProps) {
  const [scratched, setScratched] = useState(false);
  const a = nextAccent(config, "#e3b261");
  return (
    <button type="button" onClick={() => setScratched((v) => !v)} className="relative flex h-16 w-40 items-center justify-center overflow-hidden rounded-lg border border-border-strong bg-stage font-mono text-xs font-bold">
      <span style={{ color: a }}>VEXEL-PRO</span>
      <span style={{ opacity: scratched ? 0 : 1, transition: "opacity 280ms ease" }} className="absolute inset-0 flex items-center justify-center bg-surface-elevated text-[10px] text-muted-foreground">
        Click to scratch
      </span>
    </button>
  );
}

function LensMagnifierZoom({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="relative flex h-20 w-44 items-center justify-center rounded-lg border border-border-strong bg-stage">
      <span className="font-serif text-sm text-muted-foreground">Inspect</span>
      <span style={{ borderColor: a }} className="ml-2 flex h-10 w-10 items-center justify-center rounded-full border-2 bg-surface shadow">
        <Search style={{ color: a }} className="h-4 w-4" />
      </span>
    </div>
  );
}

function PixelImageMosaic({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#fb7185");
  return (
    <div className="grid h-16 w-32 grid-cols-8 gap-0.5 rounded border border-border-strong bg-stage p-1">
      {Array.from({ length: 24 }, (_, i) => (
        <span key={i} style={{ backgroundColor: a, opacity: 0.2 + ((i * 5) % 8) * 0.1 }} className="rounded-[1px]" />
      ))}
    </div>
  );
}

function AutoHeightBox({ config }: ComponentPreviewProps) {
  const [tall, setTall] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <button type="button" onClick={() => setTall((v) => !v)} style={{ borderColor: a }} className="w-40 rounded-lg border bg-surface px-3 py-2 text-left text-[10px] text-foreground">
      <span className="block font-semibold">{tall ? "Expanded" : "Compact"}</span>
      {tall && <span className="mt-1 block text-[9px] text-muted-foreground">Smooth reveal state</span>}
    </button>
  );
}

function MetallicSwirlEmblem({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  const b = nextSecondary(config, "#c4a7ff");
  return (
    <div style={{ background: `conic-gradient(from 0deg, ${a}, ${b}, var(--foreground), ${a})`, animation: "vx-next-orbit-slow 6000ms linear infinite" }} className="vx-next-anim flex h-16 w-16 items-center justify-center rounded-full p-[3px]">
      <span className="h-full w-full rounded-full bg-stage" />
    </div>
  );
}

function GlassLiquidLens({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="relative flex h-16 w-40 items-center justify-center overflow-hidden rounded-full border border-border-strong bg-stage">
      <span style={{ backgroundColor: a }} className="h-8 w-20 rounded-full opacity-40 blur-md" />
      <span className="relative font-mono text-[10px] font-semibold text-foreground">Liquid Glass</span>
    </div>
  );
}

function RibbonWaveBanner({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#fb7185");
  return (
    <div style={{ backgroundColor: `${a}25`, borderColor: a }} className="rounded-xs border-y px-5 py-1.5 font-mono text-[10px] font-bold tracking-widest text-foreground uppercase">
      NEW · V2.0
    </div>
  );
}

function ConfettiCannonBtn({ config }: ComponentPreviewProps) {
  const [n, setN] = useState(0);
  const a = nextAccent(config, "#f59e0b");
  return (
    <button type="button" onClick={() => setN((v) => v + 1)} style={{ borderColor: a }} className="flux-press rounded-lg border bg-surface px-4 py-1.5 font-mono text-xs text-foreground">
      Celebrate {n > 0 ? `×${n}` : "🎉"}
    </button>
  );
}

function ElasticPullRope({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="flex flex-col items-center">
      <span style={{ backgroundColor: a }} className="h-10 w-0.5" />
      <span style={{ borderColor: a }} className="h-4 w-4 rounded-full border-2 bg-surface" />
    </div>
  );
}

function GravityBallDrop({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex h-20 w-24 items-end justify-center border-b border-border-strong pb-1">
      <span style={{ backgroundColor: a, animation: "vx-next-float-y 900ms cubic-bezier(0.34,1.56,0.64,1) infinite" }} className="vx-next-anim h-6 w-6 rounded-full" />
    </div>
  );
}

function OrbitIconCloud({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-border-strong">
      <span style={{ color: a }} className="font-mono text-[9px]">UI</span>
      <span style={{ animation: "vx-next-orbit-slow 5000ms linear infinite" }} className="vx-next-anim absolute h-16 w-16">
        <span style={{ backgroundColor: a }} className="block h-2 w-2 rounded-full" />
      </span>
    </div>
  );
}

function BubbleMenuRadial({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="flex items-center gap-1.5">
      {[0, 1, 2].map((i) => (
        <span key={i} style={{ backgroundColor: i === 1 ? a : undefined, transform: i === 1 ? "scale(1.2)" : "scale(0.9)" }} className="h-7 w-7 rounded-full border border-border-strong bg-surface" />
      ))}
    </div>
  );
}

function CardNavExpand({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <button type="button" onClick={() => setOpen((v) => !v)} className="flex w-40 flex-col gap-1 rounded-lg border border-border-strong bg-surface p-2 text-left">
      <span className="flex justify-between text-[10px] font-semibold text-foreground"><span>Menu</span><span style={{ color: a }}>{open ? "−" : "+"}</span></span>
      {open && <span className="font-mono text-[8px] text-muted-foreground">Docs · Studio · Grid</span>}
    </button>
  );
}

function LineSidebarProx({ config }: ComponentPreviewProps) {
  const [hot, setHot] = useState(1);
  const a = nextAccent(config, "#34d399");
  return (
    <div className="flex flex-col items-start gap-1">
      {[0, 1, 2, 3].map((i) => (
        <button key={i} type="button" onPointerEnter={() => setHot(i)} onClick={() => setHot(i)} aria-label={`Line ${i + 1}`} style={{ backgroundColor: hot === i ? a : undefined, transform: `scaleX(${hot === i ? 1.8 : 1})`, transformOrigin: "left", transition: "transform 160ms ease" }} className="h-1 w-8 rounded-full bg-border-strong" />
      ))}
    </div>
  );
}

function MorphingDockBar({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex items-end gap-2 rounded-full border border-border-strong bg-surface px-3 py-1.5">
      {[18, 26, 20, 18].map((sz, i) => (
        <span key={i} style={{ width: `${sz}px`, height: `${sz}px`, backgroundColor: i === 1 ? a : undefined }} className="rounded-md bg-border-strong" />
      ))}
    </div>
  );
}

function GitHubStarsChip({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#f59e0b");
  return (
    <div className="inline-flex items-center overflow-hidden rounded-lg border border-border-strong bg-surface text-[10px] font-medium">
      <span className="inline-flex items-center gap-1 px-2.5 py-1 text-foreground"><Star style={{ color: a }} className="h-3 w-3" /> Star</span>
      <span className="border-l border-border bg-stage px-2 py-1 font-mono text-muted-foreground tabular-nums">12.4k</span>
    </div>
  );
}

function ThemeRippleBtn({ config }: ComponentPreviewProps) {
  const [pop, setPop] = useState(0);
  const mode = useThemeStore((s) => s.theme.mode);
  const toggleMode = useThemeStore((s) => s.toggleMode);
  const dark = mode === "dark";
  const a = nextAccent(config, "#e3b261");
  return (
    <button
      type="button"
      onClick={() => {
        setPop((n) => n + 1);
        toggleMode();
      }}
      aria-label={`Switch site to ${dark ? "light" : "dark"} theme`}
      aria-pressed={!dark}
      title={`Switch site to ${dark ? "light" : "dark"} mode`}
      style={{ borderColor: a }}
      className="flux-press relative inline-flex h-10 w-10 items-center justify-center rounded-full border bg-surface text-foreground"
    >
      <span
        key={pop}
        style={{
          borderColor: a,
          animation: pop > 0 ? "vx-next-ripple-ring 520ms ease-out 1" : "none",
        }}
        className="vx-next-anim pointer-events-none absolute inset-0 rounded-full border"
      />
      {dark ? <Moon className="h-4 w-4" /> : <Sun style={{ color: a }} className="h-4 w-4" />}
    </button>
  );
}

function LiquidFillCTA({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <button type="button" style={{ backgroundColor: a, color: contrastInk(a) }} className="flux-press rounded-full px-5 py-2 text-xs font-semibold shadow-sm">
      Launch Studio
    </button>
  );
}

function CopyCheckMorph({ config }: ComponentPreviewProps) {
  const [ok, setOk] = useState(false);
  const a = nextAccent(config, "#34d399");
  return (
    <button type="button" onClick={() => setOk((v) => !v)} className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3 py-1.5 font-mono text-[10px] text-foreground">
      {ok ? <Check style={{ color: a }} className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5 text-muted-foreground" />}
      <span>{ok ? "Copied" : "Copy"}</span>
    </button>
  );
}

function FlipTwoFaceBtn({ config }: ComponentPreviewProps) {
  const [f, setF] = useState(false);
  const a = nextAccent(config, "#c4a7ff");
  return (
    <button type="button" onClick={() => setF((v) => !v)} style={{ borderColor: a, color: f ? a : undefined }} className="rounded-lg border bg-surface px-4 py-1.5 font-mono text-xs text-foreground">
      {f ? "Active" : "Hover / Flip"}
    </button>
  );
}

function CornerBracketAim({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#f06464");
  return (
    <div className="relative flex h-14 w-32 items-center justify-center font-mono text-[10px] text-foreground">
      <span style={{ borderColor: a }} className="absolute top-0 left-0 h-2.5 w-2.5 border-t-2 border-l-2" />
      <span style={{ borderColor: a }} className="absolute top-0 right-0 h-2.5 w-2.5 border-t-2 border-r-2" />
      <span style={{ borderColor: a }} className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b-2 border-l-2" />
      <span style={{ borderColor: a }} className="absolute right-0 bottom-0 h-2.5 w-2.5 border-r-2 border-b-2" />
      LOCKED
    </div>
  );
}

function DragReorderStub({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-40 space-y-1">
      {["01 Header", "02 Stage"].map((r, i) => (
        <div key={r} style={{ borderLeftColor: i === 0 ? a : undefined }} className="rounded border border-l-2 border-border-strong bg-surface px-2.5 py-1 font-mono text-[9px] text-foreground">⋮⋮ {r}</div>
      ))}
    </div>
  );
}

function ParallaxLayerCard({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="relative h-20 w-40 rounded-lg border border-border-strong bg-stage">
      <span style={{ backgroundColor: `${a}30` }} className="absolute inset-3 rounded-md border border-border-strong" />
      <span className="absolute inset-0 flex items-center justify-center font-mono text-[9px] text-foreground">Depth Z</span>
    </div>
  );
}

function TiltImageStack({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#fb7185");
  return (
    <div className="relative h-20 w-36">
      <span style={{ transform: "rotate(-6deg)", backgroundColor: `${a}25` }} className="absolute inset-2 rounded-md border border-border-strong" />
      <span style={{ transform: "rotate(4deg)" }} className="absolute inset-2 flex items-center justify-center rounded-md border border-border-strong bg-surface font-mono text-[9px] text-foreground">Stack</span>
    </div>
  );
}

function PeelCornerSticker({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#e3b261");
  return (
    <div style={{ backgroundColor: `${a}22`, borderColor: a }} className="relative flex h-16 w-28 items-center justify-center rounded-md border font-mono text-[10px] text-foreground">
      STICKER
      <span style={{ backgroundColor: a }} className="absolute right-0 bottom-0 h-3 w-3 rounded-tl-md" />
    </div>
  );
}

function StampInkConfirm({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div style={{ borderColor: a, color: a, transform: "rotate(-6deg)" }} className="rounded border-2 border-dashed px-3 py-1 font-mono text-xs font-black uppercase">
      Approved
    </div>
  );
}

export const REACTBITS_MOTION_PREVIEWS: PreviewMap = {
  "rb-smooth-cursor-trail": SmoothCursorTrail,
  "rb-magnetic-pill-cluster": MagneticPillCluster,
  "rb-click-spark-burst": ClickSparkBurst,
  "rb-cool-pop-trigger": CoolPopTrigger,
  "rb-scratch-foil-reveal": ScratchFoilReveal,
  "rb-lens-magnifier-zoom": LensMagnifierZoom,
  "rb-pixel-image-mosaic": PixelImageMosaic,
  "rb-auto-height-box": AutoHeightBox,
  "rb-metallic-swirl-emblem": MetallicSwirlEmblem,
  "rb-glass-liquid-lens": GlassLiquidLens,
  "rb-ribbon-wave-banner": RibbonWaveBanner,
  "rb-confetti-cannon-btn": ConfettiCannonBtn,
  "rb-elastic-pull-rope": ElasticPullRope,
  "rb-gravity-ball-drop": GravityBallDrop,
  "rb-orbit-icon-cloud": OrbitIconCloud,
  "rb-bubble-menu-radial": BubbleMenuRadial,
  "rb-card-nav-expand": CardNavExpand,
  "rb-line-sidebar-prox": LineSidebarProx,
  "rb-morphing-dock-bar": MorphingDockBar,
  "rb-github-stars-chip": GitHubStarsChip,
  "rb-theme-ripple-btn": ThemeRippleBtn,
  "rb-liquid-fill-cta": LiquidFillCTA,
  "rb-copy-check-morph": CopyCheckMorph,
  "rb-flip-two-face-btn": FlipTwoFaceBtn,
  "rb-corner-bracket-aim": CornerBracketAim,
  "rb-drag-reorder-stub": DragReorderStub,
  "rb-parallax-layer-card": ParallaxLayerCard,
  "rb-tilt-image-stack": TiltImageStack,
  "rb-peel-corner-sticker": PeelCornerSticker,
  "rb-stamp-ink-confirm": StampInkConfirm,
};
