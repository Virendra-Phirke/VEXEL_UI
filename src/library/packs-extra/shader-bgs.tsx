"use client";

import type { ComponentPreviewProps } from "@/library/types";
import { nextAccent, nextSecondary, type PreviewMap } from "@/library/packs-next/next-shared";

function BeamCollisionSky({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  const b = nextSecondary(config, "#34d399");
  return (
    <div className="relative h-full w-full overflow-hidden bg-stage">
      {[12, 28, 48, 66, 84].map((x, i) => (
        <span
          key={x}
          style={{
            left: `${x}%`,
            background: `linear-gradient(180deg, transparent, ${i % 2 ? b : a})`,
            animation: `vx-extra-rain ${2000 + i * 380}ms linear ${i * 240}ms infinite`,
          }}
          className="vx-next-anim absolute top-0 h-20 w-[2px] rounded-full"
        />
      ))}
      <span style={{ background: `linear-gradient(90deg, transparent, ${a}66, transparent)` }} className="absolute inset-x-0 bottom-0 h-px" />
    </div>
  );
}

function HoverBoxMatrix({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="grid h-full w-full grid-cols-10 grid-rows-5 bg-stage">
      {Array.from({ length: 50 }, (_, i) => (
        <span
          key={i}
          style={{ ["--box-a" as string]: `${a}44` }}
          className="border border-border/40 transition-colors duration-200 hover:bg-[var(--box-a)]"
        />
      ))}
    </div>
  );
}

function RainGlassWash({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="relative h-full w-full overflow-hidden bg-stage">
      <div style={{ background: `radial-gradient(circle at 50% 30%, ${a}28, transparent 70%)` }} className="absolute inset-0" />
      {[8, 19, 31, 44, 57, 71, 83, 93].map((x, i) => (
        <span
          key={x}
          style={{
            left: `${x}%`,
            background: `linear-gradient(180deg, transparent, ${a}aa)`,
            animation: `vx-extra-rain ${1700 + (i % 4) * 420}ms ease-in ${i * 190}ms infinite`,
          }}
          className="vx-next-anim absolute top-0 h-14 w-[1.5px] rounded-full"
        />
      ))}
    </div>
  );
}

function LiquidMetalFlow({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  const b = nextSecondary(config, "#c4a7ff");
  return (
    <div style={{ background: `linear-gradient(135deg, var(--stage), ${a}30, var(--surface-elevated), ${b}35, var(--stage))` }} className="relative h-full w-full overflow-hidden">
      <span style={{ background: `conic-gradient(from 40deg, ${a}40, transparent, ${b}40, transparent)`, animation: "vx-next-orbit-slow 9000ms linear infinite" }} className="vx-next-anim absolute top-1/2 left-1/2 h-[180%] w-[180%] -translate-x-1/2 -translate-y-1/2 blur-2xl" />
    </div>
  );
}

function HeatmapGradientField({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#f59e0b");
  const b = nextSecondary(config, "#f06464");
  return (
    <div className="relative h-full w-full overflow-hidden bg-stage">
      <span style={{ background: `radial-gradient(circle, ${a}55, transparent 65%)`, animation: "vx-extra-drift 6500ms ease-in-out infinite" }} className="vx-next-anim absolute -top-10 left-1/4 h-72 w-72 rounded-full blur-3xl" />
      <span style={{ background: `radial-gradient(circle, ${b}4a, transparent 65%)`, animation: "vx-extra-drift 7500ms ease-in-out infinite reverse" }} className="vx-next-anim absolute right-1/4 -bottom-10 h-72 w-72 rounded-full blur-3xl" />
    </div>
  );
}

function HalftoneWaveScreen({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div
      style={{
        backgroundImage: `radial-gradient(${a}77 2px, transparent 2px)`,
        backgroundSize: "16px 16px",
        maskImage: "radial-gradient(circle at 50% 50%, black 25%, transparent 90%)",
      }}
      className="h-full w-full bg-stage"
    />
  );
}

function DrapeSilkFold({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  const b = nextSecondary(config, "#60a5fa");
  return (
    <div
      style={{
        background: `repeating-linear-gradient(102deg, var(--stage) 0px, ${a}28 48px, var(--surface) 96px, ${b}22 144px)`,
      }}
      className="h-full w-full"
    />
  );
}

function FractalDotGrid({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div
      style={{
        backgroundImage: `radial-gradient(${a}66 1px, transparent 1px), radial-gradient(${a}33 1.5px, transparent 1.5px)`,
        backgroundSize: "18px 18px, 36px 36px",
        backgroundPosition: "0 0, 9px 9px",
      }}
      className="h-full w-full bg-stage"
    />
  );
}

function GridBeamCross({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div
      style={{
        backgroundImage: `linear-gradient(to right, ${a}1c 1px, transparent 1px), linear-gradient(to bottom, ${a}1c 1px, transparent 1px)`,
        backgroundSize: "48px 48px",
      }}
      className="relative h-full w-full overflow-hidden bg-stage"
    >
      <span style={{ background: `linear-gradient(90deg, transparent, ${a}, transparent)`, animation: "vx-next-beam-flow 3000ms linear infinite" }} className="vx-next-anim absolute top-1/3 left-0 h-[1.5px] w-48" />
      <span style={{ background: `linear-gradient(90deg, transparent, ${a}, transparent)`, animation: "vx-next-beam-flow 4000ms linear 1000ms infinite" }} className="vx-next-anim absolute top-2/3 left-0 h-[1.5px] w-48" />
    </div>
  );
}

function EdgeFogBlur({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div style={{ background: `radial-gradient(ellipse at 50% 50%, var(--stage) 30%, ${a}28 100%)` }} className="relative h-full w-full">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-surface via-surface/60 to-transparent" />
    </div>
  );
}

function SpotlightConeBg({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#e3b261");
  return (
    <div className="relative h-full w-full overflow-hidden bg-stage">
      <span
        style={{
          background: `conic-gradient(from 155deg at 50% -10%, transparent 0deg, ${a}44 25deg, transparent 50deg)`,
        }}
        className="absolute inset-0"
      />
    </div>
  );
}

function NorthernCurtainBg({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  const b = nextSecondary(config, "#8fa2ff");
  return (
    <div className="relative h-full w-full overflow-hidden bg-stage">
      <span style={{ background: `linear-gradient(90deg, transparent, ${a}42, ${b}42, transparent)`, animation: "vx-extra-drift 6000ms ease-in-out infinite" }} className="vx-next-anim absolute inset-x-[-20%] top-6 h-40 blur-3xl" />
      <span style={{ background: `linear-gradient(90deg, transparent, ${b}38, ${a}30, transparent)`, animation: "vx-extra-drift 7500ms ease-in-out infinite reverse" }} className="vx-next-anim absolute inset-x-[-20%] bottom-6 h-36 blur-3xl" />
    </div>
  );
}

function CausticPoolBg({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#2dd4bf");
  return (
    <div className="relative h-full w-full overflow-hidden bg-stage">
      <span style={{ background: `radial-gradient(circle, ${a}40, transparent 60%)`, animation: "vx-extra-drift 5500ms ease-in-out infinite" }} className="vx-next-anim absolute top-1/4 left-1/4 h-56 w-56 rounded-full blur-2xl" />
      <span style={{ background: `radial-gradient(circle, ${a}30, transparent 60%)`, animation: "vx-extra-drift 6800ms ease-in-out infinite reverse" }} className="vx-next-anim absolute right-1/4 bottom-1/4 h-64 w-64 rounded-full blur-2xl" />
    </div>
  );
}

function PaperTextureGrain({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#e3b261");
  return (
    <div style={{ backgroundImage: `radial-gradient(${a}22 0.75px, transparent 0.75px), linear-gradient(180deg, var(--surface) 0%, var(--stage) 100%)`, backgroundSize: "8px 8px, 100% 100%" }} className="h-full w-full" />
  );
}

function ChromaticHorizonBg({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#fb7185");
  const b = nextSecondary(config, "#8fa2ff");
  return (
    <div style={{ background: `linear-gradient(180deg, var(--stage) 0%, ${b}20 46%, ${a}38 50%, var(--stage) 54%, var(--stage) 100%)` }} className="h-full w-full" />
  );
}

function WavyRibbonBg({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  const b = nextSecondary(config, "#c4a7ff");
  return (
    <svg viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" fill="none" className="h-full w-full bg-stage">
      <path d="M0 160 Q200 60 400 160 T800 160" stroke={a} strokeWidth="2.5" strokeOpacity="0.55" />
      <path d="M0 190 Q200 90 400 190 T800 190" stroke={b} strokeWidth="2" strokeOpacity="0.45" />
      <path d="M0 130 Q200 230 400 130 T800 130" stroke={a} strokeWidth="1.5" strokeOpacity="0.35" />
    </svg>
  );
}

function StarburstPulseBg({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#f59e0b");
  return (
    <div className="relative h-full w-full overflow-hidden bg-stage">
      <span style={{ background: `repeating-conic-gradient(from 0deg, ${a}20 0deg 8deg, transparent 8deg 24deg)`, animation: "vx-next-orbit-slow 24000ms linear infinite" }} className="vx-next-anim absolute top-1/2 left-1/2 h-[200%] w-[200%] -translate-x-1/2 -translate-y-1/2" />
    </div>
  );
}

function ContourMeshBg({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <svg viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" fill="none" stroke={a} strokeOpacity="0.38" className="h-full w-full bg-stage">
      {[80, 140, 200, 260, 320].map((r) => (
        <ellipse key={r} cx="400" cy="160" rx={r} ry={r * 0.42} />
      ))}
    </svg>
  );
}

function NeonScanlineBg({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div style={{ backgroundImage: `repeating-linear-gradient(0deg, ${a}14 0px, ${a}14 1px, transparent 1px, transparent 8px)` }} className="relative h-full w-full overflow-hidden bg-stage">
      <span style={{ background: `linear-gradient(180deg, transparent, ${a}44, transparent)`, animation: "vx-extra-scan 3400ms linear infinite" }} className="vx-next-anim absolute inset-x-0 top-0 h-20" />
    </div>
  );
}

function IsoTilePulseBg({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div style={{ backgroundImage: `linear-gradient(30deg, ${a}22 12%, transparent 12.5%, transparent 87%, ${a}22 87.5%), linear-gradient(150deg, ${a}22 12%, transparent 12.5%, transparent 87%, ${a}22 87.5%)`, backgroundSize: "40px 70px" }} className="h-full w-full bg-stage" />
  );
}

function SplitCurtainBg({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  const b = nextSecondary(config, "#e879f9");
  return (
    <div className="flex h-full w-full bg-stage">
      <div style={{ background: `linear-gradient(180deg, ${a}30, transparent)` }} className="flex-1" />
      <div style={{ background: `linear-gradient(0deg, ${b}30, transparent)` }} className="flex-1" />
    </div>
  );
}

function DiagBeamStreaksBg({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="relative h-full w-full overflow-hidden bg-stage">
      {[10, 32, 54, 76].map((top, i) => (
        <span key={top} style={{ top: `${top}%`, background: `linear-gradient(90deg, transparent, ${a}55, transparent)`, transform: "rotate(-18deg)", animation: `vx-next-glint ${2600 + i * 500}ms linear infinite` }} className="vx-next-anim absolute left-[-10%] h-8 w-56 blur-md" />
      ))}
    </div>
  );
}

function CarbonWeaveBg({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div
      style={{
        backgroundImage: `linear-gradient(45deg, ${a}14 25%, transparent 25%), linear-gradient(-45deg, ${a}14 25%, transparent 25%), linear-gradient(45deg, transparent 75%, ${a}14 75%), linear-gradient(-45deg, transparent 75%, ${a}14 75%)`,
        backgroundSize: "16px 16px",
        backgroundPosition: "0 0, 0 8px, 8px -8px, -8px 0px",
      }}
      className="h-full w-full bg-stage"
    />
  );
}

function DotRippleWaveBg({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-stage">
      <div style={{ backgroundImage: `radial-gradient(${a}66 1.5px, transparent 1.5px)`, backgroundSize: "20px 20px" }} className="absolute inset-0" />
      {[0, 1, 2].map((i) => (
        <span key={i} style={{ borderColor: a, animation: `vx-next-ripple-ring 2800ms ease-out ${i * 900}ms infinite` }} className="vx-next-anim absolute h-28 w-28 rounded-full border" />
      ))}
    </div>
  );
}

function FloatingEmberBg({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#ea6a47");
  return (
    <div className="relative h-full w-full overflow-hidden bg-stage">
      {[12, 24, 38, 52, 66, 78, 90].map((x, i) => (
        <span key={x} style={{ left: `${x}%`, bottom: "0", backgroundColor: a, animation: `vx-next-bubble ${2600 + i * 350}ms ease-out ${i * 250}ms infinite` }} className="vx-next-anim absolute h-2 w-2 rounded-full opacity-70" />
      ))}
    </div>
  );
}

function BokehDepthFieldBg({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#f472b6");
  const b = nextSecondary(config, "#60a5fa");
  const orbs = [
    { top: "8%", left: "10%", size: "h-40 w-40", color: a, opacity: 0.34, blur: "blur-2xl", dur: "7200ms", rev: false },
    { top: "54%", left: "68%", size: "h-48 w-48", color: b, opacity: 0.36, blur: "blur-3xl", dur: "8400ms", rev: true },
    { top: "30%", left: "40%", size: "h-32 w-32", color: a, opacity: 0.38, blur: "blur-xl", dur: "6400ms", rev: false },
    { top: "14%", left: "66%", size: "h-24 w-24", color: b, opacity: 0.32, blur: "blur-xl", dur: "5800ms", rev: true },
    { top: "62%", left: "22%", size: "h-28 w-28", color: b, opacity: 0.28, blur: "blur-2xl", dur: "7800ms", rev: false },
    { top: "42%", left: "54%", size: "h-16 w-16", color: a, opacity: 0.42, blur: "blur-md", dur: "5200ms", rev: true },
  ];
  return (
    <div className="relative h-full w-full overflow-hidden bg-stage">
      {orbs.map((orb, i) => (
        <span
          key={i}
          style={{
            top: orb.top,
            left: orb.left,
            opacity: orb.opacity,
            background: `radial-gradient(circle, ${orb.color} 0%, ${orb.color}55 45%, transparent 72%)`,
            animation: `vx-extra-drift ${orb.dur} ease-in-out infinite${orb.rev ? " reverse" : ""}`,
          }}
          className={`vx-next-anim absolute rounded-full ${orb.size} ${orb.blur}`}
        />
      ))}
    </div>
  );
}

function PlasmaDriftBg({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  const b = nextSecondary(config, "#34d399");
  return (
    <div className="relative h-full w-full overflow-hidden bg-stage">
      <span style={{ background: `radial-gradient(circle, ${a}44, ${b}28, transparent 70%)`, animation: "vx-extra-drift 7000ms ease-in-out infinite" }} className="vx-next-anim absolute inset-[-15%] blur-2xl" />
    </div>
  );
}

function BlueprintFineBg({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <div
      style={{
        backgroundImage: `linear-gradient(${a}28 1px, transparent 1px), linear-gradient(90deg, ${a}28 1px, transparent 1px), linear-gradient(${a}14 1px, transparent 1px), linear-gradient(90deg, ${a}14 1px, transparent 1px)`,
        backgroundSize: "64px 64px, 64px 64px, 16px 16px, 16px 16px",
      }}
      className="h-full w-full bg-stage"
    />
  );
}

function HorizonGlowArchBg({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#e3b261");
  return (
    <div className="relative h-full w-full overflow-hidden bg-stage">
      <span style={{ borderColor: `${a}66`, boxShadow: `0 0 60px ${a}33` }} className="absolute top-[58%] left-1/2 h-[420px] w-[140%] -translate-x-1/2 rounded-full border-t-2" />
    </div>
  );
}

function SunburstHaloBg({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#e3b261");
  return (
    <div style={{ background: `radial-gradient(circle at 50% 100%, ${a}42 0%, ${a}14 36%, var(--stage) 72%)` }} className="h-full w-full" />
  );
}

export const SHADER_BG_PREVIEWS: PreviewMap = {
  "sb-beam-collision-sky": BeamCollisionSky,
  "sb-hover-box-matrix": HoverBoxMatrix,
  "sb-rain-glass-wash": RainGlassWash,
  "sb-liquid-metal-flow": LiquidMetalFlow,
  "sb-heatmap-gradient": HeatmapGradientField,
  "sb-halftone-wave": HalftoneWaveScreen,
  "sb-drape-silk-fold": DrapeSilkFold,
  "sb-fractal-dot-grid": FractalDotGrid,
  "sb-grid-beam-cross": GridBeamCross,
  "sb-edge-fog-blur": EdgeFogBlur,
  "sb-spotlight-cone": SpotlightConeBg,
  "sb-northern-curtain": NorthernCurtainBg,
  "sb-caustic-pool": CausticPoolBg,
  "sb-paper-texture": PaperTextureGrain,
  "sb-chromatic-horizon": ChromaticHorizonBg,
  "sb-wavy-ribbon": WavyRibbonBg,
  "sb-starburst-pulse": StarburstPulseBg,
  "sb-contour-mesh": ContourMeshBg,
  "sb-neon-scanline": NeonScanlineBg,
  "sb-iso-tile-pulse": IsoTilePulseBg,
  "sb-split-curtain": SplitCurtainBg,
  "sb-diag-beam-streaks": DiagBeamStreaksBg,
  "sb-carbon-weave": CarbonWeaveBg,
  "sb-dot-ripple-wave": DotRippleWaveBg,
  "sb-floating-ember": FloatingEmberBg,
  "sb-bokeh-depth": BokehDepthFieldBg,
  "sb-plasma-drift": PlasmaDriftBg,
  "sb-blueprint-fine": BlueprintFineBg,
  "sb-horizon-glow-arch": HorizonGlowArchBg,
  "sb-sunburst-halo": SunburstHaloBg,
};
