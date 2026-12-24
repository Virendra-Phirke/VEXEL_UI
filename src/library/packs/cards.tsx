"use client";

import { useRef, useState, type ComponentType } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { readEase, readNum, readStr } from "@/library/packs/shared";

function Tilt3DCard({ config }: ComponentPreviewProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const strength = readNum(config, "intensity", 1) * 14;
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -strength;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * strength;
        el.style.transform = `perspective(560px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
      }}
      onPointerLeave={() => {
        if (ref.current) ref.current.style.transform = "perspective(560px) rotateX(0deg) rotateY(0deg)";
      }}
      style={{
        borderRadius: `${readNum(config, "radius", 12)}px`,
        transition: `transform ${readNum(config, "duration", 220)}ms ${readEase(config)}`,
      }}
      className="flex h-28 w-44 flex-col justify-between border border-border-strong bg-surface-elevated p-4"
    >
      <span className="h-2 w-8 rounded-full" style={{ backgroundColor: readStr(config, "accent", "#8fa2ff") }} />
      <div>
        <p className="text-sm font-medium text-foreground">Tilt Surface</p>
        <p className="font-mono text-[10px] text-muted-foreground uppercase">3D perspective</p>
      </div>
    </div>
  );
}

function SpotlightBorderCard({ config }: ComponentPreviewProps) {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const accent = readStr(config, "accent", "#8fa2ff");
  const radius = readNum(config, "radius", 12);
  return (
    <div
      onPointerMove={(e) => {
        const g = glowRef.current;
        if (!g) return;
        const r = e.currentTarget.getBoundingClientRect();
        g.style.opacity = "1";
        g.style.transform = `translate3d(${e.clientX - r.left - 80}px, ${e.clientY - r.top - 80}px, 0)`;
      }}
      onPointerLeave={() => {
        if (glowRef.current) glowRef.current.style.opacity = "0";
      }}
      style={{ borderRadius: `${radius}px` }}
      className="relative overflow-hidden bg-border p-px"
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle, ${accent} 0%, transparent 70%)`,
          opacity: 0,
          transition: "opacity 180ms ease",
        }}
        className="pointer-events-none absolute top-0 left-0 h-40 w-40 rounded-full"
      />
      <div
        style={{ borderRadius: `${Math.max(0, radius - 1)}px` }}
        className="relative flex h-28 w-44 flex-col justify-between bg-surface p-4"
      >
        <span className="font-mono text-[10px] text-muted-foreground uppercase">Surface</span>
        <p className="text-sm font-medium text-foreground">Spotlight Edge</p>
      </div>
    </div>
  );
}

function GlassSheenCard({ config }: ComponentPreviewProps) {
  return (
    <div
      style={{ borderRadius: `${readNum(config, "radius", 12)}px` }}
      className="fx-shimmer-track relative flex h-28 w-44 flex-col justify-between overflow-hidden border border-border-strong bg-surface-elevated p-4"
    >
      <span className="font-mono text-[10px] uppercase" style={{ color: readStr(config, "accent", "#8fa2ff") }}>
        Hover Pass
      </span>
      <p className="text-sm font-medium text-foreground">Specular Sheen</p>
    </div>
  );
}

function ElevationLiftCard({ config }: ComponentPreviewProps) {
  const lift = Math.round(readNum(config, "intensity", 1) * 6);
  return (
    <div
      style={{
        borderRadius: `${readNum(config, "radius", 12)}px`,
        transition: `transform ${readNum(config, "duration", 200)}ms ${readEase(config)}`,
      }}
      onPointerEnter={(e) => {
        e.currentTarget.style.transform = `translateY(-${lift}px)`;
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
      }}
      className="flex h-28 w-44 flex-col justify-between border border-border-strong bg-surface-elevated p-4 shadow-[0_14px_30px_rgba(0,0,0,0.45)]"
    >
      <span className="text-xs text-muted-foreground">Hover to lift</span>
      <p className="text-sm font-medium text-foreground">Elevation Lift</p>
    </div>
  );
}

function FlipPlateCard({ config }: ComponentPreviewProps) {
  const [flipped, setFlipped] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  const radius = readNum(config, "radius", 12);
  return (
    <button
      type="button"
      onClick={() => setFlipped((v) => !v)}
      style={{ perspective: "700px" }}
      className="h-28 w-44 text-left"
    >
      <span
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          transition: `transform ${readNum(config, "duration", 420)}ms ${readEase(config)}`,
        }}
        className="relative block h-full w-full"
      >
        <span
          style={{ backfaceVisibility: "hidden", borderRadius: `${radius}px` }}
          className="absolute inset-0 flex flex-col justify-between border border-border-strong bg-surface-elevated p-4"
        >
          <span className="font-mono text-[10px] text-muted-foreground uppercase">Front</span>
          <span className="block text-sm font-medium text-foreground">Click to Flip</span>
        </span>
        <span
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            borderRadius: `${radius}px`,
            borderColor: accent,
          }}
          className="absolute inset-0 flex flex-col justify-between border bg-stage p-4"
        >
          <span className="font-mono text-[10px] uppercase" style={{ color: accent }}>Back</span>
          <span className="block text-xs text-foreground">Zero-JS layout flip plate.</span>
        </span>
      </span>
    </button>
  );
}

