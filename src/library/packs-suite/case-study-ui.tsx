"use client";

import { useState } from "react";
import { Check, Copy, Monitor, Smartphone, Tablet } from "lucide-react";
import type { ComponentPreviewProps } from "@/library/types";
import { contrastInk, nextAccent, nextSecondary, type PreviewMap } from "@/library/packs-next/next-shared";

function ProblemSolutionBoard({ config }: ComponentPreviewProps) {
  const [view, setView] = useState<"split" | "impact">("split");
  const a = nextAccent(config, "#34d399");
  return (
    <div className="w-64 space-y-2 rounded-xl border border-border-strong bg-surface p-3 text-left">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[8px] text-muted-foreground uppercase">Outcome Board</span>
        <button
          type="button"
          onClick={() => setView((v) => (v === "split" ? "impact" : "split"))}
          style={{ color: a }}
          className="font-mono text-[8px] font-semibold uppercase"
        >
          {view === "split" ? "View KPI" : "View Split"}
        </button>
      </div>
      {view === "split" ? (
        <div className="grid grid-cols-2 gap-1.5 text-[9px]">
          <div className="rounded-md border border-border bg-stage p-2">
            <div className="font-mono text-[7px] text-danger uppercase">Before</div>
            <div className="mt-0.5 text-foreground">4.2s LCP · cluttered nav</div>
          </div>
          <div style={{ borderColor: `${a}66` }} className="rounded-md border bg-stage p-2">
            <div className="font-mono text-[7px] uppercase" style={{ color: a }}>After</div>
            <div className="mt-0.5 text-foreground">0.9s LCP · calm rail</div>
          </div>
        </div>
      ) : (
        <div style={{ backgroundColor: `${a}1a`, borderColor: `${a}55` }} className="rounded-md border p-2.5 text-center font-mono">
          <div style={{ color: a }} className="text-lg font-bold tabular-nums">+68%</div>
          <div className="text-[8px] text-muted-foreground">Conversion lift post-launch</div>
        </div>
      )}
    </div>
  );
}

function ScreenshotPinboard({ config }: ComponentPreviewProps) {
  const [pin, setPin] = useState(0);
  const a = nextAccent(config, "#8fa2ff");
  const pins = [
    { x: "24%", y: "34%", text: "Sticky nav with 1-click theme flip" },
    { x: "66%", y: "52%", text: "GPU composite hover stage" },
    { x: "45%", y: "74%", text: "Instant TSX/CSS token copy" },
  ];
  return (
    <div className="w-64 space-y-1.5">
      <div className="relative h-24 rounded-xl border border-border-strong bg-stage">
        {pins.map((p, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setPin(i)}
            aria-label={`Inspect annotation ${i + 1}`}
            style={{
              left: p.x,
              top: p.y,
              backgroundColor: pin === i ? a : "var(--surface-elevated)",
              color: pin === i ? contrastInk(a) : "var(--foreground)",
            }}
            className="absolute flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border-strong font-mono text-[8px] font-bold shadow"
          >
            {i + 1}
          </button>
        ))}
      </div>
      <div className="rounded-md border border-border bg-surface px-2.5 py-1.5 font-mono text-[8.5px] text-foreground">
        #{pin + 1} · {pins[pin]!.text}
      </div>
    </div>
  );
}

