"use client";

import Link from "next/link";
import { getComponentBySlug } from "@/library/registry";
import { ViewportStage } from "@/components/viewport-stage";

const ROW_ONE_SLUGS: readonly string[] = [
  "border-beam-button",
  "radial-knob-dial",
  "spring-switch",
  "fx-newton-cradle",
  "chart-radar-polygon",
  "player-vinyl-spin",
];

const ROW_TWO_SLUGS: readonly string[] = [
  "fx-ecg-stroke",
  "clip-path-tabs",
  "fx-morph-blob",
  "code-diff-hunk",
  "chart-candlestick",
  "fx-orbital-halo",
];

function MarqueeStrip({
  slugs,
  reverse = false,
}: {
  slugs: readonly string[];
  reverse?: boolean;
}) {
  const doubled = [...slugs, ...slugs];
  return (
    <div className="fx-marquee-group relative overflow-hidden py-1">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background via-background/85 to-transparent md:w-44"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background via-background/85 to-transparent md:w-44"
      />
      <div
        style={{
          animation: `${reverse ? "fx-marquee-x-rev" : "fx-marquee-x"} ${reverse ? "48s" : "42s"} linear infinite`,
        }}
        className="fx-marquee-track flex w-max gap-5"
      >
        {doubled.map((slug, idx) => {
          const item = getComponentBySlug(slug);
          if (!item) return null;
          const Preview = item.preview;
          return (
            <Link
              key={`${slug}-${idx}`}
              href={`/components/${item.slug}`}
              aria-label={item.name}
              className="group relative flex h-36 w-60 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border/80 bg-surface/55 transition-[border-color,background-color,transform] duration-200 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface"
            >
              <div className="scale-[0.9] transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-[0.98]">
                <Preview config={item.defaults} compact />
              </div>
              <span className="pointer-events-none absolute right-3.5 bottom-2.5 font-mono text-[9px] text-muted-foreground/0 transition-opacity duration-200 group-hover:text-muted-foreground/90">
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function LandingMarqueeBand() {
  return (
    <section
      aria-label="Live component showcase"
      className="relative py-16 md:py-24"
    >
      <ViewportStage className="space-y-5">
        <MarqueeStrip slugs={ROW_ONE_SLUGS} />
        <MarqueeStrip slugs={ROW_TWO_SLUGS} reverse />
      </ViewportStage>
    </section>
  );
}
