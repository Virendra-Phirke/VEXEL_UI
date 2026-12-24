"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import type { ComponentPreviewProps } from "@/library/types";
import { cssVars, readNum, readStr } from "@/library/packs/shared";

function SplitRiseText({ config }: ComponentPreviewProps) {
  const [replay, setReplay] = useState(0);
  const words = readStr(config, "text", "Precision motion").split(/\s+/);
  const dur = readNum(config, "duration", 420);
  return (
    <button type="button" onClick={() => setReplay((v) => v + 1)} className="text-left">
      <span key={replay} className="inline-flex flex-wrap gap-x-2 overflow-hidden font-serif text-2xl text-foreground">
        {words.map((word, i) => (
          <span key={i} className="overflow-hidden">
            <span
              style={{
                animation: `fx-rise ${dur}ms cubic-bezier(0.23,1,0.32,1) ${i * 75}ms both`,
              }}
              className="inline-block"
            >
              {word}
            </span>
          </span>
        ))}
      </span>
    </button>
  );
}

function CipherScrambleText({ config }: ComponentPreviewProps) {
  const target = readStr(config, "text", "VEXEL STUDIO");
  const [display, setDisplay] = useState(target);
  const timerRef = useRef<number | null>(null);
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

  useEffect(() => () => {
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
  }, []);

  const trigger = () => {
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    let frame = 0;
    const total = target.length * 3;
    timerRef.current = window.setInterval(() => {
      frame++;
      const out = target
        .split("")
        .map((c, idx) => {
          if (c === " ") return " ";
          if (frame / 3 > idx) return c;
          return chars[Math.floor(Math.random() * chars.length)]!;
        })
        .join("");
      setDisplay(out);
      if (frame >= total) {
        if (timerRef.current !== null) window.clearInterval(timerRef.current);
        timerRef.current = null;
        setDisplay(target);
      }
    }, 30);
  };

  return (
    <button
      type="button"
      onPointerEnter={trigger}
      onClick={trigger}
      style={{ color: readStr(config, "accent", "var(--foreground)") }}
      className="font-mono text-sm font-medium tracking-[0.18em] uppercase"
    >
      {display}
    </button>
  );
}

function BlurRevealText({ config }: ComponentPreviewProps) {
  const [replay, setReplay] = useState(0);
  const dur = readNum(config, "duration", 520);
  return (
    <button type="button" onClick={() => setReplay((v) => v + 1)}>
      <span
        key={replay}
        style={{ animation: `fx-blur-reveal ${dur}ms cubic-bezier(0.23,1,0.32,1) both` }}
        className="inline-block font-serif text-2xl italic text-foreground"
      >
        {readStr(config, "text", "Soft optical focus")}
      </span>
    </button>
  );
}

function TypewriterText({ config }: ComponentPreviewProps) {
  const text = readStr(config, "text", "Ready to ship.");
  const [count, setCount] = useState(text.length);
  const [replay, setReplay] = useState(0);

  useEffect(() => {
    if (replay === 0) return;
    let i = 0;
    const timer = window.setInterval(() => {
      i++;
      setCount(i);
      if (i >= text.length) window.clearInterval(timer);
    }, 55);
    return () => window.clearInterval(timer);
  }, [replay, text]);

  return (
    <button
      type="button"
      onClick={() => {
        setCount(0);
        setReplay((r) => r + 1);
      }}
      className="font-mono text-sm text-foreground"
    >
      <span>{text.slice(0, count)}</span>
      <span
        aria-hidden="true"
        style={{
          backgroundColor: readStr(config, "accent", "#8fa2ff"),
          animation: "fx-caret-blink 900ms step-end infinite",
        }}
        className="ml-0.5 inline-block h-4 w-[2px] align-middle"
      />
    </button>
  );
}

function HighlightSweepText({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <span className="group relative inline-block cursor-pointer px-1 font-serif text-2xl text-foreground">
      <span
        aria-hidden="true"
        style={{
          backgroundColor: accent,
          opacity: 0.28,
          transformOrigin: "left center",
          transition: `transform ${readNum(config, "duration", 260)}ms cubic-bezier(0.23,1,0.32,1)`,
        }}
        className="absolute inset-x-0 bottom-0.5 h-3 scale-x-0 rounded-xs group-hover:scale-x-100"
      />
      <span className="relative">{readStr(config, "text", "Highlight Sweep")}</span>
    </span>
  );
}

