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
    <div className="fx-marquee-group relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent md:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent md:w-28"
      />
      <div
        style={{
          animation: `${reverse ? "fx-marquee-x-rev" : "fx-marquee-x"} ${reverse ? "42s" : "36s"} linear infinite`,
        }}
        className="fx-marquee-track flex w-max gap-4"
      >
        {doubled.map((slug, idx) => {
          const item = getComponentBySlug(slug);
          if (!item) return null;
          const Preview = item.preview;
          return (
            <Link
              key={`${slug}-${idx}`}
              href={`/components/${item.slug}`}
              className="group flex h-36 w-60 shrink-0 flex-col justify-between overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-border-strong"
            >
              <div className="flex flex-1 items-center justify-center bg-stage px-4">
                <div className="scale-[0.88] transition-transform duration-200 ease-[var(--ease-out)] group-hover:scale-[0.94]">
                  <Preview config={item.defaults} compact />
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-border px-3.5 py-2">
                <span className="truncate text-xs font-medium text-foreground group-hover:text-signal">
                  {item.name}
                </span>
                <span className="shrink-0 font-mono text-[9px] text-muted-foreground uppercase">
                  {item.category}
                </span>
              </div>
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
      aria-label="Live component reel"
      className="border-t border-border py-14 md:py-20"
    >
      <div className="mx-auto mb-8 flex max-w-[1440px] flex-col justify-between gap-3 px-5 md:flex-row md:items-end md:px-10">
        <div className="space-y-1.5">
          <h2 className="font-serif text-3xl font-normal tracking-[-0.02em] text-foreground md:text-4xl">
            Every card moves on the GPU.
          </h2>
          <p className="max-w-lg text-sm text-muted-foreground">
            Hover to pause the stream, click any specimen to open its full docs
            workbench and live configurator.
          </p>
        </div>
        <span className="font-mono text-[11px] text-muted-foreground">
          Off-screen paused · Zero layout shifts
        </span>
      </div>

      <ViewportStage className="space-y-4">
        <MarqueeStrip slugs={ROW_ONE_SLUGS} />
        <MarqueeStrip slugs={ROW_TWO_SLUGS} reverse />
      </ViewportStage>
    </section>
  );
}
