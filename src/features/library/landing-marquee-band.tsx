"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ViewportStage } from "@/components/viewport-stage";

interface SpecimenItem {
  readonly slug: string;
  readonly name: string;
  readonly render: () => ReactNode;
}

// Pure lightweight inline specimens so `/` skips downloading all 50 library packs.
const ROW_ONE: readonly SpecimenItem[] = [
  {
    slug: "border-beam-button",
    name: "Border Beam",
    render: () => (
      <span className="relative inline-flex items-center overflow-hidden rounded-full border border-signal/60 bg-surface-elevated px-5 py-2 text-xs font-medium text-foreground">
        <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal to-transparent" />
        Border Beam
      </span>
    ),
  },
  {
    slug: "spring-switch",
    name: "Spring Switch",
    render: () => (
      <span className="inline-flex h-7 w-12 items-center rounded-full bg-signal p-1">
        <span className="ml-auto h-5 w-5 rounded-full bg-stage shadow-xs" />
      </span>
    ),
  },
  {
    slug: "radial-knob-dial",
    name: "Radial Knob",
    render: () => (
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-border-strong bg-stage">
        <span className="h-5 w-0.5 -translate-y-2 rotate-45 rounded-full bg-signal" />
      </span>
    ),
  },
  {
    slug: "pulse-dot-grid",
    name: "Pulse Dot Grid",
    render: () => (
      <span
        style={{
          backgroundImage: "radial-gradient(var(--signal) 1.5px, transparent 1.5px)",
          backgroundSize: "12px 12px",
        }}
        className="block h-20 w-40 rounded-lg opacity-80"
      />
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
    slug: "code-diff-hunk",
    name: "Diff Hunk",
    render: () => (
      <span className="block w-44 overflow-hidden rounded-md border border-border-strong bg-stage font-mono text-[9px]">
        <span className="block bg-danger/12 px-2.5 py-1 text-danger">- return null;</span>
        <span className="block bg-success/12 px-2.5 py-1 text-success">+ return &lt;Stage /&gt;;</span>
      </span>
    ),
  },
  {
    slug: "chart-radar-polygon",
    name: "Radar Polygon",
    render: () => (
      <svg viewBox="0 0 80 64" className="h-14 w-20" fill="none" aria-hidden="true">
        <polygon points="40,6 70,26 58,58 22,58 10,26" stroke="var(--border-strong)" strokeWidth="1" />
        <polygon points="40,14 60,30 52,50 28,48 20,28" stroke="var(--signal)" fill="var(--signal)" fillOpacity="0.18" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    slug: "sb-heatmap-gradient",
    name: "Heatmap Shader",
    render: () => (
      <span
        style={{
          background:
            "radial-gradient(circle at 28% 35%, rgba(245,158,11,0.55), transparent 62%), radial-gradient(circle at 72% 65%, rgba(240,100,100,0.48), transparent 62%)",
        }}
        className="block h-20 w-40 rounded-lg"
      />
    ),
  },
  {
    slug: "doodle-nat-monstera-leaf",
    name: "Monstera Doodle",
    render: () => (
      <svg viewBox="0 0 80 80" className="h-14 w-14" fill="none" stroke="var(--success)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M40 62 C18 56, 14 28, 36 14 C48 8, 66 20, 62 42 C60 54, 50 60, 40 62 Z" />
        <line x1="40" y1="14" x2="40" y2="70" />
        <line x1="40" y1="30" x2="26" y2="24" />
        <line x1="40" y1="42" x2="56" y2="36" />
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
          animation: `${reverse ? "fx-marquee-x-rev" : "fx-marquee-x"} ${reverse ? "46s" : "40s"} linear infinite`,
        }}
        className="fx-marquee-track flex w-max gap-5"
      >
        {doubled.map((item, idx) => (
          <Link
            key={`${item.slug}-${idx}`}
            href={`/components/${item.slug}`}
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
