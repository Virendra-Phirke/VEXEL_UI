"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Layers, Palette, Sparkles } from "lucide-react";
import { useThemeStore } from "@/stores/theme-store";
import { ScrollReveal } from "@/components/scroll-reveal";
import { ALL_COMPONENT_META } from "@/library/catalog-meta";
import { LIBRARY_CATEGORIES } from "@/library/categories";
import { cn } from "@/lib/utils";

const METRICS = [
  { value: String(ALL_COMPONENT_META.length), label: "Distinct components" },
  { value: String(LIBRARY_CATEGORIES.length), label: "Organized categories" },
  { value: "0", label: "Runtime snippet deps" },
  { value: "120Hz", label: "Composite motion target" },
] as const;

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Pick a real primitive",
    body: "Browse by category inside the persistent docs rail or search all 1,336 unique UI components, full-bleed shaders, and SVG doodles with zero duplicate color clones.",
  },
  {
    step: "02",
    title: "Tune it in the darkroom",
    body: "Adjust accent, duration, easing, radius, zoom, and backdrop live. Replay animations and test reduced-motion behavior instantly.",
  },
  {
    step: "03",
    title: "Copy clean TSX & CSS",
    body: "Export self-contained React snippets, CSS token sheets, or standalone Canvas 2D background code with zero external CDN dependencies.",
  },
] as const;

const FAQS = [
  {
    q: "Are there repeated color clones inflating the component count?",
    a: "No. Every single one of the 1,336 components (including 320 hand-drawn SVG doodles, 66 full-bleed background/shader surfaces, and 360 lazy-loaded primitives inspired by Magic UI, React Bits, Animate UI, Aceternity UI, Kokonut UI, Cult UI, and Motion Primitives) has its own distinct structure, artwork, or interaction.",
  },
  {
    q: "Do I need to install a Vexel UI npm package?",
    a: "No package install is required. Copy the TSX and CSS token block from any component page directly into your React or Next.js project.",
  },
  {
    q: "How does Vexel UI keep animations smooth on slower devices?",
    a: "Components animate composite-only properties (transform, opacity, clip-path, and SVG stroke-dashoffset), avoid transition: all, pause off-screen loops via IntersectionObserver, and honor prefers-reduced-motion automatically.",
  },
  {
    q: "Can I use copied snippets and exported backgrounds commercially?",
    a: "Yes. Snippets and procedural PNG/JSON/code exports may be used and modified freely across personal, client, and commercial projects. See the License page for details.",
  },
] as const;

