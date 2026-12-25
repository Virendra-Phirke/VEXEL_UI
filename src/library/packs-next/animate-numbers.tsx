"use client";

import { useState } from "react";
import type { ComponentPreviewProps } from "@/library/types";
import { nextAccent, type PreviewMap } from "@/library/packs-next/next-shared";

function CountingEaseNumber({ config }: ComponentPreviewProps) {
  const [n, setN] = useState(1216);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <button type="button" onClick={() => setN((v) => v + 24)} style={{ color: a }} className="font-mono text-2xl font-bold tabular-nums">
      {n.toLocaleString()}
    </button>
  );
}

function SlidingDigitWheel({ config }: ComponentPreviewProps) {
  const [d, setD] = useState(4);
  const a = nextAccent(config, "#34d399");
  return (
    <button type="button" onClick={() => setD((v) => (v + 1) % 10)} className="h-10 w-10 overflow-hidden rounded border border-border-strong bg-stage">
      <span style={{ color: a, transform: `translateY(${-d * 40}px)`, transition: "transform 260ms cubic-bezier(0.34,1.56,0.64,1)" }} className="flex flex-col font-mono text-xl font-bold">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((x) => <span key={x} className="flex h-10 items-center justify-center">{x}</span>)}
      </span>
    </button>
  );
}

function ScrollingTapeNumber({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="flex items-center gap-1 rounded border border-border-strong bg-stage px-3 py-1 font-mono text-sm tabular-nums">
      <span className="text-muted-foreground">97</span>
      <span style={{ color: a }} className="font-bold">98</span>
      <span className="text-muted-foreground">99</span>
    </div>
  );
}

function SplitFlapDigit({ config }: ComponentPreviewProps) {
  const [n, setN] = useState(7);
  const a = nextAccent(config, "#e3b261");
  return (
    <button type="button" onClick={() => setN((v) => (v + 1) % 10)} className="relative flex h-12 w-10 items-center justify-center rounded border border-border-strong bg-stage font-mono text-2xl font-bold text-foreground">
      <span className="absolute inset-x-0 top-1/2 h-px bg-background" />
      <span style={{ color: a }}>{n}</span>
    </button>
  );
}

function OdometerCurrency({ config }: ComponentPreviewProps) {
  const [v, setV] = useState(4280);
  const a = nextAccent(config, "#52c48c");
  return (
    <button type="button" onClick={() => setV((x) => x + 150)} className="font-mono text-xl font-bold text-foreground tabular-nums">
      <span style={{ color: a }}>$</span>{v.toLocaleString()}
    </button>
  );
}

function PercentArcCounter({ config }: ComponentPreviewProps) {
  const [p, setP] = useState(78);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <button type="button" onClick={() => setP((v) => (v >= 95 ? 25 : v + 15))} className="relative flex h-16 w-16 items-center justify-center">
      <svg viewBox="0 0 64 64" className="h-full w-full -rotate-90" fill="none">
        <circle cx="32" cy="32" r="26" stroke="var(--border-strong)" strokeWidth="4" />
        <circle cx="32" cy="32" r="26" stroke={a} strokeWidth="4" strokeDasharray="163" strokeDashoffset={163 - (163 * p) / 100} strokeLinecap="round" />
      </svg>
      <span className="absolute font-mono text-[11px] font-bold text-foreground tabular-nums">{p}%</span>
    </button>
  );
}

function LiveClockFlip({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="inline-flex items-center gap-1 font-mono text-lg font-bold tabular-nums">
      <span className="rounded border border-border-strong bg-stage px-2 py-1 text-foreground">14</span>
      <span style={{ color: a, animation: "vx-next-blink 1000ms step-end infinite" }} className="vx-next-anim">:</span>
      <span className="rounded border border-border-strong bg-stage px-2 py-1 text-foreground">28</span>
    </div>
  );
}

function CountdownRingTimer({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#fb7185");
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-3 py-1 font-mono text-xs tabular-nums">
      <span style={{ backgroundColor: a }} className="h-2 w-2 rounded-full" />
      <span className="text-foreground">00:45</span>
    </div>
  );
}

