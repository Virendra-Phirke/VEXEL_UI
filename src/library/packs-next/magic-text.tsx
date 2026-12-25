"use client";

import { useEffect, useRef, useState } from "react";
import type { ComponentPreviewProps } from "@/library/types";
import { nextAccent, nextDur, nextSecondary, nextText, type PreviewMap } from "@/library/packs-next/next-shared";

function AuroraHeadlineText({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  const b = nextSecondary(config, "#34d399");
  return (
    <span
      style={{
        backgroundImage: `linear-gradient(110deg, ${a}, ${b}, var(--foreground), ${a})`,
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        color: "transparent",
      }}
      className="font-serif text-2xl font-medium tracking-tight"
    >
      {nextText(config, "Aurora Type")}
    </span>
  );
}

function ComicOutlineText({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#f59e0b");
  return (
    <span
      style={{
        color: "var(--stage)",
        WebkitTextStroke: `1.5px ${a}`,
        textShadow: `3px 3px 0 ${a}`,
      }}
      className="font-sans text-2xl font-extrabold tracking-wider uppercase"
    >
      {nextText(config, "BOOM")}
    </span>
  );
}

function LineShadowText({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <span className="relative inline-block font-sans text-2xl font-black tracking-tight text-foreground">
      <span aria-hidden="true" style={{ color: `${a}55`, transform: "translate(3px, 3px)" }} className="pointer-events-none absolute inset-0 select-none">
        {nextText(config, "SHADOW")}
      </span>
      <span className="relative">{nextText(config, "SHADOW")}</span>
    </span>
  );
}

function CircularBadgeText({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#c4a7ff");
  const dur = nextDur(config, 9000);
  const chars = nextText(config, "VEXEL • MOTION • ").split("");
  return (
    <span style={{ animation: `vx-next-orbit-slow ${dur}ms linear infinite` }} className="vx-next-anim relative inline-flex h-20 w-20 items-center justify-center">
      {chars.map((ch, i) => (
        <span
          key={i}
          style={{
            color: a,
            transform: `rotate(${(i * 360) / chars.length}deg) translateY(-30px)`,
          }}
          className="absolute font-mono text-[8px] font-semibold uppercase"
        >
          {ch}
        </span>
      ))}
    </span>
  );
}

function ProximityWeightText({ config }: ComponentPreviewProps) {
  const [hot, setHot] = useState(2);
  const a = nextAccent(config, "#8fa2ff");
  const word = nextText(config, "PROX").slice(0, 7);
  return (
    <span onPointerLeave={() => setHot(-9)} className="inline-flex items-baseline gap-0.5 font-sans text-2xl">
      {word.split("").map((ch, i) => {
        const d = Math.abs(i - hot);
        const s = d === 0 ? 1.28 : d === 1 ? 1.12 : 1;
        return (
          <span
            key={i}
            onPointerEnter={() => setHot(i)}
            style={{
              color: d === 0 ? a : "var(--foreground)",
              transform: `scale(${s})`,
              transition: "transform 160ms cubic-bezier(0.23,1,0.32,1), color 160ms ease",
            }}
            className="inline-block font-bold"
          >
            {ch}
          </span>
        );
      })}
    </span>
  );
}

function Flip3DCharText({ config }: ComponentPreviewProps) {
  const [flip, setFlip] = useState(0);
  const a = nextAccent(config, "#34d399");
  const word = nextText(config, "FLIP 3D");
  return (
    <button type="button" onClick={() => setFlip((n) => n + 1)} className="inline-flex gap-0.5 font-mono text-lg font-bold tracking-wider uppercase">
      {word.split("").map((ch, i) => (
        <span
          key={`${flip}-${i}`}
          style={{
            color: i % 2 === 0 ? "var(--foreground)" : a,
            animation: `vx-next-flip-x 420ms ease ${i * 45}ms 1`,
          }}
          className="vx-next-anim inline-block"
        >
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </button>
  );
}

function MorphPhraseText({ config }: ComponentPreviewProps) {
  const words = ["Craft", "Motion", "Clarity", "Speed"];
  const [idx, setIdx] = useState(0);
  const a = nextAccent(config, "#c4a7ff");
  return (
    <button type="button" onClick={() => setIdx((i) => (i + 1) % words.length)} className="flex flex-col items-center gap-1">
      <span key={idx} style={{ color: a, animation: "fx-rise 320ms cubic-bezier(0.23,1,0.32,1)" }} className="vx-next-anim font-serif text-2xl italic">
        {words[idx]}
      </span>
      <span className="font-mono text-[8px] text-muted-foreground uppercase">click to morph</span>
    </button>
  );
}

function HexDecryptText({ config }: ComponentPreviewProps) {
  const target = nextText(config, "DECRYPT");
  const [val, setVal] = useState(target);
  const timer = useRef<number | null>(null);
  const a = nextAccent(config, "#34d399");
  useEffect(() => () => { if (timer.current) window.clearInterval(timer.current); }, []);
  const run = () => {
    if (timer.current) window.clearInterval(timer.current);
    let step = 0;
    const hex = "0123456789ABCDEF";
    timer.current = window.setInterval(() => {
      step++;
      setVal(target.split("").map((c, i) => (step / 2 > i ? c : hex[(step + i * 5) % hex.length]!)).join(""));
      if (step > target.length * 2) {
        if (timer.current) window.clearInterval(timer.current);
        setVal(target);
      }
    }, 35);
  };
  return (
    <button type="button" onClick={run} style={{ color: a }} className="rounded border border-border-strong bg-stage px-3 py-1 font-mono text-sm tracking-[0.2em]">
      {val}
    </button>
  );
}

function FuzzyScanText({ config }: ComponentPreviewProps) {
  const [active, setActive] = useState(false);
  const a = nextAccent(config, "#f06464");
  return (
    <button
      type="button"
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
      onClick={() => setActive((v) => !v)}
      style={{
        color: active ? a : "var(--foreground)",
        textShadow: active ? `-2px 0 ${a}88, 2px 0 var(--signal)` : "none",
        transform: active ? "skewX(-6deg)" : "skewX(0deg)",
        transition: "transform 140ms ease, color 140ms ease",
      }}
      className="font-mono text-xl font-bold tracking-widest uppercase"
    >
      {nextText(config, "SIGNAL")}
    </button>
  );
}

function GravityDropText({ config }: ComponentPreviewProps) {
  const [drop, setDrop] = useState(0);
  const a = nextAccent(config, "#f59e0b");
  const chars = nextText(config, "DROP").split("");
  return (
    <button type="button" onClick={() => setDrop((n) => n + 1)} className="inline-flex gap-1 font-sans text-2xl font-black">
      {chars.map((ch, i) => (
        <span
          key={`${drop}-${i}`}
          style={{
            color: i % 2 ? a : "var(--foreground)",
            animation: `vx-next-float-y ${600 + i * 90}ms cubic-bezier(0.34,1.56,0.64,1) ${i * 50}ms 1`,
          }}
          className="vx-next-anim inline-block"
        >
          {ch}
        </span>
      ))}
    </button>
  );
}

function ElasticWaveText({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  const chars = nextText(config, "WAVEFX").split("");
  return (
    <span className="inline-flex gap-0.5 font-sans text-xl font-bold">
      {chars.map((ch, i) => (
        <span
          key={i}
          style={{
            color: i % 2 === 0 ? a : "var(--foreground)",
            animation: `vx-next-float-y 1500ms ease-in-out ${i * 110}ms infinite`,
          }}
          className="vx-next-anim inline-block"
        >
          {ch}
        </span>
      ))}
    </span>
  );
}

function ShinyGlintText({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <span className="relative inline-block overflow-hidden rounded-full border border-border-strong bg-stage px-4 py-1 font-mono text-xs tracking-[0.14em] text-foreground uppercase">
      <span
        aria-hidden="true"
        style={{
          background: `linear-gradient(90deg, transparent, ${a}66, transparent)`,
          animation: "vx-next-glint 2600ms ease-in-out infinite",
        }}
        className="vx-next-anim pointer-events-none absolute inset-y-0 left-0 w-10"
      />
      <span className="relative">{nextText(config, "Shiny Badge")}</span>
    </span>
  );
}

function RollingDrumText({ config }: ComponentPreviewProps) {
  const [n, setN] = useState(0);
  const items = ["Fast", "Crisp", "Pure"];
  const a = nextAccent(config, "#52c48c");
  return (
    <button type="button" onClick={() => setN((v) => (v + 1) % items.length)} className="h-8 overflow-hidden rounded border border-border-strong bg-stage px-4 font-mono text-sm font-semibold">
      <span
        style={{
          color: a,
          transform: `translateY(${-n * 32}px)`,
          transition: "transform 280ms cubic-bezier(0.34,1.56,0.64,1)",
        }}
        className="flex flex-col"
      >
        {items.map((w) => (
          <span key={w} className="flex h-8 items-center justify-center">{w}</span>
        ))}
      </span>
    </button>
  );
}

function RotatingSlotText({ config }: ComponentPreviewProps) {
  const [i, setI] = useState(0);
  const opts = ["UI", "FX", "2D", "SVG"];
  const a = nextAccent(config, "#c4a7ff");
  return (
    <button type="button" onClick={() => setI((v) => (v + 1) % opts.length)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground">
      <span>Build</span>
      <span style={{ backgroundColor: `${a}28`, borderColor: a, color: a }} className="rounded border px-2 py-0.5 font-mono text-xs">
        {opts[i]}
      </span>
    </button>
  );
}

function MarkerSwipeText({ config }: ComponentPreviewProps) {
  const [on, setOn] = useState(true);
  const a = nextAccent(config, "#e3b261");
  return (
    <button type="button" onClick={() => setOn((v) => !v)} className="relative px-1.5 font-serif text-xl text-foreground">
      <span
        aria-hidden="true"
        style={{
          backgroundColor: `${a}4a`,
          transform: `scaleX(${on ? 1 : 0})`,
          transformOrigin: "left",
          transition: "transform 340ms cubic-bezier(0.23,1,0.32,1)",
        }}
        className="absolute inset-x-0 bottom-0.5 h-3 rounded-xs"
      />
      <span className="relative">{nextText(config, "Highlighted")}</span>
    </button>
  );
}

function GradientPillText({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  const b = nextSecondary(config, "#e879f9");
  return (
    <span
      style={{ borderColor: `${a}66`, background: `linear-gradient(90deg, ${a}20, ${b}20)` }}
      className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium text-foreground"
    >
      <span style={{ backgroundColor: a }} className="h-1.5 w-1.5 rounded-full" />
      <span>{nextText(config, "New Release")}</span>
    </span>
  );
}

function TrueFocusText({ config }: ComponentPreviewProps) {
  const [idx, setIdx] = useState(1);
  const words = ["Draft", "Focus", "Ship"];
  const a = nextAccent(config, "#34d399");
  return (
    <span className="inline-flex gap-2 font-sans text-base font-semibold">
      {words.map((w, i) => (
        <button
          key={w}
          type="button"
          onClick={() => setIdx(i)}
          style={{
            borderColor: idx === i ? a : "transparent",
            opacity: idx === i ? 1 : 0.4,
            transition: "opacity 200ms ease, border-color 200ms ease",
          }}
          className="rounded border px-1.5 py-0.5 text-foreground"
        >
          {w}
        </button>
      ))}
    </span>
  );
}

function SplitCurtainText({ config }: ComponentPreviewProps) {
  const [open, setOpen] = useState(true);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <button type="button" onClick={() => setOpen((v) => !v)} className="relative overflow-hidden font-sans text-xl font-bold text-foreground">
      <span style={{ clipPath: open ? "inset(0 0 0 0)" : "inset(0 50% 0 50%)", transition: "clip-path 380ms cubic-bezier(0.23,1,0.32,1)", color: a }} className="block">
        {nextText(config, "REVEAL")}
      </span>
    </button>
  );
}

function SqueezeElasticText({ config }: ComponentPreviewProps) {
  const [hot, setHot] = useState(false);
  const a = nextAccent(config, "#f59e0b");
  return (
    <button
      type="button"
      onPointerEnter={() => setHot(true)}
      onPointerLeave={() => setHot(false)}
      onClick={() => setHot((v) => !v)}
      style={{
        color: a,
        transform: hot ? "scaleX(1.22) scaleY(0.84)" : "scale(1)",
        transition: "transform 220ms cubic-bezier(0.34,1.56,0.64,1)",
      }}
      className="font-sans text-2xl font-black tracking-tight"
    >
      {nextText(config, "SQUASH")}
    </button>
  );
}

function NeonFlickerText({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#fb7185");
  return (
    <span
      style={{
        color: a,
        textShadow: `0 0 12px ${a}88`,
        animation: "vx-next-flicker 2800ms ease-in-out infinite",
      }}
      className="vx-next-anim font-mono text-xl font-bold tracking-[0.2em] uppercase"
    >
      {nextText(config, "LIVE")}
    </span>
  );
}

function StackedEchoText({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#8fa2ff");
  return (
    <span className="relative inline-block font-sans text-2xl font-black uppercase">
      <span aria-hidden="true" style={{ color: `${a}33`, transform: "translate(-4px, -4px)" }} className="pointer-events-none absolute inset-0">ECHO</span>
      <span aria-hidden="true" style={{ color: `${a}66`, transform: "translate(4px, 4px)" }} className="pointer-events-none absolute inset-0">ECHO</span>
      <span className="relative text-foreground">ECHO</span>
    </span>
  );
}

function StencilMaskText({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#52c48c");
  return (
    <span
      style={{
        borderLeft: `3px solid ${a}`,
        borderRight: `3px solid ${a}`,
        color: "var(--foreground)",
      }}
      className="px-3 py-1 font-mono text-base font-bold tracking-[0.25em] uppercase"
    >
      {nextText(config, "INDEX")}
    </span>
  );
}

function TypewriterMultiText({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <span className="inline-flex flex-col items-start gap-0.5 rounded border border-border-strong bg-stage px-3 py-2 font-mono text-[10px]">
      <span className="text-muted-foreground">$ init vexel</span>
      <span style={{ color: a }} className="inline-flex items-center gap-1">
        <span>ready in 12ms</span>
        <span style={{ backgroundColor: a, animation: "vx-next-blink 900ms step-end infinite" }} className="vx-next-anim inline-block h-3 w-1.5" />
      </span>
    </span>
  );
}

function ChromaticSplitText({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#60a5fa");
  const b = nextSecondary(config, "#fb7185");
  return (
    <span className="relative inline-block font-sans text-2xl font-black tracking-tight text-foreground">
      <span aria-hidden="true" style={{ color: a, transform: "translateX(-2px)", mixBlendMode: "screen" }} className="pointer-events-none absolute inset-0 opacity-80">PRISM</span>
      <span aria-hidden="true" style={{ color: b, transform: "translateX(2px)", mixBlendMode: "screen" }} className="pointer-events-none absolute inset-0 opacity-80">PRISM</span>
      <span className="relative">PRISM</span>
    </span>
  );
}

function SubscriptShiftText({ config }: ComponentPreviewProps) {
  const [up, setUp] = useState(false);
  const a = nextAccent(config, "#c4a7ff");
  return (
    <button type="button" onClick={() => setUp((v) => !v)} className="inline-flex items-baseline gap-1 font-serif text-xl text-foreground">
      <span>Index</span>
      <span
        style={{
          color: a,
          transform: up ? "translateY(-8px) scale(0.85)" : "translateY(4px) scale(0.85)",
          transition: "transform 240ms cubic-bezier(0.34,1.56,0.64,1)",
        }}
        className="font-mono text-xs"
      >
        04
      </span>
    </button>
  );
}

function SkewTiltText({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#e3b261");
  return (
    <span
      style={{ color: a, animation: "vx-next-skew-wave 2200ms ease-in-out infinite" }}
      className="vx-next-anim inline-block font-sans text-2xl font-black tracking-wider uppercase"
    >
      {nextText(config, "SLANT")}
    </span>
  );
}

function DoubleRuleLinkText({ config }: ComponentPreviewProps) {
  const [hot, setHot] = useState(false);
  const a = nextAccent(config, "#8fa2ff");
  return (
    <button
      type="button"
      onPointerEnter={() => setHot(true)}
      onPointerLeave={() => setHot(false)}
      className="relative py-1 text-sm font-medium text-foreground"
    >
      <span>{nextText(config, "Explore docs")}</span>
      <span style={{ backgroundColor: a, transform: `scaleX(${hot ? 1 : 0.3})`, transformOrigin: "left", transition: "transform 220ms cubic-bezier(0.23,1,0.32,1)" }} className="absolute right-0 bottom-0 left-0 h-[1.5px]" />
      <span style={{ backgroundColor: a, transform: `scaleX(${hot ? 1 : 0})`, transformOrigin: "right", transition: "transform 280ms cubic-bezier(0.23,1,0.32,1)" }} className="absolute right-0 -bottom-1 left-0 h-[1px] opacity-60" />
    </button>
  );
}

function CascadeBounceText({ config }: ComponentPreviewProps) {
  const a = nextAccent(config, "#34d399");
  return (
    <span className="inline-flex gap-0.5 font-mono text-lg font-bold">
      {"BOUNCE".split("").map((ch, i) => (
        <span
          key={i}
          style={{
            color: i % 3 === 0 ? a : "var(--foreground)",
            animation: `vx-next-float-y 1200ms cubic-bezier(0.34,1.56,0.64,1) ${i * 90}ms infinite`,
          }}
          className="vx-next-anim inline-block"
        >
          {ch}
        </span>
      ))}
    </span>
  );
}

function TrackingExpandText({ config }: ComponentPreviewProps) {
  const [wide, setWide] = useState(false);
  const a = nextAccent(config, "#60a5fa");
  return (
    <button
      type="button"
      onPointerEnter={() => setWide(true)}
      onPointerLeave={() => setWide(false)}
      onClick={() => setWide((v) => !v)}
      style={{
        color: wide ? a : "var(--foreground)",
        transform: `scaleX(${wide ? 1.15 : 1})`,
        transition: "transform 260ms cubic-bezier(0.23,1,0.32,1), color 200ms ease",
      }}
      className="font-mono text-sm font-semibold tracking-[0.2em] uppercase"
    >
      {nextText(config, "EXPAND")}
    </button>
  );
}

function ClipHeadlineText({ config }: ComponentPreviewProps) {
  const [rev, setRev] = useState(0);
  const a = nextAccent(config, "#fb7185");
  return (
    <button type="button" onClick={() => setRev((n) => n + 1)} className="overflow-hidden font-serif text-2xl text-foreground">
      <span key={rev} style={{ color: a, animation: "fx-rise 380ms cubic-bezier(0.23,1,0.32,1) both" }} className="vx-next-anim inline-block">
        {nextText(config, "Headline")}
      </span>
    </button>
  );
}

export const MAGIC_TEXT_PREVIEWS: PreviewMap = {
  "magic-aurora-headline": AuroraHeadlineText,
  "magic-comic-outline": ComicOutlineText,
  "magic-line-shadow": LineShadowText,
  "magic-circular-badge-text": CircularBadgeText,
  "magic-proximity-weight": ProximityWeightText,
  "magic-flip-3d-chars": Flip3DCharText,
  "magic-morph-phrase": MorphPhraseText,
  "magic-hex-decrypt": HexDecryptText,
  "magic-fuzzy-scan": FuzzyScanText,
  "magic-gravity-drop-text": GravityDropText,
  "magic-elastic-wave-text": ElasticWaveText,
  "magic-shiny-glint-text": ShinyGlintText,
  "magic-rolling-drum-text": RollingDrumText,
  "magic-rotating-slot-text": RotatingSlotText,
  "magic-marker-swipe-text": MarkerSwipeText,
  "magic-gradient-pill-text": GradientPillText,
  "magic-true-focus-text": TrueFocusText,
  "magic-split-curtain-text": SplitCurtainText,
  "magic-squeeze-elastic-text": SqueezeElasticText,
  "magic-neon-flicker-text": NeonFlickerText,
  "magic-stacked-echo-text": StackedEchoText,
  "magic-stencil-mask-text": StencilMaskText,
  "magic-typewriter-multi": TypewriterMultiText,
  "magic-chromatic-split-text": ChromaticSplitText,
  "magic-subscript-shift-text": SubscriptShiftText,
  "magic-skew-tilt-text": SkewTiltText,
  "magic-double-rule-link": DoubleRuleLinkText,
  "magic-cascade-bounce-text": CascadeBounceText,
  "magic-tracking-expand-text": TrackingExpandText,
  "magic-clip-headline-text": ClipHeadlineText,
};
