"use client";

import { useState, type ComponentType } from "react";
import { Check, CreditCard, Gift, Heart, Minus, Plus, ShieldCheck, ShoppingBag, Tag, Truck } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, readStr } from "@/library/packs/shared";

function CommerceProductQuickCard({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 items-center gap-2.5 rounded-lg border border-border-strong bg-stage p-2">
      <span className="h-10 w-10 shrink-0 rounded bg-gradient-to-br from-signal/40 to-surface-elevated" />
      <div className="min-w-0 flex-1">
        <span className="block truncate text-[10px] font-medium text-foreground">Vexel Lamp 01</span>
        <span style={{ color: accent }} className="font-mono text-[10px] tabular-nums">$128</span>
      </div>
    </div>
  );
}

function CommercePriceStrike() {
  return (
    <div className="flex items-baseline gap-2 font-mono">
      <span className="text-lg font-medium text-foreground tabular-nums">$49</span>
      <span className="text-xs text-muted-foreground line-through tabular-nums">$79</span>
      <span className="rounded bg-success/15 px-1.5 py-0.5 text-[9px] text-success">-38%</span>
    </div>
  );
}

function CommerceCurrencyPrice({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  const rows = [["$29", "USD"], ["€27", "EUR"], ["£23", "GBP"]];
  const cur = rows[idx]!;
  return (
    <button type="button" onClick={() => setIdx((i) => (i + 1) % rows.length)} className="inline-flex items-baseline gap-2 rounded border border-border-strong bg-stage px-3 py-1.5 font-mono">
      <span className="text-base text-foreground tabular-nums">{cur[0]}</span>
      <span style={{ color: accent }} className="text-[9px]">{cur[1]} ↻</span>
    </button>
  );
}

function CommerceSizePills({ config }: ComponentPreviewProps) {
  const [sz, setSz] = useState("M");
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex gap-1.5">
      {["XS", "S", "M", "L", "XL"].map((s) => (
        <button key={s} type="button" onClick={() => setSz(s)} style={{ borderColor: sz === s ? accent : "var(--border-strong)", backgroundColor: sz === s ? accent : "var(--stage)", color: sz === s ? contrastInk(accent) : "var(--foreground)" }} className="h-7 w-7 rounded font-mono text-[9px] font-medium">
          {s}
        </button>
      ))}
    </div>
  );
}

function CommerceColorDots() {
  const [sel, setSel] = useState(0);
  const cols = ["#141518", "#f2f0ec", "#8fa2ff", "#ea6a47"];
  return (
    <div className="flex gap-2">
      {cols.map((c, i) => (
        <button key={c} type="button" onClick={() => setSel(i)} aria-label={`Finish ${c}`} style={{ backgroundColor: c }} className={`h-6 w-6 rounded-full border ${sel === i ? "border-white ring-2 ring-white/40" : "border-border-strong"}`} />
      ))}
    </div>
  );
}

function CommerceAddToCartMorph({ config }: ComponentPreviewProps) {
  const [added, setAdded] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => { setAdded(true); setTimeout(() => setAdded(false), 1200); }} style={{ backgroundColor: added ? "#34d399" : accent }} className="fx-press-btn inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-medium text-[#0a0b0e]">
      {added ? <Check className="h-3.5 w-3.5" /> : <ShoppingBag className="h-3.5 w-3.5" />}
      <span>{added ? "Added" : "Add to Bag"}</span>
    </button>
  );
}

function CommerceQtyStepper({ config }: ComponentPreviewProps) {
  const [qty, setQty] = useState(2);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex items-center gap-3 rounded-full border border-border-strong bg-stage px-2 py-1">
      <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease" className="rounded-full p-1 hover:bg-surface-elevated"><Minus className="h-3 w-3" /></button>
      <span style={{ color: accent }} className="w-4 text-center font-mono text-xs tabular-nums">{qty}</span>
      <button type="button" onClick={() => setQty((q) => Math.min(9, q + 1))} aria-label="Increase" className="rounded-full p-1 hover:bg-surface-elevated"><Plus className="h-3 w-3" /></button>
    </div>
  );
}