function StopwatchLapTick({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="w-36 space-y-1 rounded border border-border-strong bg-stage p-2 font-mono text-[10px] tabular-nums">
      <div style={{ color: a }} className="font-bold">01:12.48</div>
      <div className="text-muted-foreground">Lap 1 · 36.12s</div>
    </div>
  );
}

function DeltaBadgeRoll({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return <span style={{ backgroundColor: `${a}22`, color: a }} className="rounded-full px-2.5 py-1 font-mono text-xs font-semibold tabular-nums">↑ +18.4%</span>;
}

function MetricTickerBar({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="flex w-44 justify-between rounded border border-border-strong bg-surface px-3 py-2 font-mono text-[10px] tabular-nums">
      <span className="text-muted-foreground">RPS</span>
      <span style={{ color: a }} className="font-bold">14.2k</span>
    </div>
  );
}

function ScoreboardLedNumber({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#f59e0b");
  return <div style={{ color: a, textShadow: `0 0 10px ${a}66` }} className="rounded border border-border-strong bg-stage px-3 py-1 font-mono text-xl font-black tracking-[0.2em] tabular-nums">042</div>;
}

function RomanNumeralCycle({ config }: ComponentPreviewProps) {
  const vals = ["I", "II", "III", "IV", "V"];
  const [i, setI] = useState(3);
  const a = nextAccent(config, "#e3b261");
  return <button type="button" onClick={() => setI((v) => (v + 1) % vals.length)} style={{ color: a }} className="font-serif text-3xl italic">{vals[i]}</button>;
}

function BinaryBitFlipper({ config }: ComponentPreviewProps) {
  const [bits, setBits] = useState("10110");
  const a = nextAccent(config, "#34d399");
  return (
    <button type="button" onClick={() => setBits((b) => b.split("").map((c) => (c === "1" ? "0" : "1")).join(""))} style={{ color: a }} className="rounded border border-border-strong bg-stage px-3 py-1.5 font-mono text-base tracking-[0.25em]">
      {bits}
    </button>
  );
}

function HexAddressRoll({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  return <span style={{ color: a }} className="rounded border border-border-strong bg-stage px-2.5 py-1 font-mono text-xs">0x8FA2FF</span>;
}

function ProgressStepFraction({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <div className="font-mono text-lg tabular-nums">
      <span style={{ color: a }} className="font-bold">04</span>
      <span className="text-muted-foreground"> / 12</span>
    </div>
  );
}

function BatteryChargeCounter({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="flex items-center gap-2">
      <div className="h-5 w-10 rounded-xs border border-border-strong p-0.5"><div style={{ backgroundColor: a, width: "86%" }} className="h-full rounded-[1px]" /></div>
      <span className="font-mono text-xs font-semibold text-foreground tabular-nums">86%</span>
    </div>
  );
}

function SpeedNumericRead({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return (
    <div className="flex items-baseline gap-1 font-mono">
      <span style={{ color: a }} className="text-2xl font-black tabular-nums">120</span>
      <span className="text-[10px] text-muted-foreground uppercase">hz</span>
    </div>
  );
}

function TemperatureDriftRead({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#fb7185");
  return <div className="font-mono text-xl font-bold text-foreground tabular-nums">22.4<span style={{ color: a }}>°C</span></div>;
}

function ElevationMeterRead({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#52c48c");
  return <div className="font-mono text-lg font-semibold text-foreground tabular-nums">1,420<span style={{ color: a }} className="ml-0.5 text-xs">m</span></div>;
}

function StockPricePulse({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="flex items-center gap-2 rounded border border-border-strong bg-surface px-3 py-1.5 font-mono text-xs tabular-nums">
      <span className="font-bold text-foreground">VXEL</span>
      <span style={{ color: a }}>$148.20</span>
    </div>
  );
}

function FollowerKCounter({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  return (
    <div className="text-center font-mono">
      <div style={{ color: a }} className="text-xl font-bold tabular-nums">48.2k</div>
      <div className="text-[8px] text-muted-foreground uppercase">stars</div>
    </div>
  );
}

function RatingDecimalRoll({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#f59e0b");
  return <div className="font-mono text-xl font-bold text-foreground tabular-nums">4.9 <span style={{ color: a }} className="text-sm">★</span></div>;
}

function RatioSplitReadout({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return <div className="font-mono text-lg font-bold tabular-nums"><span style={{ color: a }}>16</span><span className="text-muted-foreground">:</span><span className="text-foreground">9</span></div>;
}

function LatencyMsSpark({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <div className="inline-flex items-center gap-1.5 rounded border border-border-strong bg-stage px-2.5 py-1 font-mono text-xs tabular-nums">
      <span style={{ backgroundColor: a }} className="h-1.5 w-1.5 rounded-full" />
      <span className="text-foreground">11ms</span>
    </div>
  );
}

function BandwidthRateCounter({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  return <div className="font-mono text-base font-bold text-foreground tabular-nums">842 <span style={{ color: a }} className="text-[10px]">MB/s</span></div>;
}

function VersionBumpRoll({ config }: ComponentPreviewProps) {
  const [m, setM] = useState(4);
  const a = nextAccent(config, "#8fa2ff");
  return <button type="button" onClick={() => setM((v) => v + 1)} className="rounded border border-border-strong bg-stage px-3 py-1 font-mono text-xs text-foreground">v2.<span style={{ color: a }}>{m}</span>.0</button>;
}

function SeatCapacityTicker({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#f06464");
  return <div className="font-mono text-xs text-foreground tabular-nums"><span style={{ color: a }} className="font-bold">3</span> seats left</div>;
}

function PollVoteCounter({ config }: ComponentPreviewProps) {
  const [v, setV] = useState(128);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <button type="button" onClick={() => setV((x) => x + 1)} className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-3 py-1 font-mono text-xs tabular-nums">
      <span style={{ color: a }}>▲</span>
      <span className="text-foreground">{v}</span>
    </button>
  );
}

function StreakFlameCounter({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#f59e0b");
  return <div className="inline-flex items-center gap-1 rounded-full border border-border-strong bg-stage px-3 py-1 font-mono text-xs font-bold tabular-nums" style={{ color: a }}>● 21d streak</div>;
}

export const ANIMATE_NUMBER_PREVIEWS: PreviewMap = {
  "num-counting-ease": CountingEaseNumber,
  "num-sliding-wheel": SlidingDigitWheel,
  "num-scrolling-tape": ScrollingTapeNumber,
  "num-split-flap": SplitFlapDigit,
  "num-odometer-currency": OdometerCurrency,
  "num-percent-arc": PercentArcCounter,
  "num-live-clock-flip": LiveClockFlip,
  "num-countdown-ring": CountdownRingTimer,
  "num-stopwatch-lap": StopwatchLapTick,
  "num-delta-badge": DeltaBadgeRoll,
  "num-metric-ticker": MetricTickerBar,
  "num-scoreboard-led": ScoreboardLedNumber,
  "num-roman-cycle": RomanNumeralCycle,
  "num-binary-flip": BinaryBitFlipper,
  "num-hex-roll": HexAddressRoll,
  "num-step-fraction": ProgressStepFraction,
  "num-battery-counter": BatteryChargeCounter,
  "num-speed-read": SpeedNumericRead,
  "num-temp-drift": TemperatureDriftRead,
  "num-elevation-read": ElevationMeterRead,
  "num-stock-pulse": StockPricePulse,
  "num-follower-k": FollowerKCounter,
  "num-rating-decimal": RatingDecimalRoll,
  "num-ratio-split": RatioSplitReadout,
  "num-latency-ms": LatencyMsSpark,
  "num-bandwidth-rate": BandwidthRateCounter,
  "num-version-bump": VersionBumpRoll,
  "num-seat-capacity": SeatCapacityTicker,
  "num-poll-vote": PollVoteCounter,
  "num-streak-flame": StreakFlameCounter,
};
