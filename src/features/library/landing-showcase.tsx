"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CategoryId } from "@/library/types";
import { LIBRARY_CATEGORIES } from "@/library/categories";
import { getCategoryCount, getComponentBySlug } from "@/library/registry";
import { ViewportStage } from "@/components/viewport-stage";
import { ScrollReveal } from "@/components/scroll-reveal";
import { cn } from "@/lib/utils";

const CATEGORY_PREVIEW_SLUG: Record<CategoryId, string> = {
  buttons: "border-beam-button",
  toggles: "spring-switch",
  inputs: "otp-slots-input",
  cards: "spotlight-border-card",
  navigation: "sliding-pill-tabs",
  feedback: "bar-wave-loader",
  badges: "live-beacon-badge",
  text: "word-cycle-text",
  overlays: "grid-accordion",
  cursors: "hairline-crosshair",
  media: "compare-slider-clip",
  backgrounds: "pulse-dot-grid",
  marquees: "horizontal-logo-ticker",
  metrics: "spark-bar-tile",
  social: "avatar-stack-fan",
  timelines: "animated-node-beam",
  callouts: "info-callout-banner",
  dividers: "traveling-beam-divider",
  sliders: "radial-knob-dial",
  pickers: "mini-calendar-grid",
  charts: "chart-radar-polygon",
  tables: "table-git-diff-line",
  code: "code-snippet-box",
  "media-players": "player-vinyl-spin",
  commerce: "commerce-add-to-cart-morph",
  editors: "editor-bezier-handles",
  dashboards: "dash-pomodoro-ring",
  onboarding: "flow-progress-dots",
  "motion-fx": "fx-newton-cradle",
  "layout-shells": "layout-bento-two-plus-one",
};

type GroupFilter = "all" | "controls" | "data" | "motion";

const GROUP_IDS: Record<Exclude<GroupFilter, "all">, readonly CategoryId[]> = {
  controls: ["buttons", "toggles", "inputs", "sliders", "pickers", "navigation", "commerce", "editors"],
  data: ["charts", "tables", "metrics", "code", "dashboards", "timelines", "feedback", "callouts"],
  motion: ["cards", "text", "overlays", "cursors", "media", "backgrounds", "marquees", "social", "badges", "dividers", "media-players", "onboarding", "motion-fx", "layout-shells"],
};

const PILLARS = [
  {
    title: "Zero duplicate color clones",
    detail: "Every entry is its own distinct structure and interaction. Colors, radius, easing, and timing live cleanly inside the configurator.",
  },
  {
    title: "Composite-only 120Hz budget",
    detail: "Animations stick to transform, opacity, clip-path, and SVG strokes — zero transition: all and automatic off-screen pausing.",
  },
  {
    title: "Self-contained TSX + CSS",
    detail: "Copy directly into Next.js or React with zero external CDN dependencies and automatic prefers-reduced-motion support.",
  },
] as const;

export function LandingShowcase({ totalCount }: { totalCount: number }) {
  const [group, setGroup] = useState<GroupFilter>("all");

  const visibleCategories =
    group === "all"
      ? LIBRARY_CATEGORIES
      : LIBRARY_CATEGORIES.filter((cat) => GROUP_IDS[group].includes(cat.id));

  return (
    <>
      {/* 3-pillar craft band (hairline top rules, no nested box soup) */}
      <section
        aria-label="Engineering principles"
        className="mx-auto max-w-[1440px] border-t border-border px-5 py-16 md:px-10 md:py-20"
      >
        <div className="grid gap-10 md:grid-cols-3">
          {PILLARS.map((pillar, i) => (
            <ScrollReveal key={pillar.title} variant="rise" delayMs={i * 70}>
              <div className="space-y-2.5 border-t border-border-strong pt-5">
                <h2 className="font-serif text-2xl font-normal tracking-[-0.015em] text-foreground">
                  {pillar.title}
                </h2>
                <p className="max-w-[38ch] text-sm leading-relaxed text-muted-foreground">
                  {pillar.detail}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Filterable 30-Category Visual Specimen Index */}
      <section
        aria-labelledby="categories-heading"
        className="mx-auto max-w-[1440px] border-t border-border px-5 py-16 md:px-10 md:py-24"
      >
        <ScrollReveal variant="rise">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="space-y-2.5">
              <h2
                id="categories-heading"
                className="font-serif text-4xl font-normal tracking-[-0.02em] text-foreground md:text-5xl"
              >
                {LIBRARY_CATEGORIES.length} categories, {totalCount} components.
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
                Every category tile previews live and pauses automatically once
                scrolled out of view. Filter by family or open the full grid.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Filter category families"
                className="inline-flex rounded-full border border-border-strong bg-surface p-0.5"
              >
                {(
                  [
                    ["all", "All 30"],
                    ["controls", "Controls"],
                    ["data", "Data & Code"],
                    ["motion", "Motion & Layout"],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={group === id}
                    onClick={() => setGroup(id)}
                    className={cn(
                      "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                      group === id
                        ? "bg-foreground text-stage"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <Link
                href="/components?view=grid"
                className="flux-press inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.08em] text-foreground uppercase transition-colors hover:text-signal"
              >
                <span>Open Grid</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </ScrollReveal>

        <ul className="mt-10 grid overflow-hidden rounded-xl border border-border bg-border gap-px sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleCategories.map((category) => {
            const sample = getComponentBySlug(CATEGORY_PREVIEW_SLUG[category.id]);
            const SamplePreview = sample?.preview;
            return (
              <li key={category.id} className="group flex flex-col bg-surface">
                <ViewportStage className="relative flex h-36 items-center justify-center overflow-hidden border-b border-border bg-stage px-4">
                  <div className="scale-[0.86] transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-[0.92]">
                    {sample && SamplePreview ? (
                      <SamplePreview config={sample.defaults} compact />
                    ) : null}
                  </div>
                </ViewportStage>

                <Link
                  href={`/components?view=grid&category=${category.id}`}
                  className="flex flex-1 flex-col justify-between gap-3 p-4 transition-colors hover:bg-surface-elevated/60"
                >
                  <div className="space-y-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-sm font-medium text-foreground transition-colors group-hover:text-signal">
                        {category.name}
                      </h3>
                      <span className="shrink-0 font-mono text-[11px] text-muted-foreground tabular-nums group-hover:text-foreground">
                        {getCategoryCount(category.id)}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {category.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.08em] text-muted-foreground uppercase transition-colors group-hover:text-foreground">
                    <span>Explore {category.shortName}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