function CommerceCartRow() {
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-2.5 py-2 text-[10px]">
      <span className="truncate text-foreground">Keycap Set ×1</span>
      <span className="font-mono text-foreground tabular-nums">$64</span>
    </div>
  );
}

function CommercePromoChip({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#34d399");
  return (
    <div style={{ borderColor: accent }} className="inline-flex items-center gap-1.5 rounded border border-dashed bg-stage px-3 py-1 font-mono text-[10px]">
      <Tag style={{ color: accent }} className="h-3 w-3" />
      <span className="text-foreground">SAVE20</span>
    </div>
  );
}

function CommerceFreeShippingMeter({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#34d399");
  return (
    <div className="w-48 space-y-1.5">
      <div className="flex items-center gap-1.5 font-mono text-[9px] text-muted-foreground"><Truck style={{ color: accent }} className="h-3 w-3" /><span>$12 away from free ship</span></div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
        <span style={{ backgroundColor: accent, transform: "scaleX(0.76)", transformOrigin: "left" }} className="block h-full w-full" />
      </div>
    </div>
  );
}

function CommerceStockScarcityBar() {
  return (
    <div className="w-44 space-y-1 font-mono text-[9px]">
      <span className="text-amber-300">Only 3 left in stock</span>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
        <span style={{ transform: "scaleX(0.2)", transformOrigin: "left" }} className="block h-full w-full bg-amber-400" />
      </div>
    </div>
  );
}

function CommerceLowStockDot() {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-1 font-mono text-[9px] text-amber-300">
      <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
      <span>Low inventory</span>
    </div>
  );
}

function CommerceDeliveryChip({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="inline-flex items-center gap-2 rounded border border-border-strong bg-stage px-3 py-1.5 text-[10px]">
      <span style={{ color: accent }} className="font-mono">EST</span>
      <span className="text-foreground">Arrives Tue, May 14</span>
    </div>
  );
}

function CommerceWishlistHeart() {
  const [saved, setSaved] = useState(true);
  return (
    <button type="button" onClick={() => setSaved((s) => !s)} className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-stage px-3 py-1.5 text-[10px] text-foreground">
      <Heart className={`h-3.5 w-3.5 ${saved ? "fill-danger text-danger" : "text-muted-foreground"}`} />
      <span>{saved ? "Saved" : "Save"}</span>
    </button>
  );
}

function CommerceCompareCheck({ config }: ComponentPreviewProps) {
  const [on, setOn] = useState(true);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setOn((o) => !o)} className="inline-flex items-center gap-2 rounded border border-border-strong bg-stage px-3 py-1.5 text-[10px] text-foreground">
      <span style={{ backgroundColor: on ? accent : "transparent", borderColor: accent }} className="flex h-3.5 w-3.5 items-center justify-center rounded-xs border">
        {on && <Check className="h-2.5 w-2.5 text-[#0a0b0e]" />}
      </span>
      <span>Compare specs</span>
    </button>
  );
}

function CommerceStarMeter() {
  return (
    <div className="flex items-center gap-1.5 font-mono text-[10px]">
      <span className="text-amber-400">★★★★★</span>
      <span className="text-foreground tabular-nums">4.9</span>
      <span className="text-muted-foreground">(218)</span>
    </div>
  );
}

