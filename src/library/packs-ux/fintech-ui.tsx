"use client";

import { useState } from "react";
import { ArrowLeftRight, Check, ChevronDown, Copy, CreditCard, Receipt, Users } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, nextAccent, nextSecondary, type PreviewMap } from "@/library/packs-next/next-shared";
import { copyTextSafe } from "@/lib/utils";

function CardNumberMask({ config }: ComponentPreviewProps) {
  const [reveal, setReveal] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex w-64 items-center justify-between gap-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center gap-2.5">
        <span style={{ backgroundColor: `${a}22`, color: a }} className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-strong">
          <CreditCard className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <p className="font-mono text-[10px] font-medium tracking-[0.08em] text-foreground tabular-nums">
            {reveal ? "4242 8891 3014 8249" : "•••• •••• •••• 8249"}
          </p>
          <p className="font-mono text-[8px] text-muted-foreground uppercase">Visa · Exp 09/28</p>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setReveal((r) => !r)}
        aria-pressed={reveal}
        className="flux-press rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8px] text-foreground uppercase"
      >
        {reveal ? "Hide" : "Show"}
      </button>
    </div>
  );
}

function SplitBillBar({ config }: ComponentPreviewProps) {
  const [people, setPeople] = useState(4);
  const a = nextAccent(config, "#52c48c");
  const total = 148;
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-foreground">
          <Users className="h-3.5 w-3.5" style={{ color: a }} aria-hidden="true" />
          Split ${total}
        </span>
        <span className="font-mono text-[11px] font-semibold text-foreground tabular-nums">
          ${(total / people).toFixed(2)} ea
        </span>
      </div>
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setPeople((p) => Math.max(2, p - 1))}
          aria-label="Fewer people"
          className="flux-press flex h-7 w-7 items-center justify-center rounded-full border border-border-strong bg-stage font-mono text-xs text-foreground"
        >
          -
        </button>
        <span className="font-mono text-[9.5px] text-muted-foreground tabular-nums">{people} seats</span>
        <button
          type="button"
          onClick={() => setPeople((p) => Math.min(12, p + 1))}
          aria-label="More people"
          className="flux-press flex h-7 w-7 items-center justify-center rounded-full border border-border-strong bg-stage font-mono text-xs text-foreground"
        >
          +
        </button>
      </div>
    </div>
  );
}

function CurrencySwapBox({ config }: ComponentPreviewProps) {
  const [usdBase, setUsdBase] = useState(true);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex w-64 items-center justify-between gap-2 rounded-xl border border-border-strong bg-surface p-3">
      <div>
        <p className="font-mono text-[8.5px] text-muted-foreground uppercase">{usdBase ? "USD" : "EUR"}</p>
        <p className="font-mono text-xs font-semibold text-foreground tabular-nums">{usdBase ? "$100.00" : "€92.40"}</p>
      </div>
      <button
        type="button"
        onClick={() => setUsdBase((v) => !v)}
        aria-label="Swap currency pair"
        style={{
          backgroundColor: `${a}20`,
          color: a,
          transform: usdBase ? "rotate(0deg)" : "rotate(180deg)",
          transition: "transform 220ms cubic-bezier(0.23,1,0.32,1)",
        }}
        className="flux-press flex h-8 w-8 items-center justify-center rounded-full border border-border-strong"
      >
        <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      <div className="text-right">
        <p className="font-mono text-[8.5px] text-muted-foreground uppercase">{usdBase ? "EUR" : "USD"}</p>
        <p className="font-mono text-xs font-semibold text-foreground tabular-nums">{usdBase ? "€92.40" : "$100.00"}</p>
      </div>
    </div>
  );
}

const INV_STATES = ["Paid", "Pending", "Overdue"] as const;

