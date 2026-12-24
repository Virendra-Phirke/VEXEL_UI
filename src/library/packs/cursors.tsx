"use client";

import { useRef, type ComponentType } from "react";
import type { ComponentPreviewProps } from "@/library/types";
import { readNum, readStr } from "@/library/packs/shared";

function MagneticOrb({ config }: ComponentPreviewProps) {
  const orbRef = useRef<HTMLDivElement | null>(null);
  const strength = readNum(config, "intensity", 1) * 28;
  return (
    <div
      onPointerMove={(e) => {
        const el = orbRef.current;
        if (!el) return;
        const r = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width - 0.5) * strength;
        const y = ((e.clientY - r.top) / r.height - 0.5) * strength;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      }}
      onPointerLeave={() => {
        if (orbRef.current) orbRef.current.style.transform = "translate3d(0,0,0)";
      }}
      className="flex h-24 w-44 items-center justify-center rounded-lg border border-dashed border-border-strong bg-stage"
    >
      <div
        ref={orbRef}
        style={{
          backgroundColor: readStr(config, "accent", "#8fa2ff"),
          transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)",
        }}
        className="h-9 w-9 rounded-full"
      />
    </div>
  );
}

function SpotlightMask({ config }: ComponentPreviewProps) {
  const maskRef = useRef<HTMLDivElement | null>(null);
  return (
    <div
      onPointerMove={(e) => {
        const el = maskRef.current;
        if (!el) return;
        const r = e.currentTarget.getBoundingClientRect();
        el.style.transform = `translate3d(${e.clientX - r.left - 48}px, ${e.clientY - r.top - 48}px, 0)`;
        el.style.opacity = "1";
      }}
      onPointerLeave={() => {
        if (maskRef.current) maskRef.current.style.opacity = "0";
      }}
      className="relative flex h-24 w-44 items-center justify-center overflow-hidden rounded-lg border border-border-strong bg-stage"
    >
      <div
        ref={maskRef}
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle, ${readStr(config, "accent", "#8fa2ff")}66 0%, transparent 70%)`,
          opacity: 0,
          transition: "opacity 180ms ease",
        }}
        className="pointer-events-none absolute top-0 left-0 h-24 w-24 rounded-full"
      />
      <span className="relative font-mono text-[10px] tracking-[0.14em] text-foreground uppercase">
        Move Pointer
      </span>
    </div>
  );
}

function DepthParallax({ config }: ComponentPreviewProps) {
  const backRef = useRef<HTMLSpanElement | null>(null);
  const frontRef = useRef<HTMLSpanElement | null>(null);
  const mult = readNum(config, "intensity", 1);
  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        if (backRef.current) {
          backRef.current.style.transform = `translate3d(${(-nx * 14 * mult).toFixed(1)}px, ${(-ny * 10 * mult).toFixed(1)}px, 0)`;
        }
        if (frontRef.current) {
          frontRef.current.style.transform = `translate3d(${(nx * 20 * mult).toFixed(1)}px, ${(ny * 14 * mult).toFixed(1)}px, 0)`;
        }
      }}
      onPointerLeave={() => {
        if (backRef.current) backRef.current.style.transform = "translate3d(0,0,0)";
        if (frontRef.current) frontRef.current.style.transform = "translate3d(0,0,0)";
      }}
      className="relative flex h-24 w-44 items-center justify-center rounded-lg border border-border-strong bg-stage"
    >
      <span
        ref={backRef}
        style={{ transition: "transform 220ms ease-out" }}
        className="h-12 w-24 rounded border border-border-strong bg-surface-elevated"
      />
      <span
        ref={frontRef}
        style={{
          backgroundColor: readStr(config, "accent", "#8fa2ff"),
          transition: "transform 180ms ease-out",
        }}
        className="absolute h-6 w-12 rounded shadow-lg"
      />
    </div>
  );
}

function ElasticHandle({ config }: ComponentPreviewProps) {
  const pillRef = useRef<HTMLDivElement | null>(null);
  const dragOrigin = useRef<{ x: number; y: number } | null>(null);

  return (
    <div className="flex h-24 w-44 items-center justify-center rounded-lg border border-border-strong bg-stage">
      <div
        ref={pillRef}
        role="button"
        tabIndex={0}
        aria-label="Drag elastic pill"
        onPointerDown={(e) => {
          dragOrigin.current = { x: e.clientX, y: e.clientY };
          e.currentTarget.setPointerCapture(e.pointerId);
          e.currentTarget.style.transition = "none";
        }}
        onPointerMove={(e) => {
          if (!dragOrigin.current || !pillRef.current) return;
          // Logarithmic damping past center
          const dx = Math.tanh((e.clientX - dragOrigin.current.x) / 60) * 34;
          const dy = Math.tanh((e.clientY - dragOrigin.current.y) / 60) * 20;
          pillRef.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        }}
        onPointerUp={() => {
          dragOrigin.current = null;
          if (!pillRef.current) return;
          pillRef.current.style.transition = "transform 420ms cubic-bezier(0.34,1.56,0.64,1)";
          pillRef.current.style.transform = "translate3d(0,0,0)";
        }}
        onPointerCancel={() => {
          dragOrigin.current = null;
          if (!pillRef.current) return;
          pillRef.current.style.transition = "transform 420ms cubic-bezier(0.34,1.56,0.64,1)";
          pillRef.current.style.transform = "translate3d(0,0,0)";
        }}
        style={{ backgroundColor: readStr(config, "accent", "#8fa2ff") }}
        className="cursor-grab touch-none rounded-full px-4 py-1.5 font-mono text-[10px] font-medium text-[#0a0b0e] uppercase select-none active:cursor-grabbing"
      >
        Drag Me
      </div>
    </div>
  );
}

function BoundsSnapPill({ config }: ComponentPreviewProps) {
  const knobRef = useRef<HTMLButtonElement | null>(null);
  const moveTo = (dir: -1 | 0 | 1) => {
    if (knobRef.current) {
      knobRef.current.style.transform = `translateX(${dir * 42}px)`;
    }
  };
  return (
    <div className="flex h-12 w-44 items-center justify-between rounded-full border border-border-strong bg-stage px-2">
      <button type="button" aria-label="Snap left" onClick={() => moveTo(-1)} className="h-6 w-6 rounded-full text-xs text-muted-foreground hover:text-foreground">←</button>
      <button
        ref={knobRef}
        type="button"
        onClick={() => moveTo(0)}
        aria-label="Center handle"
        style={{
          backgroundColor: readStr(config, "accent", "#8fa2ff"),
          transition: "transform 300ms cubic-bezier(0.34,1.56,0.64,1)",
        }}
        className="h-7 w-7 rounded-full"
      />
      <button type="button" aria-label="Snap right" onClick={() => moveTo(1)} className="h-6 w-6 rounded-full text-xs text-muted-foreground hover:text-foreground">→</button>
    </div>
  );
}

function TiltBadge({ config }: ComponentPreviewProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -28;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 28;
        el.style.transform = `perspective(320px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
      }}
      onPointerLeave={() => {
        if (ref.current) ref.current.style.transform = "perspective(320px) rotateX(0deg) rotateY(0deg)";
      }}
      style={{
        borderColor: readStr(config, "accent", "#e3b261"),
        transition: "transform 180ms cubic-bezier(0.23,1,0.32,1)",
      }}
      className="flex h-16 w-32 items-center justify-center rounded-full border-2 bg-surface-elevated font-mono text-[10px] tracking-[0.16em] text-foreground uppercase"
    >
      Verified
    </div>
  );
}

