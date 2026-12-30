"use client";

import { useRef, useState } from "react";
import { Compass, Layers, Plus, Search, Sparkles } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, nextAccent, nextSecondary, type PreviewMap } from "@/library/packs-next/next-shared";

function GyroPerspectiveBadge({ config }: ComponentPreviewProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(420px) rotateX(${(-y * 22).toFixed(1)}deg) rotateY(${(x * 22).toFixed(1)}deg)`;
      }}
      onPointerLeave={() => {
        if (ref.current) ref.current.style.transform = "perspective(420px) rotateX(0deg) rotateY(0deg)";
      }}
      style={{ borderColor: `${a}88`, transition: "transform 220ms cubic-bezier(0.23,1,0.32,1)" }}
      className="inline-flex items-center gap-2 rounded-full border bg-surface-elevated px-4 py-2 font-mono text-[10px] font-semibold text-foreground shadow-lg"
    >
      <Compass className="h-3.5 w-3.5" style={{ color: a }} aria-hidden="true" />
      <span>GYRO READY</span>
    </div>
  );
}

function LayeredDepthStack({ config }: ComponentPreviewProps) {
  const [spread, setSpread] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <button
      type="button"
      onClick={() => setSpread((s) => !s)}
      aria-pressed={spread}
      aria-label="Toggle depth stack spread"
      className="relative h-20 w-44"
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          style={{
            borderColor: i === 2 ? a : "var(--border-strong)",
            transform: spread
              ? `translate3d(${(i - 1) * 18}px, ${(1 - i) * 10}px, 0) rotate(${(i - 1) * 6}deg)`
              : `translate3d(0, ${i * 3}px, 0)`,
            transition: "transform 280ms cubic-bezier(0.23,1,0.32,1)",
          }}
          className="absolute inset-x-4 top-2 bottom-2 flex items-center justify-center rounded-xl border bg-surface shadow-md"
        >
          {i === 2 && <Layers className="h-4 w-4" style={{ color: a }} aria-hidden="true" />}
        </span>
      ))}
    </button>
  );
}

function GlassDockPill({ config }: ComponentPreviewProps) {
  const [active, setActive] = useState(1);
  const a = nextAccent(config, "#60a5fa");
  const items = ["Home", "Work", "Lab", "Bio"];
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-border-strong bg-surface/80 p-1.5 backdrop-blur-md shadow-lg">
      {items.map((label, i) => (
        <button
          key={label}
          type="button"
          aria-pressed={active === i}
          onClick={() => setActive(i)}
          style={active === i ? { backgroundColor: a, color: contrastInk(a) } : undefined}
          className="rounded-full px-3 py-1 font-mono text-[9.5px] font-medium text-muted-foreground transition-colors"
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function SpotlightPricingFrame({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div
      style={{
        background: `radial-gradient(circle at 50% 0%, ${a}28, transparent 62%), var(--surface)`,
        borderColor: `${a}55`,
      }}
      className="w-52 space-y-2 rounded-2xl border p-4 text-left"
    >
      <span className="font-mono text-[8.5px] uppercase" style={{ color: a }}>Pro Studio</span>
      <span className="block font-serif text-3xl text-foreground tabular-nums">$19</span>
      <span className="block text-[9.5px] text-muted-foreground">Unlimited exports &amp; themes</span>
    </div>
  );
}

function IsoDeviceStand({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex flex-col items-center">
      <div
        style={{
          transform: "perspective(500px) rotateX(18deg) rotateY(-14deg)",
          borderColor: `${a}66`,
        }}
        className="flex h-20 w-36 items-center justify-center rounded-xl border bg-stage shadow-xl"
      >
        <Sparkles className="h-5 w-5" style={{ color: a }} aria-hidden="true" />
      </div>
      <span className="mt-1 h-1.5 w-20 rounded-full bg-border-strong/70" aria-hidden="true" />
    </div>
  );
}

function ElasticBentoTile({ config }: ComponentPreviewProps) {
  const [expanded, setExpanded] = useState(false);
  const a = nextAccent(config, "#e3b261");
  return (
    <button
      type="button"
      onClick={() => setExpanded((e) => !e)}
      aria-pressed={expanded}
      style={{
        transform: expanded ? "scale(1.06)" : "scale(1)",
        borderColor: expanded ? a : "var(--border-strong)",
        transition: "transform 260ms cubic-bezier(0.34,1.56,0.64,1), border-color 180ms ease",
      }}
      className="w-48 rounded-2xl border bg-surface p-4 text-left"
    >
      <span className="block font-mono text-[8px] uppercase" style={{ color: a }}>{expanded ? "Expanded" : "Tap to flex"}</span>
      <span className="mt-1 block text-xs font-medium text-foreground">Bento Focus Tile</span>
    </button>
  );
}

function MagneticFloatingFab({ config }: ComponentPreviewProps) {
  const [count, setCount] = useState(0);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <button
      type="button"
      onClick={() => setCount((c) => c + 1)}
      aria-label="Add new item"
      style={{ backgroundColor: a, color: contrastInk(a) }}
      className="flux-press inline-flex h-12 items-center gap-2 rounded-full px-5 font-mono text-[11px] font-semibold shadow-lg"
    >
      <Plus className="h-4 w-4" aria-hidden="true" />
      <span>{count > 0 ? `Added ${count}` : "New"}</span>
    </button>
  );
}

function ReflectiveMetalPlate({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  const b = nextSecondary(config, "#c4a7ff");
  return (
    <div
      style={{
        background: `linear-gradient(125deg, var(--surface) 0%, ${a}24 38%, var(--surface-elevated) 52%, ${b}28 70%, var(--surface) 100%)`,
      }}
      className="flex h-16 w-52 items-center justify-center rounded-xl border border-border-strong font-mono text-[10px] tracking-[0.14em] text-foreground uppercase"
    >
      Brushed Alloy
    </div>
  );
}

function PrismEdgeCallout({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#f472b6");
  const b = nextSecondary(config, "#60a5fa");
  return (
    <div
      style={{
        background: `linear-gradient(135deg, ${a}, ${b})`,
      }}
      className="w-56 rounded-2xl p-px"
    >
      <div className="rounded-[15px] bg-surface px-4 py-3 text-[10px] text-foreground">
        Crisp 1px spectral rim with zero shadow blur cost.
      </div>
    </div>
  );
}

function FocusLensMagnifier({ config }: ComponentPreviewProps) {
  const [zoomed, setZoomed] = useState(false);
  const a = nextAccent(config, "#34d399");
  return (
    <button
      type="button"
      onClick={() => setZoomed((z) => !z)}
      aria-pressed={zoomed}
      className="flex h-16 w-48 items-center justify-center gap-2 rounded-xl border border-border-strong bg-stage px-4"
    >
      <Search className="h-4 w-4 shrink-0" style={{ color: a }} aria-hidden="true" />
      <span
        style={{
          transform: zoomed ? "scale(1.22)" : "scale(1)",
          transition: "transform 220ms cubic-bezier(0.23,1,0.32,1)",
        }}
        className="font-mono text-xs text-foreground"
      >
        1:1 Pixel Inspect
      </span>
    </button>
  );
}

export const SPATIAL_3D_PREVIEWS: PreviewMap = {
  "sp3-gyro-badge": GyroPerspectiveBadge,
  "sp3-depth-stack": LayeredDepthStack,
  "sp3-glass-dock-pill": GlassDockPill,
  "sp3-spotlight-pricing": SpotlightPricingFrame,
  "sp3-iso-device-stand": IsoDeviceStand,
  "sp3-elastic-bento": ElasticBentoTile,
  "sp3-magnetic-fab": MagneticFloatingFab,
  "sp3-metal-plate": ReflectiveMetalPlate,
  "sp3-prism-edge-callout": PrismEdgeCallout,
  "sp3-focus-lens": FocusLensMagnifier,
};
