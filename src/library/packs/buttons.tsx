"use client";

import { useRef, useState, type ComponentType } from "react";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, cssVars, readEase, readNum, readStr } from "@/library/packs/shared";

function MagneticButton({ config }: ComponentPreviewProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const strength = readNum(config, "intensity", 1) * 14;
  const dur = readNum(config, "duration", 220);
  const ease = readEase(config);
  const accent = readStr(config, "accent", "#8fa2ff");
  const radius = readNum(config, "radius", 999);

  return (
    <button
      ref={ref}
      type="button"
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width - 0.5) * strength;
        const y = ((e.clientY - r.top) / r.height - 0.5) * strength;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      }}
      onPointerLeave={() => {
        if (ref.current) ref.current.style.transform = "translate3d(0,0,0)";
      }}
      style={{
        borderRadius: `${radius}px`,
        borderColor: accent,
        transitionProperty: "transform, background-color, color",
        transitionDuration: `${dur}ms`,
        transitionTimingFunction: ease,
      }}
      className="fx-press-btn border bg-surface-elevated px-5 py-2.5 text-sm font-medium text-foreground"
    >
      {readStr(config, "label", "Magnetic Pull")}
    </button>
  );
}

function ShimmerButton({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button
      type="button"
      style={{
        ...cssVars(config),
        borderRadius: `${readNum(config, "radius", 8)}px`,
        backgroundColor: accent,
        color: contrastInk(accent),
      }}
      className="fx-press-btn fx-shimmer-track relative overflow-hidden px-5 py-2.5 text-sm font-medium"
    >
      {readStr(config, "label", "Shimmer Sweep")}
    </button>
  );
}

function HoldConfirmButton({ config }: ComponentPreviewProps) {
  const fillRef = useRef<HTMLSpanElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const [done, setDone] = useState(false);
  const dur = Math.max(400, readNum(config, "duration", 1200));

  const startHold = () => {
    setDone(false);
    const el = fillRef.current;
    if (el) {
      el.style.transition = `transform ${dur}ms linear`;
      el.style.transform = "scaleX(1)";
    }
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setDone(true), dur);
  };

  const cancelHold = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    const el = fillRef.current;
    if (el) {
      el.style.transition = "transform 180ms cubic-bezier(0.23, 1, 0.32, 1)";
      el.style.transform = "scaleX(0)";
    }
  };

  return (
    <button
      type="button"
      onPointerDown={startHold}
      onPointerUp={cancelHold}
      onPointerLeave={cancelHold}
      onPointerCancel={cancelHold}
      style={{
        borderRadius: `${readNum(config, "radius", 8)}px`,
      }}
      className="fx-press-btn relative overflow-hidden border border-border-strong bg-surface-elevated px-5 py-2.5 text-sm font-medium text-foreground select-none"
    >
      <span
        ref={fillRef}
        aria-hidden="true"
        style={{
          backgroundColor: readStr(config, "accent", "#ef4444"),
          transform: "scaleX(0)",
          transformOrigin: "left center",
        }}
        className="pointer-events-none absolute inset-0 opacity-85"
      />
      <span className="relative inline-flex items-center gap-1.5">
        {done ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : null}
        {done ? "Confirmed" : readStr(config, "label", "Hold to Delete")}
      </span>
    </button>
  );
}

function BorderBeamButton({ config }: ComponentPreviewProps) {
  const dur = Math.max(800, readNum(config, "duration", 2400));
  const accent = readStr(config, "accent", "#8fa2ff");
  const radius = readNum(config, "radius", 999);

  return (
    <button
      type="button"
      style={{ borderRadius: `${radius}px` }}
      className="fx-press-btn relative overflow-hidden p-[1.5px]"
    >
      <span
        aria-hidden="true"
        style={{
          background: `conic-gradient(from 0deg, transparent 65%, ${accent} 100%)`,
          animation: `fx-beam-rotate ${dur}ms linear infinite`,
        }}
        className="pointer-events-none absolute top-1/2 left-1/2 h-[260%] w-[260%]"
      />
      <span
        style={{ borderRadius: `${Math.max(0, radius - 1)}px` }}
        className="relative flex items-center gap-1.5 bg-surface px-5 py-2 text-sm font-medium text-foreground"
      >
        <Sparkles className="h-3.5 w-3.5" style={{ color: accent }} aria-hidden="true" />
        {readStr(config, "label", "Border Beam")}
      </span>
    </button>
  );
}

