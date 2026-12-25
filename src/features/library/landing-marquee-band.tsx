"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ViewportStage } from "@/components/viewport-stage";

interface SpecimenItem {
  readonly slug: string;
  readonly href?: string;
  readonly name: string;
  readonly render: () => ReactNode;
}

// Lightweight inline specimens so `/` renders 12 rich diverse previews without downloading 59 packs.
const ROW_ONE: readonly SpecimenItem[] = [
  {
    slug: "aurora-bg",
    href: "/studio?preset=velvet-aurora",
    name: "Aurora Mesh BG",
    render: () => (
      <span
        style={{
          background:
            "radial-gradient(circle at 25% 30%, rgba(143,162,255,0.65), transparent 58%), radial-gradient(circle at 75% 70%, rgba(52,211,153,0.5), transparent 58%), radial-gradient(circle at 60% 25%, rgba(244,114,182,0.45), transparent 55%)",
        }}
        className="block h-22 w-44 rounded-xl border border-border-strong/50"
      />
    ),
  },
  {
    slug: "border-beam-button",
    name: "Border Beam",
    render: () => (
      <span className="relative inline-flex items-center overflow-hidden rounded-full border border-signal/60 bg-surface-elevated px-5 py-2.5 text-xs font-medium text-foreground shadow-lg">
        <span
          style={{ animation: "vx-next-beam-flow 2200ms linear infinite" }}
          className="vx-next-anim pointer-events-none absolute inset-x-0 top-0 h-px w-20 bg-gradient-to-r from-transparent via-signal to-transparent"
        />
        Border Beam
      </span>
    ),
  },
  {
    slug: "prism-reticle-loader",
    name: "Prism Reticle Loader",
    render: () => (
      <span className="relative flex h-14 w-14 items-center justify-center">
        <span className="vx-loader-ring-outer absolute inset-0 rounded-full border border-dashed border-border-strong" />
        <span className="vx-loader-arc absolute inset-1 rounded-full" />
        <span className="vx-loader-core h-2.5 w-2.5 rotate-45 rounded-[2px] border border-signal bg-foreground" />
      </span>
    ),
  },
  {
    slug: "starfield-warp",
    href: "/studio?preset=hyperspace-cobalt",
    name: "Starfield Warp BG",
    render: () => (
      <svg viewBox="0 0 160 80" className="h-20 w-40 rounded-lg bg-[#05060b]" fill="none" aria-hidden="true">
        <line x1="80" y1="40" x2="20" y2="12" stroke="#8fa2ff" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="80" y1="40" x2="146" y2="16" stroke="#c4a7ff" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="80" y1="40" x2="18" y2="66" stroke="#38bdf8" strokeWidth="1.3" strokeLinecap="round" />
        <line x1="80" y1="40" x2="148" y2="68" stroke="#f8fafc" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="80" y1="40" x2="80" y2="4" stroke="#93c5fd" strokeWidth="1.1" strokeLinecap="round" />
        <line x1="80" y1="40" x2="118" y2="74" stroke="#8fa2ff" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="80" cy="40" r="2.5" fill="#f8fafc" />
      </svg>
    ),
  },
  {
    slug: "radial-knob-dial",
    name: "Radial Knob",
    render: () => (
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-border-strong bg-stage shadow-inner">
        <span className="h-5 w-0.5 -translate-y-2 rotate-45 rounded-full bg-signal" />
      </span>
    ),
  },
  {
    slug: "doodle-star-five-point",
    name: "Sketch Star Doodle",
    render: () => (
      <svg viewBox="0 0 80 80" className="h-14 w-14" fill="none" stroke="var(--signal)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M40 12 L48 31 L68 33 L52 46 L57 66 L40 55 L23 66 L28 46 L12 33 L32 31 Z" />
      </svg>
    ),
  },
];