function CommerceReviewBreakdown({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#e0ad52");
  return (
    <div className="w-40 space-y-1 font-mono text-[8px]">
      {[["5★", 0.82], ["4★", 0.14], ["3★", 0.04]].map(([lbl, pct]) => (
        <div key={lbl as string} className="flex items-center gap-1.5">
          <span className="w-4 text-muted-foreground">{lbl}</span>
          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-border">
            <span style={{ backgroundColor: accent, transform: `scaleX(${pct})`, transformOrigin: "left" }} className="block h-full w-full" />
          </span>
        </div>
      ))}
    </div>
  );
}

function CommerceVerifiedBuyer() {
  return (
    <div className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2.5 py-1 font-mono text-[9px] text-success">
      <ShieldCheck className="h-3 w-3" /><span>Verified buyer</span>
    </div>
  );
}

function CommerceBundleSavings({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 items-center justify-between rounded border border-border-strong bg-stage px-3 py-2">
      <span className="text-[10px] text-foreground">Studio Bundle</span>
      <span style={{ color: accent }} className="font-mono text-[9px]">Save $40</span>
    </div>
  );
}

function CommerceIntervalToggle({ config }: ComponentPreviewProps) {
  const [yearly, setYearly] = useState(true);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setYearly((y) => !y)} className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-stage px-3 py-1 font-mono text-[9px]">
      <span className={!yearly ? "text-foreground" : "text-muted-foreground"}>Monthly</span>
      <span style={{ backgroundColor: accent }} className="relative h-4 w-7 rounded-full p-0.5">
        <span style={{ transform: yearly ? "translateX(12px)" : "translateX(0)", transition: "transform 160ms ease" }} className="block h-3 w-3 rounded-full bg-stage" />
      </span>
      <span className={yearly ? "text-foreground" : "text-muted-foreground"}>Yearly -20%</span>
    </button>
  );
}

function CommercePlanTierCard({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div style={{ borderColor: accent }} className="w-40 rounded-lg border bg-stage p-2.5">
      <div className="flex justify-between font-mono text-[9px]"><span style={{ color: accent }}>PRO</span><span>$24/mo</span></div>
      <div className="mt-1 text-[9px] text-muted-foreground">Unlimited exports</div>
    </div>
  );
}

function CommerceSeatCalc({ config }: ComponentPreviewProps) {
  const [seats, setSeats] = useState(5);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="w-44 space-y-1.5 font-mono text-[9px]">
      <div className="flex justify-between"><span className="text-muted-foreground">{seats} seats</span><span style={{ color: accent }} className="tabular-nums">${seats * 12}/mo</span></div>
      <input type="range" min={1} max={20} value={seats} onChange={(e) => setSeats(Number(e.target.value))} aria-label="Team seats" className="flux-slider" />
    </div>
  );
}

function CommerceOverageBar() {
  return (
    <div className="w-44 space-y-1 font-mono text-[8px]">
      <div className="flex justify-between"><span className="text-foreground">Bandwidth</span><span className="text-danger tabular-nums">108%</span></div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-border">
        <span style={{ transform: "scaleX(1)", transformOrigin: "left" }} className="block h-full w-full bg-danger" />
      </div>
    </div>
  );
}

function CommerceCheckoutTrail({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex items-center gap-1.5 font-mono text-[9px]">
      <span className="text-foreground">Bag</span><span className="text-muted-foreground">→</span>
      <span style={{ color: accent }} className="font-medium">Ship</span><span className="text-muted-foreground">→</span>
      <span className="text-muted-foreground">Pay</span>
    </div>
  );
}

function CommerceCardBrandRow() {
  return (
    <div className="flex items-center gap-1.5 font-mono text-[8px]">
      <CreditCard className="h-4 w-4 text-muted-foreground" />
      {["VISA", "MC", "AMEX"].map((b) => (
        <span key={b} className="rounded border border-border-strong bg-stage px-1.5 py-0.5 text-foreground">{b}</span>
      ))}
    </div>
  );
}

function CommerceCvcReveal() {
  const [show, setShow] = useState(false);
  return (
    <button type="button" onClick={() => setShow((s) => !s)} className="inline-flex items-center gap-2 rounded border border-border-strong bg-stage px-3 py-1.5 font-mono text-[10px]">
      <span className="text-muted-foreground">CVC</span>
      <span className="text-foreground tabular-nums">{show ? "842" : "•••"}</span>
    </button>
  );
}

function CommerceExpressPay() {
  return (
    <button type="button" className="fx-press-btn rounded-full bg-foreground px-5 py-1.5 font-sans text-xs font-semibold text-stage">
      Pay $49.00
    </button>
  );
}