function TactilePressButton({ config }: ComponentPreviewProps) {
  const [pressed, setPressed] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  const depth = Math.round(3 + readNum(config, "intensity", 1) * 2);

  return (
    <div className="relative inline-block" style={{ paddingBottom: `${depth}px` }}>
      <span
        aria-hidden="true"
        style={{
          backgroundColor: accent,
          opacity: 0.42,
          borderRadius: `${readNum(config, "radius", 8)}px`,
        }}
        className="absolute inset-x-0 bottom-0 top-1"
      />
      <button
        type="button"
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
        onPointerLeave={() => setPressed(false)}
        style={{
          borderRadius: `${readNum(config, "radius", 8)}px`,
          backgroundColor: accent,
          color: contrastInk(accent),
          transform: pressed ? `translateY(${depth}px)` : "translateY(0)",
          transition: `transform 100ms ${readEase(config)}`,
        }}
        className="relative px-5 py-2 text-sm font-medium"
      >
        {readStr(config, "label", "Keycap Press")}
      </button>
    </div>
  );
}

function SpotlightButton({ config }: ComponentPreviewProps) {
  const glowRef = useRef<HTMLSpanElement | null>(null);
  const accent = readStr(config, "accent", "#8fa2ff");

  return (
    <button
      type="button"
      onPointerMove={(e) => {
        const g = glowRef.current;
        if (!g) return;
        const r = e.currentTarget.getBoundingClientRect();
        g.style.opacity = "1";
        g.style.transform = `translate3d(${e.clientX - r.left - 50}px, ${e.clientY - r.top - 50}px, 0)`;
      }}
      onPointerLeave={() => {
        if (glowRef.current) glowRef.current.style.opacity = "0";
      }}
      style={{ borderRadius: `${readNum(config, "radius", 8)}px` }}
      className="fx-press-btn relative overflow-hidden border border-border-strong bg-surface-elevated px-5 py-2.5 text-sm font-medium text-foreground"
    >
      <span
        ref={glowRef}
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle, ${accent}66 0%, transparent 70%)`,
          opacity: 0,
          transition: "opacity 180ms ease",
        }}
        className="pointer-events-none absolute top-0 left-0 h-[100px] w-[100px] rounded-full"
      />
      <span className="relative">{readStr(config, "label", "Spotlight CTA")}</span>
    </button>
  );
}

function SplitFillButton({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button
      type="button"
      style={{
        ...cssVars(config),
        borderRadius: `${readNum(config, "radius", 6)}px`,
        borderColor: accent,
      }}
      className="fx-press-btn fx-split-fill group relative overflow-hidden border bg-transparent px-5 py-2.5 text-sm font-medium text-foreground"
    >
      <span
        style={{ "--fx-on-accent": contrastInk(accent) } as React.CSSProperties}
        className="relative transition-colors duration-200 group-hover:text-[var(--fx-on-accent)]"
      >
        {readStr(config, "label", "Split Fill")}
      </span>
    </button>
  );
}

function ArrowSlideButton({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button
      type="button"
      style={{
        borderRadius: `${readNum(config, "radius", 999)}px`,
        transition: `transform ${readNum(config, "duration", 180)}ms ${readEase(config)}`,
      }}
      className="fx-press-btn group inline-flex items-center gap-2 bg-foreground px-5 py-2.5 text-sm font-medium text-stage"
    >
      <span>{readStr(config, "label", "Continue")}</span>
      <span
        style={{ backgroundColor: accent, color: contrastInk(accent) }}
        className="relative inline-flex h-5 w-5 items-center justify-center overflow-hidden rounded-full"
      >
        <ArrowRight className="h-3 w-3 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-5" aria-hidden="true" />
        <ArrowRight className="absolute h-3 w-3 -translate-x-5 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0" aria-hidden="true" />
      </span>
    </button>
  );
}

function RippleButton({ config }: ComponentPreviewProps) {
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const nextId = useRef(0);
  const accent = readStr(config, "accent", "#8fa2ff");

  return (
    <button
      type="button"
      onPointerDown={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const id = nextId.current++;
        setRipples((prev) => [...prev.slice(-3), { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
        window.setTimeout(() => {
          setRipples((prev) => prev.filter((item) => item.id !== id));
        }, readNum(config, "duration", 520));
      }}
      style={{
        ...cssVars(config),
        borderRadius: `${readNum(config, "radius", 8)}px`,
      }}
      className="fx-press-btn relative overflow-hidden border border-border-strong bg-surface-elevated px-5 py-2.5 text-sm font-medium text-foreground"
    >
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          style={{
            left: `${r.x}px`,
            top: `${r.y}px`,
            backgroundColor: accent,
          }}
          className="fx-ripple-el pointer-events-none absolute h-16 w-16 rounded-full"
        />
      ))}
      <span className="relative">{readStr(config, "label", "Tap Ripple")}</span>
    </button>
  );
}

function DuotoneSwapButton({ config }: ComponentPreviewProps) {
  const label = readStr(config, "label", "Swap Label");
  const dur = readNum(config, "duration", 240);
  const ease = readEase(config);
  return (
    <button
      type="button"
      style={{ borderRadius: `${readNum(config, "radius", 8)}px` }}
      className="fx-press-btn group relative overflow-hidden border border-border-strong bg-surface-elevated px-5 py-2.5 text-sm font-medium"
    >
      <span
        style={{ transition: `transform ${dur}ms ${ease}` }}
        className="block text-foreground group-hover:-translate-y-7"
      >
        {label}
      </span>
      <span
        aria-hidden="true"
        style={{
          color: readStr(config, "accent", "#8fa2ff"),
          transition: `transform ${dur}ms ${ease}`,
        }}
        className="absolute inset-0 flex translate-y-7 items-center justify-center group-hover:translate-y-0"
      >
        {label}
      </span>
    </button>
  );
}

function CornerBracketButton({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  const dur = readNum(config, "duration", 200);
  const ease = readEase(config);
  const tickClass = "pointer-events-none absolute h-2.5 w-2.5 transition-transform";
  return (
    <button
      type="button"
      className="fx-press-btn group relative px-6 py-2.5 font-mono text-xs tracking-[0.12em] text-foreground uppercase"
    >
      <span aria-hidden="true" style={{ borderColor: accent, transitionDuration: `${dur}ms`, transitionTimingFunction: ease }} className={`${tickClass} top-0 left-0 border-t border-l group-hover:translate-x-0.5 group-hover:translate-y-0.5`} />
      <span aria-hidden="true" style={{ borderColor: accent, transitionDuration: `${dur}ms`, transitionTimingFunction: ease }} className={`${tickClass} top-0 right-0 border-t border-r group-hover:-translate-x-0.5 group-hover:translate-y-0.5`} />
      <span aria-hidden="true" style={{ borderColor: accent, transitionDuration: `${dur}ms`, transitionTimingFunction: ease }} className={`${tickClass} bottom-0 left-0 border-b border-l group-hover:translate-x-0.5 group-hover:-translate-y-0.5`} />
      <span aria-hidden="true" style={{ borderColor: accent, transitionDuration: `${dur}ms`, transitionTimingFunction: ease }} className={`${tickClass} bottom-0 right-0 border-b border-r group-hover:-translate-x-0.5 group-hover:-translate-y-0.5`} />
      {readStr(config, "label", "Calibrate")}
    </button>
  );
}

function PulseBeaconButton({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#52c48c");
  const dur = Math.max(800, readNum(config, "duration", 1800));
  return (
    <button
      type="button"
      style={{ borderRadius: `${readNum(config, "radius", 999)}px` }}
      className="fx-press-btn inline-flex items-center gap-2.5 border border-border-strong bg-surface-elevated px-5 py-2.5 text-sm font-medium text-foreground"
    >
      <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
        <span
          style={{
            backgroundColor: accent,
            animation: `fx-pulse-ring ${dur}ms cubic-bezier(0.23, 1, 0.32, 1) infinite`,
          }}
          className="absolute inset-0 rounded-full"
        />
        <span style={{ backgroundColor: accent }} className="relative h-2.5 w-2.5 rounded-full" />
      </span>
      <span>{readStr(config, "label", "Deploy Live")}</span>
    </button>
  );
}

export const BUTTON_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "magnetic-button": MagneticButton,
  "shimmer-sweep-button": ShimmerButton,
  "hold-to-confirm-button": HoldConfirmButton,
  "border-beam-button": BorderBeamButton,
  "tactile-keycap-button": TactilePressButton,
  "spotlight-button": SpotlightButton,
  "split-fill-button": SplitFillButton,
  "arrow-slide-button": ArrowSlideButton,
  "ripple-burst-button": RippleButton,
  "duotone-swap-button": DuotoneSwapButton,
  "corner-bracket-button": CornerBracketButton,
  "pulse-beacon-button": PulseBeaconButton,
};
