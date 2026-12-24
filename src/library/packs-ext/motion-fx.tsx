"use client";

import { useState, type ComponentType } from "react";
import type { ComponentPreviewProps } from "@/library/types";
import { readStr } from "@/library/packs/shared";

function FxMagneticBorder({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div style={{ borderColor: accent }} className="relative overflow-hidden rounded-md border bg-stage px-5 py-2.5 font-mono text-[10px] text-foreground">
      <span style={{ background: `linear-gradient(90deg,transparent,${accent}44,transparent)`, animation: "fx-beam-travel 2.4s linear infinite" }} className="pointer-events-none absolute inset-0 w-1/2" />
      <span className="relative">MAGNETIC</span>
    </div>
  );
}

function FxKineticSkew({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <span style={{ color: accent, animation: "fx-skew-wave 2.6s ease-in-out infinite" }} className="inline-block font-serif text-xl italic">
      Velocity
    </span>
  );
}

function FxWaveTextRipple({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex gap-0.5 font-mono text-sm font-bold text-foreground">
      {"RIPPLE".split("").map((ch, i) => (
        <span key={i} style={{ color: i % 2 === 0 ? accent : "var(--foreground)", animation: `fx-dot-bounce 1.4s ease-in-out ${i * 110}ms infinite` }}>{ch}</span>
      ))}
    </div>
  );
}

function FxFlipClockDigit({ config }: ComponentPreviewProps) {
  const [n, setN] = useState(7);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setN((v) => (v + 1) % 10)} className="relative flex h-12 w-10 items-center justify-center overflow-hidden rounded-md border border-border-strong bg-stage font-mono text-xl font-semibold text-foreground tabular-nums">
      <span style={{ color: accent }}>{n}</span>
      <span className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-surface/90" />
    </button>
  );
}

function FxConicPrism({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="relative h-12 w-12 overflow-hidden rounded-full border border-border-strong">
      <span style={{ background: `conic-gradient(${accent}, #34d399, #e0ad52, ${accent})`, animation: "fx-spin 4s linear infinite" }} className="block h-full w-full" />
      <span className="absolute inset-2 rounded-full bg-stage" />
    </div>
  );
}

function FxOrbitalHalo({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-border-strong">
      <span style={{ backgroundColor: accent }} className="h-2.5 w-2.5 rounded-full" />
      <span style={{ backgroundColor: accent, animation: "fx-orbit 2.8s linear infinite" }} className="absolute h-2 w-2 rounded-full" />
    </div>
  );
}