function TechArchMap({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  const b = nextSecondary(config, "#34d399");
  return (
    <div className="flex w-64 items-center justify-between rounded-xl border border-border-strong bg-stage px-3.5 py-4">
      <span className="rounded border border-border-strong bg-surface px-2 py-1 font-mono text-[8px] text-foreground">Web UI</span>
      <span className="relative h-px flex-1 overflow-hidden bg-border-strong">
        <span style={{ backgroundColor: a, animation: "vx-next-beam-flow 1800ms linear infinite" }} className="vx-next-anim absolute inset-y-0 left-0 w-7" />
      </span>
      <span style={{ borderColor: a }} className="rounded border bg-surface px-2 py-1 font-mono text-[8px] text-foreground">API</span>
      <span className="relative h-px flex-1 overflow-hidden bg-border-strong">
        <span style={{ backgroundColor: b, animation: "vx-next-beam-flow 2200ms linear infinite" }} className="vx-next-anim absolute inset-y-0 left-0 w-7" />
      </span>
      <span style={{ borderColor: b }} className="rounded border bg-surface px-2 py-1 font-mono text-[8px] text-foreground">DB</span>
    </div>
  );
}

function RoleImpactStrip({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#e3b261");
  return (
    <div className="grid w-64 grid-cols-4 divide-x divide-border rounded-xl border border-border-strong bg-surface py-2.5 text-center font-mono">
      {[
        ["Role", "Lead"],
        ["Time", "6 wks"],
        ["Team", "4"],
        ["Lift", "+42%"],
      ].map(([k, v], i) => (
        <div key={k} className="px-1">
          <div className="text-[7px] text-muted-foreground uppercase">{k}</div>
          <div style={{ color: i === 3 ? a : undefined }} className="mt-0.5 text-[10px] font-bold text-foreground">{v}</div>
        </div>
      ))}
    </div>
  );
}

function ViewportEmbedFrame({ config }: ComponentPreviewProps) {
  const [vp, setVp] = useState<"desk" | "tab" | "mob">("desk");
  const a = nextAccent(config, "#8fa2ff");
  const scaleMap = { desk: 1, tab: 0.66, mob: 0.36 };
  return (
    <div className="flex w-64 flex-col items-center gap-2">
      <div className="inline-flex gap-1 rounded-full border border-border-strong bg-surface p-0.5">
        {([
          ["desk", Monitor, "Desktop"],
          ["tab", Tablet, "Tablet"],
          ["mob", Smartphone, "Mobile"],
        ] as const).map(([id, Icon, label]) => (
          <button
            key={id}
            type="button"
            aria-label={label}
            onClick={() => setVp(id)}
            style={{ backgroundColor: vp === id ? a : "transparent", color: vp === id ? contrastInk(a) : "var(--muted-foreground)" }}
            className="rounded-full p-1"
          >
            <Icon className="h-3 w-3" />
          </button>
        ))}
      </div>
      <div className="relative flex h-16 w-56 items-center justify-center">
        <span
          aria-hidden="true"
          style={{
            transform: `scaleX(${scaleMap[vp]})`,
            transition: "transform 240ms cubic-bezier(0.23,1,0.32,1)",
          }}
          className="absolute inset-0 rounded-lg border-2 border-border-strong bg-stage"
        />
        <span className="relative font-mono text-[8px] text-muted-foreground">
          {vp === "desk" ? "1440px" : vp === "tab" ? "768px" : "375px"}
        </span>
      </div>
    </div>
  );
}

function BrandPaletteCase({ config }: ComponentPreviewProps) {
  const [copied, setCopied] = useState<string | null>(null);
  const a = nextAccent(config, "#c4a7ff");
  const swatches = [a, "#34d399", "#e3b261", "#141416"];
  return (
    <div className="w-60 space-y-2 rounded-xl border border-border-strong bg-surface p-3">
      <div className="font-mono text-[8px] text-muted-foreground uppercase">Click swatch to copy</div>
      <div className="grid grid-cols-4 gap-1.5">
        {swatches.map((hex) => (
          <button
            key={hex}
            type="button"
            onClick={() => {
              setCopied(hex);
              window.setTimeout(() => setCopied(null), 1200);
            }}
            style={{ backgroundColor: hex }}
            aria-label={`Copy ${hex}`}
            className="flex h-10 items-center justify-center rounded-md border border-border-strong"
          >
            {copied === hex && <Check style={{ color: contrastInk(hex) }} className="h-3.5 w-3.5" />}
          </button>
        ))}
      </div>
      <div className="flex items-center justify-between font-mono text-[8.5px] text-foreground">
        <span>{copied ? `Copied ${copied}` : "4 brand tokens"}</span>
        <Copy className="h-2.5 w-2.5 text-muted-foreground" />
      </div>
    </div>
  );
}

export const CASE_STUDY_PREVIEWS: PreviewMap = {
  "cs-problem-solution-board": ProblemSolutionBoard,
  "cs-screenshot-pinboard": ScreenshotPinboard,
  "cs-tech-arch-map": TechArchMap,
  "cs-role-impact-strip": RoleImpactStrip,
  "cs-viewport-embed-frame": ViewportEmbedFrame,
  "cs-brand-palette-case": BrandPaletteCase,
};
