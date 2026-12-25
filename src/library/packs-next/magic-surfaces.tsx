"use client";

import type { ComponentPreviewProps } from "@/library/types";
import { nextAccent, nextDur, nextSecondary, type PreviewMap } from "@/library/packs-next/next-shared";

function FlickerGridSurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="grid h-24 w-44 grid-cols-6 gap-1.5 rounded-md border border-border-strong bg-stage p-2.5">
      {Array.from({ length: 18 }, (_, i) => (
        <span
          key={i}
          style={{
            backgroundColor: a,
            animation: `vx-next-flicker ${1200 + (i % 5) * 320}ms ease-in-out ${(i % 6) * 180}ms infinite`,
          }}
          className="vx-next-anim rounded-xs"
        />
      ))}
    </div>
  );
}

function DotMatrixSurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div style={{ backgroundImage: `radial-gradient(${a}66 1.5px, transparent 1.5px)`, backgroundSize: "12px 12px" }} className="flex h-24 w-44 items-center justify-center rounded-md border border-border-strong bg-stage">
      <span className="rounded bg-surface/85 px-2 py-0.5 font-mono text-[9px] text-foreground">DOT MATRIX</span>
    </div>
  );
}

function HexFieldSurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="flex h-24 w-44 items-center justify-center overflow-hidden rounded-md border border-border-strong bg-stage">
      <svg viewBox="0 0 180 96" className="h-full w-full" fill="none" stroke={a} strokeOpacity={0.55}>
        {[0, 36, 72, 108, 144].map((x) => (
          <polygon key={x} points={`${x + 18},14 ${x + 34},24 ${x + 34},42 ${x + 18},52 ${x + 2},42 ${x + 2},24`} />
        ))}
        {[18, 54, 90, 126].map((x) => (
          <polygon key={x} points={`${x + 18},44 ${x + 34},54 ${x + 34},72 ${x + 18},82 ${x + 2},72 ${x + 2},54`} />
        ))}
      </svg>
    </div>
  );
}

function BayerDitherSurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <div
      style={{
        backgroundImage: `radial-gradient(${a} 22%, transparent 23%), radial-gradient(${a} 12%, transparent 13%)`,
        backgroundSize: "10px 10px",
        backgroundPosition: "0 0, 5px 5px",
      }}
      className="h-24 w-44 rounded-md border border-border-strong bg-stage opacity-80"
    />
  );
}

function RetroGridSurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#e879f9");
  return (
    <div className="relative h-24 w-44 overflow-hidden rounded-md border border-border-strong bg-stage">
      <div
        style={{
          backgroundImage: `linear-gradient(to right, ${a}55 1px, transparent 1px), linear-gradient(to bottom, ${a}55 1px, transparent 1px)`,
          backgroundSize: "18px 18px",
          transform: "perspective(120px) rotateX(55deg) scale(1.6)",
          transformOrigin: "center bottom",
        }}
        className="absolute inset-0"
      />
    </div>
  );
}

function MeteorSkySurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  const dur = nextDur(config, 2200);
  return (
    <div className="relative h-24 w-44 overflow-hidden rounded-md border border-border-strong bg-stage">
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          style={{
            top: `${10 + i * 16}px`,
            left: `${40 + i * 32}px`,
            background: `linear-gradient(90deg, ${a}, transparent)`,
            animation: `vx-next-meteor ${dur + i * 400}ms linear ${i * 350}ms infinite`,
          }}
          className="vx-next-anim absolute h-[1.5px] w-14 rounded-full"
        />
      ))}
    </div>
  );
}

function OrbitRingsSurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  const b = nextSecondary(config, "#8fa2ff");
  return (
    <div className="relative flex h-24 w-44 items-center justify-center overflow-hidden rounded-md border border-border-strong bg-stage">
      <span className="h-12 w-12 rounded-full border border-border-strong" />
      <span className="absolute h-20 w-20 rounded-full border border-border" />
      <span style={{ animation: "vx-next-orbit-slow 3400ms linear infinite" }} className="vx-next-anim absolute h-12 w-12">
        <span style={{ backgroundColor: a }} className="block h-2 w-2 -translate-x-1 rounded-full" />
      </span>
      <span style={{ animation: "vx-next-orbit-slow 5200ms linear infinite reverse" }} className="vx-next-anim absolute h-20 w-20">
        <span style={{ backgroundColor: b }} className="block h-2 w-2 rounded-full" />
      </span>
    </div>
  );
}

function RippleRingsSurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="relative flex h-24 w-44 items-center justify-center overflow-hidden rounded-md border border-border-strong bg-stage">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          style={{
            borderColor: a,
            animation: `vx-next-ripple-ring 2400ms ease-out ${i * 750}ms infinite`,
          }}
          className="vx-next-anim absolute h-12 w-12 rounded-full border"
        />
      ))}
      <span style={{ backgroundColor: a }} className="h-2.5 w-2.5 rounded-full" />
    </div>
  );
}

function GravityStarsSurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#e3b261");
  const pts = [[12, 20], [38, 12], [66, 36], [110, 18], [148, 42], [90, 62], [28, 70], [160, 74]];
  return (
    <svg viewBox="0 0 180 96" className="h-24 w-44 rounded-md border border-border-strong bg-stage">
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 2 ? 1.8 : 2.6} fill={a} style={{ animation: `vx-next-flicker ${1600 + i * 210}ms ease-in-out infinite` }} className="vx-next-anim" />
      ))}
    </svg>
  );
}

function VortexStarsSurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="relative flex h-24 w-44 items-center justify-center overflow-hidden rounded-md border border-border-strong bg-stage">
      {[18, 30, 44, 60].map((s, i) => (
        <span
          key={s}
          style={{
            width: `${s}px`,
            height: `${s}px`,
            borderColor: a,
            opacity: 0.25 + i * 0.16,
            borderStyle: "dashed",
            animation: `vx-next-orbit-slow ${2400 + i * 900}ms linear infinite ${i % 2 ? "reverse" : "normal"}`,
          }}
          className="vx-next-anim absolute rounded-full border"
        />
      ))}
    </div>
  );
}

function TopoLinesSurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#52c48c");
  return (
    <svg viewBox="0 0 180 96" fill="none" stroke={a} strokeOpacity={0.6} className="h-24 w-44 rounded-md border border-border-strong bg-stage">
      <ellipse cx="90" cy="48" rx="74" ry="38" />
      <ellipse cx="90" cy="48" rx="56" ry="28" />
      <ellipse cx="90" cy="48" rx="38" ry="18" />
      <ellipse cx="90" cy="48" rx="18" ry="8" />
    </svg>
  );
}

function FireworksBurstSurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#fb7185");
  return (
    <div className="relative flex h-24 w-44 items-center justify-center overflow-hidden rounded-md border border-border-strong bg-stage">
      {Array.from({ length: 8 }, (_, i) => (
        <span
          key={i}
          style={{
            transform: `rotate(${i * 45}deg) translateY(-18px)`,
            backgroundColor: a,
            animation: "vx-next-warp 1600ms ease-out infinite",
          }}
          className="vx-next-anim absolute h-3 w-1 rounded-full"
        />
      ))}
    </div>
  );
}

function BubbleRiseSurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="relative h-24 w-44 overflow-hidden rounded-md border border-border-strong bg-stage">
      {[20, 48, 86, 120, 150].map((x, i) => (
        <span
          key={x}
          style={{
            left: `${x}px`,
            bottom: "4px",
            width: `${8 + (i % 3) * 4}px`,
            height: `${8 + (i % 3) * 4}px`,
            borderColor: a,
            animation: `vx-next-bubble ${2200 + i * 380}ms ease-in ${i * 280}ms infinite`,
          }}
          className="vx-next-anim absolute rounded-full border"
        />
      ))}
    </div>
  );
}

function GlyphRainSurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  const cols = ["01", "A9", "FX", "7C", "2E", "B4"];
  return (
    <div className="grid h-24 w-44 grid-cols-6 place-items-center overflow-hidden rounded-md border border-border-strong bg-stage font-mono text-[10px]">
      {cols.map((c, i) => (
        <span key={c} style={{ color: a, animation: `vx-next-flicker ${900 + i * 260}ms ease-in-out ${i * 150}ms infinite` }} className="vx-next-anim">
          {c}
        </span>
      ))}
    </div>
  );
}

function LightBeamsSurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="relative flex h-24 w-44 flex-col justify-evenly overflow-hidden rounded-md border border-border-strong bg-stage px-2">
      {[0, 1, 2].map((i) => (
        <span key={i} className="relative block h-px w-full bg-border">
          <span style={{ background: `linear-gradient(90deg, transparent, ${a}, transparent)`, animation: `vx-next-beam-flow ${1600 + i * 400}ms linear infinite` }} className="vx-next-anim absolute inset-y-0 left-0 w-16" />
        </span>
      ))}
    </div>
  );
}

function WarpSpeedSurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#f59e0b");
  return (
    <div className="relative flex h-24 w-44 items-center justify-center overflow-hidden rounded-md border border-border-strong bg-stage">
      {[0, 30, 60, 120, 150, 210, 240, 300, 330].map((deg, i) => (
        <span
          key={deg}
          style={{
            transform: `rotate(${deg}deg) translateX(26px)`,
            backgroundColor: a,
            animation: `vx-next-warp ${1400 + (i % 3) * 300}ms ease-in ${i * 120}ms infinite`,
          }}
          className="vx-next-anim absolute h-[1.5px] w-7"
        />
      ))}
    </div>
  );
}

function CrossGridVignette({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="relative flex h-24 w-44 items-center justify-center rounded-md border border-border-strong bg-stage">
      <div style={{ backgroundImage: `linear-gradient(${a}30 1px, transparent 1px), linear-gradient(90deg, ${a}30 1px, transparent 1px)`, backgroundSize: "16px 16px" }} className="absolute inset-0 [mask-image:radial-gradient(circle,black,transparent_80%)]" />
      <span className="relative font-mono text-[9px] text-foreground">MASK</span>
    </div>
  );
}

function DiagonalHatchSurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#e3b261");
  return (
    <div style={{ backgroundImage: `repeating-linear-gradient(-45deg, ${a}28 0px, ${a}28 2px, transparent 2px, transparent 10px)` }} className="h-24 w-44 rounded-md border border-border-strong bg-stage" />
  );
}

function PolarWaveMesh({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#2dd4bf");
  return (
    <svg viewBox="0 0 180 96" fill="none" stroke={a} strokeOpacity={0.6} className="h-24 w-44 rounded-md border border-border-strong bg-stage">
      <path d="M0 48 Q45 14 90 48 T180 48" />
      <path d="M0 58 Q45 24 90 58 T180 58" opacity="0.7" />
      <path d="M0 38 Q45 4 90 38 T180 38" opacity="0.5" />
    </svg>
  );
}

function CircuitTraceSurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <svg viewBox="0 0 180 96" fill="none" stroke={a} strokeWidth={1.4} className="h-24 w-44 rounded-md border border-border-strong bg-stage">
      <path d="M10 24 H60 L76 40 H120" />
      <path d="M10 70 H88 L104 54 H168" />
      <circle cx="120" cy="40" r="3" fill={a} />
      <circle cx="10" cy="24" r="3" fill={a} />
      <circle cx="168" cy="54" r="3" fill={a} />
    </svg>
  );
}

function SoftMeshBlobSurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  const b = nextSecondary(config, "#c4a7ff");
  return (
    <div className="relative h-24 w-44 overflow-hidden rounded-md border border-border-strong bg-stage">
      <span style={{ background: a, animation: "vx-next-aurora 5000ms ease-in-out infinite" }} className="vx-next-anim absolute top-2 left-6 h-16 w-16 rounded-full opacity-45 blur-xl" />
      <span style={{ background: b, animation: "vx-next-aurora 6000ms ease-in-out infinite reverse" }} className="vx-next-anim absolute right-4 bottom-2 h-16 w-16 rounded-full opacity-45 blur-xl" />
    </div>
  );
}

function StarburstRaysSurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#f59e0b");
  return (
    <div style={{ background: `repeating-conic-gradient(from 0deg, ${a}26 0deg 12deg, transparent 12deg 24deg)` }} className="h-24 w-44 rounded-md border border-border-strong bg-stage" />
  );
}

function GrainPlateSurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div style={{ background: `radial-gradient(circle at 20% 20%, ${a}33, transparent 55%), radial-gradient(circle at 80% 80%, ${a}22, transparent 55%)` }} className="flex h-24 w-44 items-center justify-center rounded-md border border-border-strong bg-stage">
      <span className="font-mono text-[9px] tracking-[0.2em] text-muted-foreground uppercase">NOISE PLATE</span>
    </div>
  );
}

function HorizonPlaneSurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#fb7185");
  return (
    <div style={{ background: `linear-gradient(180deg, var(--stage) 0%, var(--stage) 48%, ${a}38 50%, var(--stage) 100%)` }} className="relative h-24 w-44 rounded-md border border-border-strong">
      <span style={{ backgroundColor: a }} className="absolute top-1/2 right-0 left-0 h-px opacity-80" />
    </div>
  );
}

function PrismCausticSurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  const b = nextSecondary(config, "#c4a7ff");
  return (
    <div style={{ background: `linear-gradient(135deg, ${a}33, transparent 45%, ${b}33)` }} className="h-24 w-44 rounded-md border border-border-strong bg-stage" />
  );
}

function DottedWorldSurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <svg viewBox="0 0 180 96" className="h-24 w-44 rounded-md border border-border-strong bg-stage">
      {[[36, 30], [46, 32], [42, 42], [52, 54], [86, 26], [94, 30], [98, 42], [102, 58], [130, 34], [140, 38], [146, 62]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3} fill={a} opacity={0.75} />
      ))}
    </svg>
  );
}

function RadarRingsSurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#52c48c");
  return (
    <div className="relative flex h-24 w-44 items-center justify-center overflow-hidden rounded-md border border-border-strong bg-stage">
      <span style={{ borderColor: `${a}44` }} className="h-20 w-20 rounded-full border" />
      <span style={{ borderColor: `${a}66` }} className="absolute h-12 w-12 rounded-full border" />
      <span style={{ background: `conic-gradient(from 0deg, ${a}55 0deg 50deg, transparent 50deg)`, animation: "vx-next-orbit-slow 2800ms linear infinite" }} className="vx-next-anim absolute h-20 w-20 rounded-full" />
    </div>
  );
}

function IsoCubePatternSurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <svg viewBox="0 0 180 96" fill="none" stroke={a} strokeOpacity={0.55} className="h-24 w-44 rounded-md border border-border-strong bg-stage">
      {[36, 90, 144].map((x) => (
        <g key={x}>
          <polygon points={`${x},24 ${x + 22},36 ${x},48 ${x - 22},36`} />
          <path d={`M${x - 22} 36 V60 L${x} 72 L${x + 22} 60 V36`} />
          <line x1={x} y1={48} x2={x} y2={72} />
        </g>
      ))}
    </svg>
  );
}

function PixelShimmerSurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#e879f9");
  return (
    <div className="grid h-24 w-44 grid-cols-8 gap-0.5 rounded-md border border-border-strong bg-stage p-2">
      {Array.from({ length: 32 }, (_, i) => (
        <span key={i} style={{ backgroundColor: a, opacity: 0.1 + ((i * 7) % 8) * 0.09 }} className="rounded-[1px]" />
      ))}
    </div>
  );
}

function GlassRefractionSurface({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="relative flex h-24 w-44 items-center justify-center overflow-hidden rounded-md border border-border-strong bg-stage">
      <span style={{ backgroundColor: a }} className="h-12 w-24 rounded-full opacity-35 blur-lg" />
      <div className="absolute inset-3 rounded border border-foreground/15 bg-surface/40 backdrop-blur-sm" />
    </div>
  );
}

export const MAGIC_SURFACE_PREVIEWS: PreviewMap = {
  "magic-flicker-grid": FlickerGridSurface,
  "magic-dot-matrix-bg": DotMatrixSurface,
  "magic-hex-field-bg": HexFieldSurface,
  "magic-bayer-dither-bg": BayerDitherSurface,
  "magic-retro-grid-bg": RetroGridSurface,
  "magic-meteor-sky-bg": MeteorSkySurface,
  "magic-orbit-rings-bg": OrbitRingsSurface,
  "magic-ripple-rings-bg": RippleRingsSurface,
  "magic-gravity-stars-bg": GravityStarsSurface,
  "magic-vortex-stars-bg": VortexStarsSurface,
  "magic-topo-lines-bg": TopoLinesSurface,
  "magic-fireworks-burst-bg": FireworksBurstSurface,
  "magic-bubble-rise-bg": BubbleRiseSurface,
  "magic-glyph-rain-bg": GlyphRainSurface,
  "magic-light-beams-bg": LightBeamsSurface,
  "magic-warp-speed-bg": WarpSpeedSurface,
  "magic-cross-vignette-bg": CrossGridVignette,
  "magic-diagonal-hatch-bg": DiagonalHatchSurface,
  "magic-polar-wave-bg": PolarWaveMesh,
  "magic-circuit-trace-bg": CircuitTraceSurface,
  "magic-soft-mesh-blob-bg": SoftMeshBlobSurface,
  "magic-starburst-rays-bg": StarburstRaysSurface,
  "magic-grain-plate-bg": GrainPlateSurface,
  "magic-horizon-plane-bg": HorizonPlaneSurface,
  "magic-prism-caustic-bg": PrismCausticSurface,
  "magic-dotted-world-bg": DottedWorldSurface,
  "magic-radar-rings-bg": RadarRingsSurface,
  "magic-iso-cube-pattern-bg": IsoCubePatternSurface,
  "magic-pixel-shimmer-bg": PixelShimmerSurface,
  "magic-glass-refraction-bg": GlassRefractionSurface,
};