function FxSonarCross({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#34d399");
  return (
    <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-border-strong bg-stage">
      <span className="absolute inset-x-0 h-px bg-border" />
      <span className="absolute inset-y-0 w-px bg-border" />
      <span style={{ borderColor: accent, animation: "fx-pulse-ring 2s ease-out infinite" }} className="absolute h-6 w-6 rounded-full border" />
    </div>
  );
}

function FxScanLaser({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#f06464");
  return (
    <div className="relative flex h-14 w-32 items-center justify-center overflow-hidden rounded border border-border-strong bg-stage">
      <span className="font-mono text-[8px] text-muted-foreground">SCANNING</span>
      <span style={{ backgroundColor: accent, animation: "fx-scan-y 1.8s ease-in-out infinite" }} className="absolute inset-x-0 h-0.5 shadow" />
    </div>
  );
}

function FxGlitchSlice({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="relative font-mono text-base font-bold tracking-wider text-foreground">
      <span>GLITCH</span>
      <span aria-hidden="true" style={{ color: accent, animation: "fx-glitch-shift 0.9s steps(2) infinite", clipPath: "inset(25% 0 40% 0)" }} className="pointer-events-none absolute inset-0 opacity-70">GLITCH</span>
    </div>
  );
}

function FxChromaticText({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <span style={{ textShadow: `-2px 0 ${accent}, 2px 0 #34d399` }} className="font-serif text-xl tracking-wide text-foreground">
      Prism
    </span>
  );
}

function FxPerspectiveCorridor({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="relative flex h-12 w-24 items-center justify-center">
      {[1, 0.72, 0.46, 0.24].map((s, i) => (
        <span key={i} style={{ borderColor: accent, transform: `scale(${s})`, opacity: 0.3 + i * 0.2 }} className="absolute h-12 w-24 border" />
      ))}
    </div>
  );
}

function FxGlassStack() {
  return (
    <div className="relative h-12 w-24">
      {[0, 1, 2].map((i) => (
        <span key={i} style={{ transform: `translate(${i * 8}px, ${-i * 4}px)` }} className="absolute top-3 left-2 h-8 w-16 rounded border border-border-strong bg-surface-elevated/80 backdrop-blur-xs" />
      ))}
    </div>
  );
}

function FxAccordionFan({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="relative flex h-12 w-24 items-center justify-center">
      {[-22, 0, 22].map((deg, i) => (
        <span key={i} style={{ transform: `rotate(${deg}deg)`, transformOrigin: "bottom center", backgroundColor: i === 1 ? accent : "var(--surface-elevated)" }} className="absolute h-10 w-6 rounded-xs border border-border-strong" />
      ))}
    </div>
  );
}

function FxPendulumSwing({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#e0ad52");
  return (
    <div className="flex h-14 flex-col items-center">
      <span className="h-1.5 w-1.5 rounded-full bg-foreground" />
      <span style={{ transformOrigin: "top center", animation: "fx-pendulum 1.9s ease-in-out infinite" }} className="flex flex-col items-center">
        <span className="h-8 w-px bg-border-strong" />
        <span style={{ backgroundColor: accent }} className="h-3.5 w-3.5 rounded-full" />
      </span>
    </div>
  );
}

function FxMetronomeBar({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="relative flex h-12 w-12 items-end justify-center border-b border-border-strong">
      <span style={{ backgroundColor: accent, transformOrigin: "bottom center", animation: "fx-pendulum 1.2s ease-in-out infinite" }} className="h-11 w-1 rounded-full" />
    </div>
  );
}

function FxBreathingGrid({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="grid grid-cols-4 gap-1.5">
      {Array.from({ length: 8 }, (_, i) => (
        <span key={i} style={{ backgroundColor: accent, animation: `fx-dot-breathe 2s ease-in-out ${i * 130}ms infinite` }} className="h-2.5 w-2.5 rounded-full" />
      ))}
    </div>
  );
}

function FxSpiralDots({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div style={{ animation: "fx-spin 5s linear infinite" }} className="relative h-12 w-12">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <span key={i} style={{ backgroundColor: accent, transform: `rotate(${i * 60}deg) translateX(${6 + i * 2.6}px)` }} className="absolute top-1/2 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full" />
      ))}
    </div>
  );
}

function FxInfinityLoop({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <svg viewBox="0 0 80 32" className="h-8 w-20" fill="none" aria-hidden="true">
      <path d="M18 16 C18 6 34 6 40 16 C46 26 62 26 62 16 C62 6 46 6 40 16 C34 26 18 26 18 16 Z" stroke="var(--border-strong)" strokeWidth="2.5" />
      <path d="M18 16 C18 6 34 6 40 16 C46 26 62 26 62 16 C62 6 46 6 40 16 C34 26 18 26 18 16 Z" stroke={accent} strokeWidth="2.5" strokeDasharray="36 120" style={{ animation: "fx-ecg-draw 2.4s linear infinite" }} />
    </svg>
  );
}

function FxDoubleHelix({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex h-12 items-center gap-2">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <span key={i} className="relative flex h-full w-2 items-center justify-center">
          <span style={{ backgroundColor: accent, animation: `fx-helix-y 1.6s ease-in-out ${i * 150}ms infinite` }} className="absolute h-2 w-2 rounded-full" />
          <span style={{ backgroundColor: "#34d399", animation: `fx-helix-y 1.6s ease-in-out ${i * 150 + 800}ms infinite` }} className="absolute h-2 w-2 rounded-full" />
        </span>
      ))}
    </div>
  );
}

function FxNewtonCradle({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex items-start gap-px border-t-2 border-border-strong pt-0">
      {[0, 1, 2, 3].map((i) => (
        <span key={i} style={{ transformOrigin: "top center", animation: i === 0 ? "fx-cradle-l 1.6s ease-in-out infinite" : i === 3 ? "fx-cradle-r 1.6s ease-in-out infinite" : undefined }} className="flex flex-col items-center">
          <span className="h-7 w-px bg-border-strong" />
          <span style={{ backgroundColor: i === 0 || i === 3 ? accent : "var(--foreground)" }} className="h-3 w-3 rounded-full" />
        </span>
      ))}
    </div>
  );
}