export function LandingMetricsStrip() {
  return (
    <section
      aria-label="Library overview"
      className="mx-auto max-w-[1200px] border-t border-border px-5 py-14 md:px-10 md:py-16"
    >
      <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
        {METRICS.map((item, idx) => (
          <ScrollReveal key={item.label} variant="rise" delayMs={idx * 55}>
            <div className="space-y-1 text-center md:text-left">
              <p className="font-serif text-4xl font-normal tracking-[-0.025em] text-foreground tabular-nums md:text-5xl">
                {item.value}
              </p>
              <p className="text-xs text-muted-foreground">{item.label}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

export function LandingWorkflowAndSurfaces() {
  const setDrawerOpen = useThemeStore((s) => s.setDrawerOpen);

  return (
    <>
      {/* 3-Step Workflow Sequence (sequence numbers carry real order) */}
      <section
        aria-labelledby="workflow-heading"
        className="mx-auto max-w-[1200px] border-t border-border px-5 py-16 md:px-10 md:py-24"
      >
        <ScrollReveal variant="rise" className="mb-12 max-w-2xl space-y-2.5">
          <h2
            id="workflow-heading"
            className="font-serif text-4xl font-normal tracking-[-0.024em] text-foreground md:text-5xl"
          >
            Built for how you actually ship.
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
            Move from idea to production motion in three quiet steps.
          </p>
        </ScrollReveal>

        <div className="grid gap-10 md:grid-cols-3">
          {WORKFLOW_STEPS.map((item, i) => (
            <ScrollReveal key={item.step} variant="rise" delayMs={i * 75}>
              <div className="space-y-3 border-t border-border-strong pt-5">
                <span className="font-mono text-xs text-signal tabular-nums">
                  {item.step}
                </span>
                <h3 className="font-serif text-2xl font-normal text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Three Core Surfaces */}
      <section
        aria-labelledby="surfaces-heading"
        className="mx-auto max-w-[1200px] border-t border-border px-5 py-16 md:px-10 md:py-24"
      >
        <ScrollReveal variant="rise" className="mb-10 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <h2
            id="surfaces-heading"
            className="font-serif text-4xl font-normal tracking-[-0.024em] text-foreground md:text-5xl"
          >
            One toolkit, three studios.
          </h2>
          <p className="max-w-sm text-sm text-muted-foreground">
            Components, global tokens, and procedural backgrounds share the same
            calm darkroom aesthetic.
          </p>
        </ScrollReveal>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
          <Link
            href="/components"
            className="group flex flex-col justify-between gap-8 bg-surface p-7 transition-colors hover:bg-surface-elevated"
          >
            <div className="space-y-3">
              <Layers className="h-5 w-5 text-signal" aria-hidden="true" />
              <h3 className="font-serif text-2xl font-normal text-foreground">
                Docs Workbench
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Inspect all {ALL_COMPONENT_META.length} components inside a
                searchable sidebar layout with replay controls, live props, and
                syntax-highlighted TSX/CSS.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground group-hover:text-signal">
              <span>Explore Docs</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="group flex flex-col justify-between gap-8 bg-surface p-7 text-left transition-colors hover:bg-surface-elevated"
          >
            <span className="block space-y-3">
              <Palette className="h-5 w-5 text-signal" aria-hidden="true" />
              <span className="block font-serif text-2xl font-normal text-foreground">
                Theme Studio
              </span>
              <span className="block text-xs leading-relaxed text-muted-foreground">
                Flip between 8 dark and light presets, customize accent tokens,
                radius, font voice, and motion speed across the whole site live.
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground group-hover:text-signal">
              <span>Open Theme Drawer</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>

          <Link
            href="/studio"
            className="group flex flex-col justify-between gap-8 bg-surface p-7 transition-colors hover:bg-surface-elevated"
          >
            <div className="space-y-3">
              <Sparkles className="h-5 w-5 text-signal" aria-hidden="true" />
              <h3 className="font-serif text-2xl font-normal text-foreground">
                BG Studio
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Generate deterministic Flow Field, Particle, and Wave Canvas 2D
                backgrounds. Export PNGs or copy standalone React, JS, or HTML.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground group-hover:text-signal">
              <span>Launch BG Studio</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}

export function LandingFaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="faq-heading"
      className="mx-auto max-w-[820px] border-t border-border px-5 py-16 md:px-10 md:py-24"
    >
      <ScrollReveal variant="rise" className="mb-10 text-center">
        <h2
          id="faq-heading"
          className="font-serif text-4xl font-normal tracking-[-0.024em] text-foreground md:text-5xl"
        >
          Common questions.
        </h2>
      </ScrollReveal>

      <div className="divide-y divide-border border-y border-border">
        {FAQS.map((item, idx) => {
          const open = openIdx === idx;
          const btnId = `faq-btn-${idx}`;
          const panelId = `faq-panel-${idx}`;
          return (
            <div key={item.q}>
              <button
                id={btnId}
                type="button"
                onClick={() => setOpenIdx(open ? null : idx)}
                aria-expanded={open}
                aria-controls={panelId}
                className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-medium text-foreground transition-colors hover:text-signal md:text-[15px]"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-out)]",
                    open && "rotate-180 text-signal",
                  )}
                  aria-hidden="true"
                />
              </button>
              {open && (
                <p
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className="max-w-[66ch] pb-5 text-sm leading-relaxed text-muted-foreground"
                >
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