function InvoiceStatusRow({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const a = nextAccent(config, "#52c48c");
  const state = INV_STATES[idx]!;
  const toneClass = state === "Paid" ? "text-success" : state === "Pending" ? "text-warning" : "text-danger";
  return (
    <div className="flex w-64 items-center justify-between gap-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center gap-2">
        <Receipt className="h-3.5 w-3.5 shrink-0" style={{ color: a }} aria-hidden="true" />
        <div>
          <p className="font-mono text-[9.5px] font-medium text-foreground tabular-nums">INV-2048 · $420</p>
          <p className={`font-mono text-[8px] font-semibold uppercase ${toneClass}`}>{state}</p>
        </div>
      </div>
      <span className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => setIdx((i) => (i + 1) % INV_STATES.length)}
          className="flux-press rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8px] text-foreground uppercase"
        >
          Cycle
        </button>
        <button
          type="button"
          aria-live="polite"
          onClick={() => {
            void copyTextSafe("INV-2048").then((ok) => {
              if (!ok) return;
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1200);
            });
          }}
          aria-label="Copy invoice ID"
          className="flux-press flex h-6 w-6 items-center justify-center rounded-full border border-border-strong bg-stage text-foreground"
        >
          {copied ? <Check className="h-3 w-3 text-success" aria-hidden="true" /> : <Copy className="h-3 w-3" aria-hidden="true" />}
        </button>
      </span>
    </div>
  );
}

function SpendingLimitArc({ config }: ComponentPreviewProps) {
  const [ratio, setRatio] = useState(0.68);
  const a = nextAccent(config, "#8fa2ff");
  const warn = nextSecondary(config, "#e3b261");
  const over = ratio >= 0.85;
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between font-mono text-[9px] tabular-nums">
        <span className="text-muted-foreground uppercase">Monthly Cap</span>
        <span className="font-semibold text-foreground">${Math.round(ratio * 5000).toLocaleString("en-US")} / $5,000</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-stage">
        <div
          style={{
            backgroundColor: over ? warn : a,
            transform: `scaleX(${ratio})`,
            transformOrigin: "left",
            transition: "transform 220ms cubic-bezier(0.23,1,0.32,1)",
          }}
          className="h-full w-full"
        />
      </div>
      <input
        type="range"
        min={20}
        max={100}
        value={Math.round(ratio * 100)}
        onChange={(e) => setRatio(Number(e.target.value) / 100)}
        aria-label="Adjust monthly spend"
        className="w-full accent-signal"
      />
    </div>
  );
}

const TIPS = [10, 15, 20, 25] as const;

function TipPresetPills({ config }: ComponentPreviewProps) {
  const [tip, setTip] = useState<(typeof TIPS)[number]>(15);
  const a = nextAccent(config, "#52c48c");
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between font-mono text-[9.5px] tabular-nums">
        <span className="text-muted-foreground">Subtotal $64.00</span>
        <span className="font-semibold text-foreground">Tip ${(64 * (tip / 100)).toFixed(2)}</span>
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {TIPS.map((pct) => {
          const active = tip === pct;
          return (
            <button
              key={pct}
              type="button"
              onClick={() => setTip(pct)}
              aria-pressed={active}
              style={active ? { backgroundColor: a, color: contrastInk(a), borderColor: a } : undefined}
              className="flux-press rounded-lg border border-border-strong bg-stage py-1.5 font-mono text-[9px] font-medium text-foreground tabular-nums"
            >
              {pct}%
            </button>
          );
        })}
      </div>
    </div>
  );
}

function IbanCopyPill() {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex w-64 items-center justify-between gap-2 rounded-full border border-border-strong bg-surface px-3 py-2">
      <span className="truncate font-mono text-[9px] text-foreground tabular-nums">DE89 3704 0044 0532</span>
      <button
        type="button"
        aria-live="polite"
        onClick={() => {
          void copyTextSafe("DE89 3704 0044 0532").then((ok) => {
            if (!ok) return;
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1200);
          });
        }}
        aria-label="Copy IBAN"
        className="flux-press inline-flex shrink-0 items-center gap-1 rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8px] text-foreground uppercase"
      >
        {copied ? <Check className="h-2.5 w-2.5 text-success" aria-hidden="true" /> : <Copy className="h-2.5 w-2.5" aria-hidden="true" />}
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