const ROW_TWO: readonly SpecimenItem[] = [
  {
    slug: "circuit-traces",
    href: "/studio?preset=jade-microchip",
    name: "Circuit Board BG",
    render: () => (
      <svg viewBox="0 0 160 80" className="h-20 w-40 rounded-lg bg-[#050b09]" fill="none" aria-hidden="true">
        <path d="M12 20 H54 L70 36 H112 L134 18 H150" stroke="#34d399" strokeOpacity="0.45" strokeWidth="1.6" />
        <path d="M22 60 H62 L80 42 H126 L146 62" stroke="#2dd4bf" strokeOpacity="0.65" strokeWidth="1.6" />
        <circle cx="54" cy="20" r="3" fill="#34d399" />
        <circle cx="112" cy="36" r="3" fill="#60a5fa" />
        <circle cx="80" cy="42" r="3.5" fill="#ecfdf5" />
      </svg>
    ),
  },
  {
    slug: "code-diff-hunk",
    name: "Diff Hunk",
    render: () => (
      <span className="block w-44 overflow-hidden rounded-md border border-border-strong bg-stage font-mono text-[9px]">
        <span className="block bg-danger/12 px-2.5 py-1 text-danger">- transition: all;</span>
        <span className="block bg-success/12 px-2.5 py-1 text-success">+ transform: scaleX(1);</span>
      </span>
    ),
  },
  {
    slug: "chart-radar-polygon",
    name: "Radar Polygon",
    render: () => (
      <svg viewBox="0 0 80 64" className="h-14 w-20" fill="none" aria-hidden="true">
        <polygon points="40,6 70,26 58,58 22,58 10,26" stroke="var(--border-strong)" strokeWidth="1" />
        <polygon points="40,14 60,30 52,50 28,48 20,28" stroke="var(--signal)" fill="var(--signal)" fillOpacity="0.2" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    slug: "silk-lissajous",
    href: "/studio?preset=iris-spirograph",
    name: "Silk Spirograph BG",
    render: () => (
      <svg viewBox="0 0 120 70" className="h-18 w-32" fill="none" aria-hidden="true">
        <ellipse cx="60" cy="35" rx="44" ry="18" stroke="#c4a7ff" strokeWidth="1.2" transform="rotate(-18 60 35)" />
        <ellipse cx="60" cy="35" rx="44" ry="18" stroke="#38bdf8" strokeWidth="1.2" transform="rotate(18 60 35)" />
        <ellipse cx="60" cy="35" rx="44" ry="18" stroke="#f472b6" strokeWidth="1" transform="rotate(52 60 35)" />
      </svg>
    ),
  },
  {
    slug: "ds-whatsapp-chat",
    name: "WhatsApp Doodle",
    render: () => (
      <svg viewBox="0 0 80 80" className="h-14 w-14" fill="none" stroke="#34d399" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M40 12 C24 12, 12 24, 12 39 C12 45, 14 51, 18 55 L14 68 L28 63 C32 65, 36 66, 40 66 C56 66, 68 54, 68 39 C68 24, 56 12, 40 12 Z" />
        <path d="M30 30 C28 34, 31 44, 39 50 C44 53, 49 52, 51 48 L47 44 L43 46 C39 44, 35 40, 34 36 L36 33 Z" />
      </svg>
    ),
  },
  {
    slug: "ai-prompt-composer",
    name: "Prompt Composer",
    render: () => (
      <span className="flex w-44 items-center justify-between rounded-xl border border-border-strong bg-stage px-3 py-2 text-[10px] text-muted-foreground">
        <span>Ask anything…</span>
        <span className="h-4 w-4 rounded-md bg-signal/85" />
      </span>
    ),
  },
];

function MarqueeStrip({
  items,
  reverse = false,
}: {
  items: readonly SpecimenItem[];
  reverse?: boolean;
}) {
  const doubled = [...items, ...items];
  return (
    <div className="fx-marquee-group relative overflow-hidden py-1">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-background via-background/85 to-transparent md:w-44"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-background via-background/85 to-transparent md:w-44"
      />
      <div
        style={{
          animation: `${reverse ? "fx-marquee-x-rev" : "fx-marquee-x"} ${reverse ? "50s" : "44s"} linear infinite`,
        }}
        className="fx-marquee-track flex w-max gap-5"
      >
        {doubled.map((item, idx) => (
          <Link
            key={`${item.slug}-${idx}`}
            href={item.href ?? `/components/${item.slug}`}
            aria-label={item.name}
            className="group relative flex h-36 w-60 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border/80 bg-surface/65 transition-[border-color,transform] duration-200 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:border-border-strong"
          >
            <span className="transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-105">
              {item.render()}
            </span>
            <span className="pointer-events-none absolute right-3.5 bottom-2.5 font-mono text-[9px] text-muted-foreground opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              {item.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function LandingMarqueeBand() {
  return (
    <section
      aria-label="Live component showcase"
      className="relative py-14 md:py-22"
    >
      <ViewportStage className="space-y-5">
        <MarqueeStrip items={ROW_ONE} />
        <MarqueeStrip items={ROW_TWO} reverse />
      </ViewportStage>
    </section>
  );
}
