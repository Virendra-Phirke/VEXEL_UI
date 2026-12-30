"use client";

import { useState } from "react";
import { Check, Heart, Package, Star, Tag, Truck } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, nextAccent, type PreviewMap } from "@/library/packs-next/next-shared";

const SIZES = ["XS", "S", "M", "L", "XL"] as const;

function SizeMatrixPicker({ config }: ComponentPreviewProps) {
  const [size, setSize] = useState<(typeof SIZES)[number]>("M");
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex w-64 items-center justify-between gap-1 rounded-xl border border-border-strong bg-surface p-2.5">
      {SIZES.map((s) => {
        const disabled = s === "XS";
        const active = size === s;
        return (
          <button
            key={s}
            type="button"
            disabled={disabled}
            aria-pressed={active}
            onClick={() => setSize(s)}
            style={active ? { backgroundColor: a, color: contrastInk(a), borderColor: a } : undefined}
            className="flux-press flex-1 rounded-lg border border-border-strong bg-stage py-1.5 font-mono text-[9px] font-medium text-foreground disabled:opacity-35 disabled:line-through"
          >
            {s}
          </button>
        );
      })}
    </div>
  );
}

const FINISHES = [
  { name: "Obsidian", hex: "#1e2028" },
  { name: "Slate", hex: "#64748b" },
  { name: "Sand", hex: "#d6c7ad" },
  { name: "Cobalt", hex: "#5c73d6" },
] as const;

function VariantSwatchRow() {
  const [idx, setIdx] = useState(3);
  const cur = FINISHES[idx]!;
  return (
    <div className="flex w-64 items-center justify-between rounded-xl border border-border-strong bg-surface px-3 py-2.5">
      <span className="text-[10px] font-medium text-foreground">Finish: {cur.name}</span>
      <div className="flex items-center gap-1.5">
        {FINISHES.map((f, i) => (
          <button
            key={f.name}
            type="button"
            aria-label={f.name}
            aria-pressed={idx === i}
            onClick={() => setIdx(i)}
            style={{ backgroundColor: f.hex }}
            className={`h-5 w-5 rounded-full border border-border-strong ${idx === i ? "ring-2 ring-signal ring-offset-2 ring-offset-surface" : ""}`}
          />
        ))}
      </div>
    </div>
  );
}

function QuantityStepper() {
  const [qty, setQty] = useState(2);
  return (
    <div className="flex w-64 items-center justify-between rounded-xl border border-border-strong bg-surface px-3 py-2">
      <span className="font-mono text-[10px] font-semibold text-foreground tabular-nums">${qty * 39}</span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          aria-label="Decrease quantity"
          className="flux-press flex h-7 w-7 items-center justify-center rounded-full border border-border-strong bg-stage font-mono text-xs text-foreground"
        >
          -
        </button>
        <span className="w-4 text-center font-mono text-[10px] text-foreground tabular-nums">{qty}</span>
        <button
          type="button"
          onClick={() => setQty((q) => Math.min(9, q + 1))}
          aria-label="Increase quantity"
          className="flux-press flex h-7 w-7 items-center justify-center rounded-full border border-border-strong bg-stage font-mono text-xs text-foreground"
        >
          +
        </button>
      </div>
    </div>
  );
}

function PromoCodeChip({ config }: ComponentPreviewProps) {
  const [applied, setApplied] = useState(true);
  const a = nextAccent(config, "#52c48c");
  return (
    <div className="flex w-64 items-center justify-between gap-2 rounded-xl border border-border-strong bg-surface px-3 py-2.5">
      <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] text-foreground">
        <Tag className="h-3 w-3" style={{ color: applied ? a : "var(--muted-foreground)" }} aria-hidden="true" />
        {applied ? "VEXEL20 (-20%)" : "No code"}
      </span>
      <button
        type="button"
        onClick={() => setApplied((v) => !v)}
        className="flux-press rounded-full border border-border-strong bg-stage px-2.5 py-0.5 font-mono text-[8px] text-foreground uppercase"
      >
        {applied ? "Remove" : "Apply"}
      </button>
    </div>
  );
}

function StockLevelBar({ config }: ComponentPreviewProps) {
  const [low, setLow] = useState(true);
  const a = nextAccent(config, "#52c48c");
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between font-mono text-[9px] tabular-nums">
        <span className={low ? "text-warning" : "text-success"}>{low ? "Only 3 left" : "28 in stock"}</span>
        <button
          type="button"
          onClick={() => setLow((v) => !v)}
          className="flux-press text-muted-foreground hover:text-foreground"
        >
          Toggle
        </button>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-stage">
        <div
          style={{
            backgroundColor: low ? "var(--warning)" : a,
            transform: `scaleX(${low ? 0.18 : 0.78})`,
            transformOrigin: "left",
            transition: "transform 220ms cubic-bezier(0.23,1,0.32,1)",
          }}
          className="h-full w-full"
        />
      </div>
    </div>
  );
}

