"use client";

import { useRef, useState, type ComponentType } from "react";
import type { ComponentPreviewProps } from "@/library/types";
import { readNum, readStr } from "@/library/packs/shared";

function ClipWipeMedia({ config }: ComponentPreviewProps) {
  const [revealed, setRevealed] = useState(true);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button
      type="button"
      onClick={() => setRevealed((v) => !v)}
      className="relative h-24 w-44 overflow-hidden rounded-md border border-border-strong bg-stage text-left"
    >
      <span
        style={{
          background: `linear-gradient(135deg, ${accent}55, #18181f 70%)`,
          clipPath: revealed ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
          transition: `clip-path ${readNum(config, "duration", 480)}ms cubic-bezier(0.77, 0, 0.175, 1)`,
        }}
        className="flex h-full w-full items-end p-3"
      >
        <span className="font-mono text-[10px] text-foreground uppercase">Clip Wipe</span>
      </span>
    </button>
  );
}

function ZoomLoupeMedia({ config }: ComponentPreviewProps) {
  const imgRef = useRef<HTMLDivElement | null>(null);
  return (
    <div
      onPointerMove={(e) => {
        const el = imgRef.current;
        if (!el) return;
        const r = e.currentTarget.getBoundingClientRect();
        const px = ((e.clientX - r.left) / r.width) * 100;
        const py = ((e.clientY - r.top) / r.height) * 100;
        el.style.transformOrigin = `${px.toFixed(1)}% ${py.toFixed(1)}%`;
        el.style.transform = "scale(1.38)";
      }}
      onPointerLeave={() => {
        if (imgRef.current) imgRef.current.style.transform = "scale(1)";
      }}
      className="h-24 w-44 overflow-hidden rounded-md border border-border-strong bg-stage"
    >
      <div
        ref={imgRef}
        style={{
          backgroundImage: `radial-gradient(circle at 35% 40%, ${readStr(config, "accent", "#8fa2ff")}66, transparent 48%), radial-gradient(circle at 70% 65%, #e3b26155, transparent 45%)`,
          transition: "transform 220ms cubic-bezier(0.23,1,0.32,1)",
        }}
        className="flex h-full w-full items-center justify-center font-mono text-[10px] text-foreground uppercase"
      >
        Hover Zoom
      </div>
    </div>
  );
}

function CurtainSplitMedia({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  const dur = readNum(config, "duration", 380);
  return (
    <button
      type="button"
      onClick={() => setOpen((v) => !v)}
      className="relative h-24 w-44 overflow-hidden rounded-md border border-border-strong bg-stage"
    >
      <span style={{ color: accent }} className="font-mono text-[11px] uppercase">
        Revealed Plate
      </span>
      <span
        aria-hidden="true"
        style={{
          transform: open ? "translateX(-100%)" : "translateX(0%)",
          transition: `transform ${dur}ms cubic-bezier(0.77,0,0.175,1)`,
        }}
        className="absolute inset-y-0 left-0 w-1/2 border-r border-border-strong bg-surface-elevated"
      />
      <span
        aria-hidden="true"
        style={{
          transform: open ? "translateX(100%)" : "translateX(0%)",
          transition: `transform ${dur}ms cubic-bezier(0.77,0,0.175,1)`,
        }}
        className="absolute inset-y-0 right-0 w-1/2 border-l border-border-strong bg-surface-elevated"
      />
    </button>
  );
}

function CompareSliderMedia({ config }: ComponentPreviewProps) {
  const [pos, setPos] = useState(50);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="relative h-24 w-44 overflow-hidden rounded-md border border-border-strong bg-stage">
      <div
        style={{ background: `linear-gradient(135deg, ${accent}66, #18181f)` }}
        className="absolute inset-0"
      />
      <div
        style={{
          clipPath: `inset(0 ${100 - pos}% 0 0)`,
          background: "linear-gradient(135deg, #272730, #09090b)",
        }}
        className="absolute inset-0"
      />
      <span
        aria-hidden="true"
        style={{ left: `${pos}%`, backgroundColor: accent }}
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2"
      />
      <input
        type="range"
        min={5}
        max={95}
        value={pos}
        aria-label="Before and after comparison position"
        onChange={(e) => setPos(Number(e.target.value))}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}

function BentoFocusMedia({ config }: ComponentPreviewProps) {
  const [active, setActive] = useState<number | null>(null);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div
      onPointerLeave={() => setActive(null)}
      className="grid h-24 w-44 grid-cols-2 gap-1.5"
    >
      {[0, 1, 2, 3].map((i) => (
        <button
          key={i}
          type="button"
          onPointerEnter={() => setActive(i)}
          aria-label={`Focus tile ${i + 1}`}
          style={{
            opacity: active === null || active === i ? 1 : 0.35,
            transform: active === i ? "scale(1.04)" : "scale(1)",
            borderColor: active === i ? accent : undefined,
            transition: "transform 180ms cubic-bezier(0.23,1,0.32,1), opacity 180ms ease, border-color 150ms ease",
          }}
          className="rounded border border-border-strong bg-surface-elevated"
        />
      ))}
    </div>
  );
}

function ParallaxFrameMedia({ config }: ComponentPreviewProps) {
  const innerRef = useRef<HTMLDivElement | null>(null);
  return (
    <div
      onPointerMove={(e) => {
        const el = innerRef.current;
        if (!el) return;
        const r = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width - 0.5) * -14;
        const y = ((e.clientY - r.top) / r.height - 0.5) * -10;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(1.12)`;
      }}
      onPointerLeave={() => {
        if (innerRef.current) innerRef.current.style.transform = "translate3d(0,0,0) scale(1.06)";
      }}
      className="h-24 w-44 overflow-hidden rounded-md border border-border-strong bg-stage"
    >
      <div
        ref={innerRef}
        style={{
          backgroundImage: `linear-gradient(120deg, #16161d 0%, ${readStr(config, "accent", "#8fa2ff")}55 55%, #16161d 100%)`,
          transform: "scale(1.06)",
          transition: "transform 240ms cubic-bezier(0.23,1,0.32,1)",
        }}
        className="flex h-full w-full items-center justify-center font-mono text-[10px] text-foreground uppercase"
      >
        Parallax Window
      </div>
    </div>
  );
}

export const MEDIA_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "clip-wipe-reveal": ClipWipeMedia,
  "zoom-loupe-frame": ZoomLoupeMedia,
  "curtain-split-reveal": CurtainSplitMedia,
  "compare-slider-clip": CompareSliderMedia,
  "bento-focus-grid": BentoFocusMedia,
  "parallax-media-frame": ParallaxFrameMedia,
};