function FxDominoCascade({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex items-end gap-2">
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} style={{ backgroundColor: accent, transformOrigin: "bottom right", animation: `fx-domino 2s ease-in-out ${i * 160}ms infinite` }} className="h-8 w-2 rounded-xs" />
      ))}
    </div>
  );
}

function FxRippleRings({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="relative flex h-12 w-12 items-center justify-center">
      {[0, 600, 1200].map((d) => (
        <span key={d} style={{ borderColor: accent, animation: `fx-pulse-ring 1.8s ease-out ${d}ms infinite` }} className="absolute h-6 w-6 rounded-full border" />
      ))}
    </div>
  );
}

function FxMirrorEq({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex h-12 items-center gap-1">
      {[0.3, 0.7, 1, 0.6, 0.9, 0.4].map((h, i) => (
        <span key={i} style={{ backgroundColor: accent, transform: `scaleY(${h})`, animation: `fx-bar-wave 1.2s ease-in-out ${i * 100}ms infinite` }} className="h-full w-2 rounded-full" />
      ))}
    </div>
  );
}

function FxRadarBlip({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#34d399");
  return (
    <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border border-border-strong bg-stage">
      <span style={{ background: `conic-gradient(${accent}55 0deg, transparent 75deg)`, animation: "fx-radar 2.4s linear infinite" }} className="absolute inset-0" />
      <span style={{ backgroundColor: accent }} className="relative translate-x-2 -translate-y-2 h-1.5 w-1.5 rounded-full" />
    </div>
  );
}

function FxCompassSettle({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#f06464");
  return (
    <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-border-strong bg-stage">
      <span style={{ animation: "fx-pendulum 2.4s ease-in-out infinite" }} className="flex h-8 w-1 flex-col">
        <span style={{ backgroundColor: accent }} className="h-1/2 rounded-t-full" />
        <span className="h-1/2 rounded-b-full bg-foreground/50" />
      </span>
    </div>
  );
}

function FxGimbalRings({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="relative flex h-14 w-14 items-center justify-center">
      <span style={{ borderColor: accent, animation: "fx-spin 4s linear infinite" }} className="absolute h-12 w-12 rounded-full border border-dashed" />
      <span style={{ animation: "fx-swivel 2.8s ease-in-out infinite" }} className="absolute h-8 w-8 rounded-full border border-foreground/60" />
    </div>
  );
}

function FxHourglassFlip({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#e0ad52");
  return (
    <div style={{ animation: "fx-spin 4s cubic-bezier(0.77,0,0.175,1) infinite" }} className="flex flex-col items-center">
      <span style={{ borderTopColor: accent }} className="h-0 w-0 border-t-[10px] border-r-[8px] border-l-[8px] border-r-transparent border-l-transparent" />
      <span className="h-0 w-0 border-r-[8px] border-b-[10px] border-l-[8px] border-r-transparent border-b-foreground/50 border-l-transparent" />
    </div>
  );
}

function FxIrisLoader({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="h-12 w-12 overflow-hidden rounded-full border border-border-strong bg-stage">
      <span style={{ backgroundColor: accent, animation: "fx-iris-pulse 2s ease-in-out infinite" }} className="block h-full w-full" />
    </div>
  );
}

function FxPixelFade({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="grid grid-cols-4 gap-1">
      {Array.from({ length: 12 }, (_, i) => (
        <span key={i} style={{ backgroundColor: accent, animation: `fx-dot-breathe 1.6s ease-in-out ${(i % 4) * 140}ms infinite` }} className="h-2.5 w-2.5 rounded-[1px]" />
      ))}
    </div>
  );
}

function FxDiagonalBlinds({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex h-10 w-28 gap-1 -skew-x-12 overflow-hidden rounded border border-border-strong bg-stage p-1">
      {[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ backgroundColor: accent, animation: `fx-blinds-wipe 1.8s ease-in-out ${i * 120}ms infinite` }} className="h-full flex-1" />)}
    </div>
  );
}

function FxHorizontalBlinds({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex h-12 w-24 flex-col gap-1">
      {[0, 1, 2, 3].map((i) => <span key={i} style={{ backgroundColor: accent, animation: `fx-blinds-wipe 1.8s ease-in-out ${i * 150}ms infinite` }} className="flex-1 rounded-xs" />)}
    </div>
  );
}

function FxZoomBounce({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <span style={{ borderColor: accent, animation: "fx-pop 1.5s cubic-bezier(0.34,1.56,0.64,1) infinite" }} className="flex h-10 w-10 items-center justify-center rounded-md border-2 bg-stage font-mono text-[9px] text-foreground">
      POP
    </span>
  );
}

function FxElasticStretch({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <span style={{ backgroundColor: accent, animation: "fx-spark-breathe 1.6s ease-in-out infinite" }} className="h-9 w-16 rounded-full" />
  );
}

function FxSquashJump({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#e0ad52");
  return (
    <span style={{ backgroundColor: accent, animation: "fx-squash 1.3s ease-in-out infinite" }} className="h-6 w-6 rounded-full" />
  );
}

function FxSwivelHinge({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <span style={{ borderColor: accent, animation: "fx-swivel 2.4s ease-in-out infinite" }} className="flex h-10 w-16 items-center justify-center rounded border-2 bg-stage font-mono text-[9px] text-foreground">
      3D
    </span>
  );
}

function FxOrigamiFold({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex h-10 w-16">
      <span style={{ backgroundColor: accent, transform: "skewY(-10deg)" }} className="h-full flex-1 opacity-90" />
      <span style={{ backgroundColor: accent, transform: "skewY(10deg)" }} className="h-full flex-1 opacity-55" />
    </div>
  );
}

function FxRibbonUnfold({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div style={{ backgroundColor: accent }} className="relative px-4 py-1 font-mono text-[9px] font-bold text-[#0a0b0e]">
      FEATURED
    </div>
  );
}

function FxTicketTear() {
  return (
    <div className="flex items-center overflow-hidden rounded border border-dashed border-border-strong bg-stage font-mono text-[9px]">
      <span className="px-3 py-1.5 text-foreground">ADMIT ONE</span>
      <span className="border-l border-dashed border-border-strong px-2 py-1.5 text-muted-foreground">#42</span>
    </div>
  );
}

function FxStampSeal({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#f06464");
  return (
    <span style={{ borderColor: accent, color: accent }} className="-rotate-12 rounded-full border-2 border-dashed px-3 py-1 font-mono text-[9px] font-bold tracking-widest uppercase">
      Verified
    </span>
  );
}

function FxBlockCursor({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#34d399");
  return (
    <div className="inline-flex items-center gap-1 font-mono text-xs text-foreground">
      <span>vexel</span><span style={{ backgroundColor: accent, animation: "fx-caret-blink 1s step-end infinite" }} className="h-4 w-2" />
    </div>
  );
}

function FxTerminalBlink({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="rounded border border-border-strong bg-stage px-3 py-1.5 font-mono text-[10px]">
      <span style={{ color: accent }}>&gt;_</span> <span style={{ animation: "fx-caret-blink 1.1s step-end infinite" }} className="text-foreground">ready</span>
    </div>
  );
}

function FxSignalCascade({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex items-center gap-1">
      {[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ backgroundColor: accent, animation: `fx-chevron-chase 1.2s ease-in-out ${i * 120}ms infinite` }} className="h-2 w-4 rounded-full" />)}
    </div>
  );
}

function FxMorphBlob({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <span style={{ background: `linear-gradient(135deg,${accent},#34d399)`, animation: "fx-blob-morph 5s ease-in-out infinite" }} className="h-12 w-12" />
  );
}

function FxStarfieldDrift() {
  return (
    <div className="relative h-12 w-36 overflow-hidden rounded border border-border-strong bg-stage">
      <div style={{ animation: "fx-star-drift 3s linear infinite", backgroundImage: "radial-gradient(#fff 1px,transparent 1px)", backgroundSize: "16px 12px" }} className="absolute -inset-6 opacity-70" />
    </div>
  );
}

function FxCrtScanline({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#34d399");
  return (
    <div style={{ backgroundImage: "repeating-linear-gradient(0deg,color-mix(in srgb,var(--foreground) 9%,transparent) 0px,color-mix(in srgb,var(--foreground) 9%,transparent) 1px,transparent 1px,transparent 3px)" }} className="flex h-12 w-36 items-center justify-center rounded border border-border-strong bg-stage font-mono text-[9px]">
      <span style={{ color: accent }}>CRT MODE</span>
    </div>
  );
}

function FxHalftoneMask({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div style={{ backgroundImage: `radial-gradient(${accent} 1.5px, transparent 1.5px)`, backgroundSize: "7px 7px" }} className="h-12 w-32 rounded border border-border-strong bg-stage" />
  );
}

function FxIsometricCube({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div style={{ borderColor: accent, animation: "fx-cube-spin 5s linear infinite", transformStyle: "preserve-3d" }} className="h-10 w-10 border-2 bg-surface-elevated/60" />
  );
}

function FxStackedDiamonds({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="relative flex h-12 w-16 items-center justify-center">
      {[0, 1, 2].map((i) => <span key={i} style={{ borderColor: accent, transform: `translateY(${(i - 1) * 8}px) rotateX(60deg) rotateZ(45deg)` }} className="absolute h-8 w-8 border" />)}
    </div>
  );
}

function FxChevronChase({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex gap-1 font-mono text-base font-bold">
      {[0, 1, 2].map((i) => <span key={i} style={{ color: accent, animation: `fx-chevron-chase 1s ease-in-out ${i * 150}ms infinite` }}>›</span>)}
    </div>
  );
}

function FxEcgStroke({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#34d399");
  return (
    <svg viewBox="0 0 120 36" className="h-9 w-36 rounded border border-border-strong bg-stage" fill="none" aria-hidden="true">
      <path d="M0 20 H30 L40 8 L50 30 L60 12 L70 20 H120" stroke={accent} strokeWidth="2" strokeDasharray="160" style={{ animation: "fx-ecg-draw 2s linear infinite" }} />
    </svg>
  );
}

export const MOTION_FX_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "fx-magnetic-border": FxMagneticBorder,
  "fx-kinetic-skew": FxKineticSkew,
  "fx-wave-text-ripple": FxWaveTextRipple,
  "fx-flip-clock-digit": FxFlipClockDigit,
  "fx-conic-prism": FxConicPrism,
  "fx-orbital-halo": FxOrbitalHalo,
  "fx-sonar-cross": FxSonarCross,
  "fx-scan-laser": FxScanLaser,
  "fx-glitch-slice": FxGlitchSlice,
  "fx-chromatic-text": FxChromaticText,
  "fx-perspective-corridor": FxPerspectiveCorridor,
  "fx-glass-stack": FxGlassStack,
  "fx-accordion-fan": FxAccordionFan,
  "fx-pendulum-swing": FxPendulumSwing,
  "fx-metronome-bar": FxMetronomeBar,
  "fx-breathing-grid": FxBreathingGrid,
  "fx-spiral-dots": FxSpiralDots,
  "fx-infinity-loop": FxInfinityLoop,
  "fx-double-helix": FxDoubleHelix,
  "fx-newton-cradle": FxNewtonCradle,
  "fx-domino-cascade": FxDominoCascade,
  "fx-ripple-rings": FxRippleRings,
  "fx-mirror-eq": FxMirrorEq,
  "fx-radar-blip": FxRadarBlip,
  "fx-compass-settle": FxCompassSettle,
  "fx-gimbal-rings": FxGimbalRings,
  "fx-hourglass-flip": FxHourglassFlip,
  "fx-iris-loader": FxIrisLoader,
  "fx-pixel-fade": FxPixelFade,
  "fx-diagonal-blinds": FxDiagonalBlinds,
  "fx-horizontal-blinds": FxHorizontalBlinds,
  "fx-zoom-bounce": FxZoomBounce,
  "fx-elastic-stretch": FxElasticStretch,
  "fx-squash-jump": FxSquashJump,
  "fx-swivel-hinge": FxSwivelHinge,
  "fx-origami-fold": FxOrigamiFold,
  "fx-ribbon-unfold": FxRibbonUnfold,
  "fx-ticket-tear": FxTicketTear,
  "fx-stamp-seal": FxStampSeal,
  "fx-block-cursor": FxBlockCursor,
  "fx-terminal-blink": FxTerminalBlink,
  "fx-signal-cascade": FxSignalCascade,
  "fx-morph-blob": FxMorphBlob,
  "fx-starfield-drift": FxStarfieldDrift,
  "fx-crt-scanline": FxCrtScanline,
  "fx-halftone-mask": FxHalftoneMask,
  "fx-isometric-cube": FxIsometricCube,
  "fx-stacked-diamonds": FxStackedDiamonds,
  "fx-chevron-chase": FxChevronChase,
  "fx-ecg-stroke": FxEcgStroke,
};