function ShippingEtaCard({ config }: ComponentPreviewProps) {
  const [express, setExpress] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex w-64 items-center justify-between gap-2 rounded-xl border border-border-strong bg-surface p-3">
      <span className="flex items-center gap-2">
        <Truck className="h-3.5 w-3.5 shrink-0" style={{ color: a }} aria-hidden="true" />
        <span>
          <span className="block text-[10px] font-medium text-foreground">{express ? "Express Air" : "Standard"}</span>
          <span className="block font-mono text-[8px] text-muted-foreground">{express ? "Tomorrow · $12" : "3–5 days · Free"}</span>
        </span>
      </span>
      <button
        type="button"
        onClick={() => setExpress((e) => !e)}
        className="flux-press rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8px] text-foreground uppercase"
      >
        Switch
      </button>
    </div>
  );
}

function WishlistHeartRow({ config }: ComponentPreviewProps) {
  const [saved, setSaved] = useState(true);
  const a = nextAccent(config, "#f06464");
  return (
    <button
      type="button"
      onClick={() => setSaved((s) => !s)}
      aria-pressed={saved}
      className="flux-press flex w-64 items-center justify-between rounded-xl border border-border-strong bg-surface px-3 py-2.5"
    >
      <span className="inline-flex items-center gap-2 text-[10px] font-medium text-foreground">
        <Heart className="h-3.5 w-3.5" style={{ color: saved ? a : "var(--muted-foreground)" }} aria-hidden="true" />
        {saved ? "Saved to Wishlist" : "Save for later"}
      </span>
      <span className="font-mono text-[9px] text-muted-foreground tabular-nums">{saved ? 129 : 128}</span>
    </button>
  );
}

const RATINGS = [
  { stars: 5, pct: 0.72 },
  { stars: 4, pct: 0.18 },
  { stars: 3, pct: 0.1 },
] as const;

function RatingBreakdown({ config }: ComponentPreviewProps) {
  const [picked, setPicked] = useState(5);
  const a = nextAccent(config, "#e3b261");
  return (
    <div className="w-64 space-y-1.5 rounded-xl border border-border-strong bg-surface p-3">
      {RATINGS.map((r) => (
        <button
          key={r.stars}
          type="button"
          aria-pressed={picked === r.stars}
          onClick={() => setPicked(r.stars)}
          className="flex w-full items-center gap-2 font-mono text-[8.5px] text-foreground tabular-nums"
        >
          <span className="inline-flex w-7 items-center gap-0.5">
            {r.stars}
            <Star className="h-2.5 w-2.5" style={{ color: a }} aria-hidden="true" />
          </span>
          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-stage">
            <span
              style={{ backgroundColor: picked === r.stars ? a : "var(--border-strong)", width: `${r.pct * 100}%` }}
              className="block h-full rounded-full"
            />
          </span>
          <span className="w-7 text-right text-muted-foreground">{Math.round(r.pct * 100)}%</span>
        </button>
      ))}
    </div>
  );
}

function BundleSaveToggle({ config }: ComponentPreviewProps) {
  const [added, setAdded] = useState(true);
  const a = nextAccent(config, "#52c48c");
  return (
    <button
      type="button"
      onClick={() => setAdded((v) => !v)}
      aria-pressed={added}
      className="flux-press flex w-64 items-center justify-between rounded-xl border border-border-strong bg-surface p-3 text-left"
    >
      <span className="flex items-center gap-2">
        <span
          style={added ? { backgroundColor: a, color: contrastInk(a), borderColor: a } : undefined}
          className="flex h-4 w-4 items-center justify-center rounded border border-border-strong bg-stage"
          aria-hidden="true"
        >
          {added && <Check className="h-3 w-3" />}
        </span>
        <span className="text-[10px] font-medium text-foreground">Add Travel Case</span>
      </span>
      <span style={{ color: added ? a : "var(--muted-foreground)" }} className="font-mono text-[9px] font-semibold tabular-nums">
        Save $18
      </span>
    </button>
  );
}

const TRACK_STEPS = ["Placed", "Packed", "Shipped", "Delivered"] as const;

function OrderTrackSteps({ config }: ComponentPreviewProps) {
  const [step, setStep] = useState(2);
  const a = nextAccent(config, "#52c48c");
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-mono text-[9px] text-foreground">
          <Package className="h-3 w-3" style={{ color: a }} aria-hidden="true" />
          #VX-9021
        </span>
        <button
          type="button"
          onClick={() => setStep((s) => (s + 1) % TRACK_STEPS.length)}
          className="flux-press rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8px] text-foreground uppercase"
        >
          Next
        </button>
      </div>
      <div className="grid grid-cols-4 gap-1">
        {TRACK_STEPS.map((label, idx) => (
          <span key={label} className="space-y-1 text-center">
            <span style={idx <= step ? { backgroundColor: a } : undefined} className="block h-1.5 rounded-full bg-stage" />
            <span className={`block font-mono text-[7.5px] ${idx <= step ? "text-foreground" : "text-muted-foreground"}`}>{label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export const ECOMMERCE_STORE_PREVIEWS: PreviewMap = {
  "shp-size-matrix-picker": SizeMatrixPicker,
  "shp-variant-swatch-row": VariantSwatchRow,
  "shp-quantity-stepper": QuantityStepper,
  "shp-promo-code-chip": PromoCodeChip,
  "shp-stock-level-bar": StockLevelBar,
  "shp-shipping-eta-card": ShippingEtaCard,
  "shp-wishlist-heart-row": WishlistHeartRow,
  "shp-rating-breakdown": RatingBreakdown,
  "shp-bundle-save-toggle": BundleSaveToggle,
  "shp-order-track-steps": OrderTrackSteps,
};