function HairlineCrosshair({ config }: ComponentPreviewProps) {
  const vRef = useRef<HTMLSpanElement | null>(null);
  const hRef = useRef<HTMLSpanElement | null>(null);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        if (vRef.current) {
          vRef.current.style.opacity = "1";
          vRef.current.style.transform = `translateX(${(e.clientX - r.left).toFixed(1)}px)`;
        }
        if (hRef.current) {
          hRef.current.style.opacity = "1";
          hRef.current.style.transform = `translateY(${(e.clientY - r.top).toFixed(1)}px)`;
        }
      }}
      onPointerLeave={() => {
        if (vRef.current) vRef.current.style.opacity = "0";
        if (hRef.current) hRef.current.style.opacity = "0";
      }}
      className="relative flex h-24 w-44 items-center justify-center overflow-hidden rounded-lg border border-border-strong bg-stage"
    >
      <span ref={vRef} aria-hidden="true" style={{ backgroundColor: accent, opacity: 0, transition: "opacity 120ms ease" }} className="pointer-events-none absolute inset-y-0 left-0 w-px" />
      <span ref={hRef} aria-hidden="true" style={{ backgroundColor: accent, opacity: 0, transition: "opacity 120ms ease" }} className="pointer-events-none absolute inset-x-0 top-0 h-px" />
      <span className="font-mono text-[10px] text-muted-foreground uppercase">Track Axis</span>
    </div>
  );
}

export const CURSOR_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "magnetic-orb": MagneticOrb,
  "spotlight-mask": SpotlightMask,
  "depth-parallax": DepthParallax,
  "elastic-drag-handle": ElasticHandle,
  "bounds-snap-pill": BoundsSnapPill,
  "tilt-badge-spatial": TiltBadge,
  "hairline-crosshair": HairlineCrosshair,
};
