"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw } from "lucide-react";
import { getComponentBySlug } from "@/library/registry";
import { ScrollReveal } from "@/components/scroll-reveal";
import { cn } from "@/lib/utils";

const PICKS = [
  "magnetic-button",
  "radial-knob-dial",
  "clip-path-tabs",
  "fx-newton-cradle",
] as const;

export function LandingWorkbenchPreview() {
  const [selectedSlug, setSelectedSlug] = useState<string>(PICKS[0]);
  const [replayKey, setReplayKey] = useState(0);

  const item = getComponentBySlug(selectedSlug);
  if (!item) return null;
  const Preview = item.preview;

  return (
    <section
      aria-label="Interactive component preview"
      className="mx-auto max-w-[1040px] px-5 py-16 md:px-10 md:py-24"
    >
      <ScrollReveal variant="rise" className="mb-8 flex flex-col items-center gap-5 text-center">
        <h2 className="font-serif text-4xl font-normal tracking-[-0.024em] text-foreground md:text-5xl [text-wrap:balance]">
          Interact before you install.
        </h2>

        <div
          role="tablist"
          aria-label="Featured live components"
          className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-border-strong bg-surface/80 p-1 backdrop-blur-xs"
        >
          {PICKS.map((slug) => {
            const def = getComponentBySlug(slug);
            if (!def) return null;
            const active = slug === selectedSlug;
            return (
              <button
                key={slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedSlug(slug);
                  setReplayKey((k) => k + 1);
                }}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "bg-foreground text-stage"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {def.name}
              </button>
            );
          })}
        </div>
      </ScrollReveal>

      <ScrollReveal variant="clip" delayMs={80}>
        <div className="relative overflow-hidden rounded-2xl border border-border-strong bg-stage shadow-[0_24px_70px_rgba(0,0,0,0.22)]">
          {/* Quiet ambient radial sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,color-mix(in_srgb,var(--signal)_12%,transparent),transparent_62%)]"
          />

          <button
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            aria-label="Replay component animation"
            title="Replay"
            className="flux-press absolute top-4 right-4 z-10 inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-strong bg-surface/85 text-foreground/80 transition-colors hover:border-signal/60 hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <div className="relative flex min-h-[340px] items-center justify-center p-10 md:min-h-[380px]">
            <div style={{ transform: "scale(1.28)" }}>
              <Preview key={`${selectedSlug}-${replayKey}`} config={item.defaults} />
            </div>
          </div>

          <div className="relative flex items-center justify-between border-t border-border bg-surface/65 px-5 py-3.5">
            <span className="truncate text-xs text-muted-foreground">
              {item.description}
            </span>
            <Link
              href={`/components/${item.slug}`}
              className="group ml-4 shrink-0 inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition-colors hover:text-signal"
            >
              <span>Configure</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