function OdometerNumber({ config }: ComponentPreviewProps) {
  const values = [108, 240, 512, 999];
  const [idx, setIdx] = useState(0);
  const digits = String(values[idx]!).padStart(3, "0").split("");
  return (
    <button
      type="button"
      onClick={() => setIdx((i) => (i + 1) % values.length)}
      className="inline-flex items-center gap-0.5 rounded-md border border-border-strong bg-stage px-3 py-1.5 font-mono text-xl text-foreground tabular-nums"
    >
      {digits.map((d, i) => (
        <span key={`${idx}-${i}`} className="inline-block overflow-hidden">
          <span
            style={{
              color: i === 2 ? readStr(config, "accent", "#8fa2ff") : undefined,
              animation: `fx-rise 300ms cubic-bezier(0.23,1,0.32,1) ${i * 45}ms both`,
            }}
            className="inline-block"
          >
            {d}
          </span>
        </span>
      ))}
    </button>
  );
}

function DrawingUnderlineText({ config }: ComponentPreviewProps) {
  return (
    <span
      style={cssVars(config)}
      className="fx-kinetic-link relative inline-block cursor-pointer text-base font-medium text-foreground"
    >
      {readStr(config, "text", "Directional rule")}
    </span>
  );
}

function SheenHeadingText({ config }: ComponentPreviewProps) {
  const accent = readStr(config, "accent", "#8fa2ff");
  return (
    <span
      style={{
        backgroundImage: `linear-gradient(110deg, var(--foreground) 35%, ${accent} 50%, var(--foreground) 65%)`,
        backgroundSize: "240% 100%",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        color: "transparent",
        animation: "fx-sheen-text 3.2s linear infinite",
      }}
      className="font-serif text-2xl"
    >
      {readStr(config, "text", "Specularity")}
    </span>
  );
}

function WordCycleText({ config }: ComponentPreviewProps) {
  const words = ["smooth", "crisp", "native", "fast"];
  const [idx, setIdx] = useState(0);
  return (
    <button
      type="button"
      onClick={() => setIdx((i) => (i + 1) % words.length)}
      className="inline-flex items-baseline gap-2 text-lg text-muted-foreground"
    >
      <span>Feels</span>
      <span className="inline-block overflow-hidden">
        <span
          key={idx}
          style={{
            color: readStr(config, "accent", "#8fa2ff"),
            animation: "fx-rise 280ms cubic-bezier(0.23,1,0.32,1) both",
          }}
          className="inline-block font-serif text-2xl italic"
        >
          {words[idx]}
        </span>
      </span>
    </button>
  );
}

function StaggerFadeText({ config }: ComponentPreviewProps) {
  const [replay, setReplay] = useState(0);
  const lines = ["Design cleanly.", "Ship fast."];
  const dur = readNum(config, "duration", 380);
  return (
    <button type="button" onClick={() => setReplay((v) => v + 1)} className="text-left">
      <span key={replay} className="block space-y-0.5">
        {lines.map((line, i) => (
          <span
            key={line}
            style={{ animation: `fx-fade-in ${dur}ms cubic-bezier(0.23,1,0.32,1) ${i * 110}ms both` }}
            className={i === 0 ? "block text-sm font-medium text-foreground" : "block font-mono text-xs text-muted-foreground"}
          >
            {line}
          </span>
        ))}
      </span>
    </button>
  );
}

export const TEXT_PREVIEWS: Record<string, ComponentType<ComponentPreviewProps>> = {
  "split-rise-text": SplitRiseText,
  "cipher-scramble-text": CipherScrambleText,
  "blur-reveal-text": BlurRevealText,
  "typewriter-cursor": TypewriterText,
  "highlight-sweep-text": HighlightSweepText,
  "odometer-number": OdometerNumber,
  "drawing-underline-link": DrawingUnderlineText,
  "sheen-heading-text": SheenHeadingText,
  "word-cycle-text": WordCycleText,
  "stagger-fade-lines": StaggerFadeText,
};