function SlidePeekCard({ config }: ComponentPreviewProps) {
  const dur = readNum(config, "duration", 240);
  const ease = readEase(config);
  return (
    <div
      style={{ borderRadius: `${readNum(config, "radius", 12)}px` }}
      className="group relative h-28 w-44 overflow-hidden border border-border-strong bg-surface-elevated p-4"
    >
      <p className="text-sm font-medium text-foreground">Slide Peek</p>
      <p className="mt-1 text-xs text-muted-foreground">Hover for action</p>
      <div
        style={{
          backgroundColor: readStr(config, "accent", "#8fa2ff"),
          transition: `transform ${dur}ms ${ease}`,
        }}
        className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between px-4 py-2 text-xs font-medium text-[#0a0b0e] group-hover:translate-y-0"
      >
        <span>Inspect</span>
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </div>
    </div>
  );
}

function StackedDeckCard({ config }: ComponentPreviewProps) {
  const [fanned, setFanned] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  const dur = readNum(config, "duration", 260);
  const ease = readEase(config);
  return (
    <button
      type="button"
      onClick={() => setFanned((v) => !v)}
      onPointerEnter={() => setFanned(true)}
      onPointerLeave={() => setFanned(false)}
      aria-label="Toggle stacked card fan"
      className="relative h-28 w-44"
    >
      <span
        aria-hidden="true"
        style={{
          borderRadius: `${readNum(config, "radius", 10)}px`,
          transform: fanned ? "translate(-12px, -4px) rotate(-6deg)" : "translateY(-6px) scale(0.92)",
          transition: `transform ${dur}ms ${ease}`,
        }}
        className="absolute inset-0 border border-border bg-surface"
      />
      <span
        aria-hidden="true"
        style={{
          borderRadius: `${readNum(config, "radius", 10)}px`,
          borderColor: fanned ? accent : undefined,
          transform: fanned ? "translate(12px, -2px) rotate(5deg)" : "translateY(-3px) scale(0.96)",
          transition: `transform ${dur}ms ${ease}`,
        }}
        className="absolute inset-0 border border-border bg-surface-elevated"
      />
      <span
        style={{ borderRadius: `${readNum(config, "radius", 10)}px` }}
        className="relative flex h-full w-full flex-col justify-between border border-border-strong bg-stage p-4 text-left"
      >
        <span className="font-mono text-[10px] uppercase text-muted-foreground">Deck · 3</span>
        <span className="text-sm font-medium text-foreground">Fan Cards</span>
      </span>
    </button>
  );
}

function CornerTickFrameCard({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="group relative flex h-28 w-44 flex-col justify-between bg-surface/60 p-4">
      <span aria-hidden="true" style={{ borderColor: accent }} className="absolute top-0 left-0 h-3 w-3 border-t border-l transition-transform duration-200 group-hover:translate-x-1 group-hover:translate-y-1" />
      <span aria-hidden="true" style={{ borderColor: accent }} className="absolute top-0 right-0 h-3 w-3 border-t border-r transition-transform duration-200 group-hover:-translate-x-1 group-hover:translate-y-1" />
      <span aria-hidden="true" style={{ borderColor: accent }} className="absolute bottom-0 left-0 h-3 w-3 border-b border-l transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
      <span aria-hidden="true" style={{ borderColor: accent }} className="absolute bottom-0 right-0 h-3 w-3 border-b border-r transition-transform duration-200 group-hover:-translate-x-1 group-hover:-translate-y-1" />
      <span className="font-mono text-[10px] uppercase text-muted-foreground">Plate 04</span>
      <p className="text-sm font-medium text-foreground">Optical Frame</p>
    </div>
  );
}

function FoilReflectCard({ config }: ComponentPreviewProps) {
  const foilRef = useRef<HTMLDivElement | null>(null);
  return (
    <div
      onPointerMove={(e) => {
        const el = foilRef.current;
        if (!el) return;
        const r = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * 100 - 50;
        el.style.opacity = "0.5";
        el.style.transform = `translateX(${x.toFixed(1)}%) skewX(-20deg)`;
      }}
      onPointerLeave={() => {
        if (foilRef.current) foilRef.current.style.opacity = "0";
      }}
      style={{ borderRadius: `${readNum(config, "radius", 12)}px` }}
      className="relative flex h-28 w-44 flex-col justify-between overflow-hidden border border-border-strong bg-gradient-to-br from-surface-elevated to-stage p-4"
    >
      <div
        ref={foilRef}
        aria-hidden="true"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.28), transparent)",
          opacity: 0,
          transition: "opacity 220ms ease",
        }}
        className="pointer-events-none absolute inset-y-0 left-1/4 w-1/2"
      />
      <span className="relative font-mono text-[10px] text-muted-foreground uppercase">Foil</span>
      <p className="relative text-sm font-medium text-foreground">Reflective Plate</p>
    </div>
  );
}

function PressIndentCard({ config }: ComponentPreviewProps) {
  return (
    <button
      type="button"
      style={{
        borderRadius: `${readNum(config, "radius", 12)}px`,
        transition: `transform ${readNum(config, "duration", 140)}ms ${readEase(config)}, border-color 150ms ease`,
      }}
      className="fx-press-btn flex h-28 w-44 flex-col justify-between border border-border-strong bg-surface-elevated p-4 text-left hover:border-signal/60"
    >
      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: readStr(config, "accent", "#8fa2ff") }} />
      <span className="block text-sm font-medium text-foreground">Press Indent</span>
    </button>
  );
}

export const CARD_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "tilt-3d-card": Tilt3DCard,
  "spotlight-border-card": SpotlightBorderCard,
  "glass-sheen-card": GlassSheenCard,
  "elevation-lift-card": ElevationLiftCard,
  "flip-plate-card": FlipPlateCard,
  "slide-peek-card": SlidePeekCard,
  "stacked-deck-card": StackedDeckCard,
  "corner-tick-card": CornerTickFrameCard,
  "foil-reflect-card": FoilReflectCard,
  "press-indent-card": PressIndentCard,
};