function CommerceOrderRail({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#34d399");
  return (
    <div className="flex w-44 items-center justify-between font-mono text-[8px]">
      {["Paid", "Packed", "Sent"].map((s, i) => (
        <span key={s} className="flex flex-col items-center gap-1">
          <span style={{ backgroundColor: i < 2 ? accent : "var(--border)" }} className="h-2.5 w-2.5 rounded-full" />
          <span className="text-muted-foreground">{s}</span>
        </span>
      ))}
    </div>
  );
}

function CommercePerforatedReceipt() {
  return (
    <div className="w-40 rounded-t border border-b-2 border-dashed border-border-strong bg-stage p-2.5 font-mono text-[9px]">
      <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>$49</span></div>
      <div className="mt-1 flex justify-between text-foreground font-medium"><span>Total</span><span>$49.00</span></div>
    </div>
  );
}

function CommerceRefundPill() {
  return (
    <span className="rounded-full border border-success/40 bg-success/10 px-3 py-1 font-mono text-[9px] text-success">
      30-day free return
    </span>
  );
}

function CommerceGiftWrapToggle({ config }: ComponentPreviewProps) {
  const [on, setOn] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setOn((o) => !o)} style={{ borderColor: on ? accent : "var(--border-strong)" }} className="inline-flex items-center gap-2 rounded border bg-stage px-3 py-1.5 text-[10px] text-foreground">
      <Gift style={{ color: on ? accent : "var(--muted-foreground)" }} className="h-3.5 w-3.5" />
      <span>Gift wrap {on ? "+$5" : ""}</span>
    </button>
  );
}

function CommerceTipPills({ config }: ComponentPreviewProps) {
  const [tip, setTip] = useState("15%");
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex gap-1.5">
      {["10%", "15%", "20%", "Custom"].map((t) => (
        <button key={t} type="button" onClick={() => setTip(t)} style={{ backgroundColor: tip === t ? accent : "var(--stage)", color: tip === t ? contrastInk(accent) : "var(--foreground)" }} className="rounded border border-border-strong px-2 py-1 font-mono text-[9px]">
          {t}
        </button>
      ))}
    </div>
  );
}

function CommerceSplitBill() {
  const [n, setN] = useState(3);
  return (
    <div className="flex items-center gap-2 rounded border border-border-strong bg-stage px-3 py-1.5 font-mono text-[10px]">
      <button type="button" onClick={() => setN((x) => Math.max(1, x - 1))} className="text-muted-foreground">−</button>
      <span className="text-foreground tabular-nums">${(90 / n).toFixed(0)} × {n}</span>
      <button type="button" onClick={() => setN((x) => Math.min(6, x + 1))} className="text-muted-foreground">+</button>
    </div>
  );
}

function CommerceBidFlip({ config }: ComponentPreviewProps) {
  const [bid, setBid] = useState(240);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <button type="button" onClick={() => setBid((b) => b + 10)} className="flex items-center gap-2 rounded border border-border-strong bg-stage px-3 py-1.5 font-mono text-[10px]">
      <span className="text-foreground tabular-nums">${bid}</span>
      <span style={{ color: accent }}>+$10</span>
    </button>
  );
}

function CommerceAuctionLive() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-danger/40 bg-danger/10 px-3 py-1 font-mono text-[9px] text-foreground">
      <span className="h-1.5 w-1.5 rounded-full bg-danger" />
      <span>LIVE · 02:14 left</span>
    </div>
  );
}

function CommerceDropDigits({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex gap-1 font-mono text-xs tabular-nums">
      {["08", "14", "52"].map((d) => (
        <span key={d} style={{ color: accent }} className="rounded border border-border-strong bg-stage px-2 py-1">{d}</span>
      ))}
    </div>
  );
}

function CommerceWaitlistBar({ config }: ComponentPreviewProps) {
  const [joined, setJoined] = useState(false);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="flex w-48 overflow-hidden rounded-full border border-border-strong bg-stage p-0.5">
      <span className="flex-1 px-2.5 py-1 text-[9px] text-muted-foreground">you@studio.io</span>
      <button type="button" onClick={() => setJoined(true)} style={{ backgroundColor: joined ? "#34d399" : accent }} className="rounded-full px-2.5 py-1 font-mono text-[9px] font-medium text-[#0a0b0e]">
        {joined ? "In" : "Join"}
      </button>
    </div>
  );
}