function SubscriptionProrateCard({ config }: ComponentPreviewProps) {
  const [annual, setAnnual] = useState(true);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center gap-1 rounded-full border border-border bg-stage p-0.5">
        {(["Monthly", "Annual"] as const).map((label) => {
          const active = (label === "Annual") === annual;
          return (
            <button
              key={label}
              type="button"
              aria-pressed={active}
              onClick={() => setAnnual(label === "Annual")}
              style={active ? { backgroundColor: a, color: contrastInk(a) } : undefined}
              className="flux-press flex-1 rounded-full py-1 font-mono text-[8.5px] font-medium text-foreground"
            >
              {label}
            </button>
          );
        })}
      </div>
      <div className="flex items-baseline justify-between font-mono tabular-nums">
        <span className="text-[9px] text-muted-foreground">{annual ? "Credit -$38.00" : "Billed monthly"}</span>
        <span className="text-xs font-semibold text-foreground">{annual ? "$190/yr" : "$19/mo"}</span>
      </div>
    </div>
  );
}

function TaxBreakdownCard() {
  const [open, setOpen] = useState(false);
  return (
    <div className="w-64 overflow-hidden rounded-xl border border-border-strong bg-surface">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-3 py-2.5 font-mono text-[10px] text-foreground"
      >
        <span>Total due</span>
        <span className="inline-flex items-center gap-1.5 font-semibold tabular-nums">
          $118.40
          <ChevronDown
            style={{
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 180ms cubic-bezier(0.23,1,0.32,1)",
            }}
            className="h-3.5 w-3.5 text-muted-foreground"
            aria-hidden="true"
          />
        </span>
      </button>
      {open && (
        <div className="space-y-1 border-t border-border bg-stage px-3 py-2 font-mono text-[9px] text-muted-foreground tabular-nums">
          <div className="flex justify-between"><span>Subtotal</span><span>$98.00</span></div>
          <div className="flex justify-between"><span>VAT (15%)</span><span>$14.70</span></div>
          <div className="flex justify-between"><span>Shipping</span><span>$5.70</span></div>
        </div>
      )}
    </div>
  );
}

const PAYOUT_STEPS = ["Initiated", "Clearing", "Settled"] as const;

function PayoutScheduleStrip({ config }: ComponentPreviewProps) {
  const [step, setStep] = useState(1);
  const a = nextAccent(config, "#52c48c");
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] text-muted-foreground uppercase">Payout · $2,840</span>
        <button
          type="button"
          onClick={() => setStep((s) => (s + 1) % PAYOUT_STEPS.length)}
          className="flux-press rounded-full border border-border-strong bg-stage px-2 py-0.5 font-mono text-[8px] text-foreground uppercase"
        >
          Advance
        </button>
      </div>
      <div className="grid grid-cols-3 gap-1">
        {PAYOUT_STEPS.map((label, idx) => (
          <span key={label} className="space-y-1">
            <span
              style={idx <= step ? { backgroundColor: a } : undefined}
              className="block h-1.5 w-full rounded-full bg-stage"
            />
            <span className={`block font-mono text-[8px] ${idx <= step ? "text-foreground" : "text-muted-foreground"}`}>
              {label}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export const FINTECH_UI_PREVIEWS: PreviewMap = {
  "fin-card-number-mask": CardNumberMask,
  "fin-split-bill-bar": SplitBillBar,
  "fin-currency-swap-box": CurrencySwapBox,
  "fin-invoice-status-row": InvoiceStatusRow,
  "fin-spending-limit-arc": SpendingLimitArc,
  "fin-tip-preset-pills": TipPresetPills,
  "fin-iban-copy-pill": IbanCopyPill,
  "fin-subscription-prorate": SubscriptionProrateCard,
  "fin-tax-breakdown-card": TaxBreakdownCard,
  "fin-payout-schedule-chip": PayoutScheduleStrip,
};