function CommerceWarrantyShield() {
  return (
    <div className="inline-flex items-center gap-1.5 rounded border border-border-strong bg-stage px-3 py-1.5 text-[10px] text-foreground">
      <ShieldCheck className="h-3.5 w-3.5 text-success" />
      <span>2-year care plan</span>
    </div>
  );
}

function CommercePickupSelector({ config }: ComponentPreviewProps) {
  const [m, setM] = useState(0);
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <div className="grid grid-cols-2 gap-1.5 font-mono text-[9px]">
      {["Ship", "Pickup"].map((lbl, i) => (
        <button key={lbl} type="button" onClick={() => setM(i)} style={{ borderColor: m === i ? accent : "var(--border-strong)", color: m === i ? accent : "var(--muted-foreground)" }} className="rounded border bg-stage px-3 py-1.5">
          {lbl}
        </button>
      ))}
    </div>
  );
}

function CommerceReturnAccordion() {
  const [open, setOpen] = useState(false);
  return (
    <div className="w-44 rounded border border-border-strong bg-stage text-[9px]">
      <button type="button" onClick={() => setOpen((o) => !o)} className="flex w-full justify-between px-2.5 py-1.5 text-foreground">
        <span>Return Policy</span><span>{open ? "−" : "+"}</span>
      </button>
      {open && <div className="border-t border-border px-2.5 py-1.5 text-muted-foreground">Free within 30 days.</div>}
    </div>
  );
}

export const COMMERCE_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "commerce-product-quick-card": CommerceProductQuickCard,
  "commerce-price-strike": CommercePriceStrike,
  "commerce-currency-price": CommerceCurrencyPrice,
  "commerce-size-pills": CommerceSizePills,
  "commerce-color-dots": CommerceColorDots,
  "commerce-add-to-cart-morph": CommerceAddToCartMorph,
  "commerce-qty-stepper": CommerceQtyStepper,
  "commerce-cart-row": CommerceCartRow,
  "commerce-promo-chip": CommercePromoChip,
  "commerce-free-shipping-meter": CommerceFreeShippingMeter,
  "commerce-stock-scarcity-bar": CommerceStockScarcityBar,
  "commerce-low-stock-dot": CommerceLowStockDot,
  "commerce-delivery-chip": CommerceDeliveryChip,
  "commerce-wishlist-heart": CommerceWishlistHeart,
  "commerce-compare-check": CommerceCompareCheck,
  "commerce-star-meter": CommerceStarMeter,
  "commerce-review-breakdown": CommerceReviewBreakdown,
  "commerce-verified-buyer": CommerceVerifiedBuyer,
  "commerce-bundle-savings": CommerceBundleSavings,
  "commerce-interval-toggle": CommerceIntervalToggle,
  "commerce-plan-tier-card": CommercePlanTierCard,
  "commerce-seat-calc": CommerceSeatCalc,
  "commerce-overage-bar": CommerceOverageBar,
  "commerce-checkout-trail": CommerceCheckoutTrail,
  "commerce-card-brand-row": CommerceCardBrandRow,
  "commerce-cvc-reveal": CommerceCvcReveal,
  "commerce-express-pay": CommerceExpressPay,
  "commerce-order-rail": CommerceOrderRail,
  "commerce-perforated-receipt": CommercePerforatedReceipt,
  "commerce-refund-pill": CommerceRefundPill,
  "commerce-gift-wrap-toggle": CommerceGiftWrapToggle,
  "commerce-tip-pills": CommerceTipPills,
  "commerce-split-bill": CommerceSplitBill,
  "commerce-bid-flip": CommerceBidFlip,
  "commerce-auction-live": CommerceAuctionLive,
  "commerce-drop-digits": CommerceDropDigits,
  "commerce-waitlist-bar": CommerceWaitlistBar,
  "commerce-warranty-shield": CommerceWarrantyShield,
  "commerce-pickup-selector": CommercePickupSelector,
  "commerce-return-accordion": CommerceReturnAccordion,
};
